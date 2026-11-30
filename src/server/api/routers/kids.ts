import { z } from "zod";
import { TRPCError } from "@trpc/server";
import type { PrismaClient } from "@prisma/client";

import { createTRPCRouter, householdProcedure } from "@/server/api/trpc";
import { clientIdSchema, rejectDuplicateId } from "@/server/api/client-id";
import { readable as vaultReadable } from "@/server/vault-access";
import { birthChanges, seedStepRows, stepDeadline } from "@/lib/kids";
import { HOSPITAL_BAG_ITEMS } from "@/lib/kids-steps";

type Ctx = { prisma: PrismaClient; householdId: string; userId: string };

const anchorSchema = z.enum(["DUE", "BIRTH", "NONE"]);
const assigneeSchema = z.enum(["PREGNANT", "PARTNER", "BOTH"]);
const date = z.coerce.date();
const text = (max: number) => z.string().trim().max(max);

async function requireMember(ctx: Ctx, userId: string | null | undefined) {
  if (!userId) return;
  const member = await ctx.prisma.householdMember.findFirst({ where: { householdId: ctx.householdId, userId }, select: { id: true } });
  if (!member) throw new TRPCError({ code: "BAD_REQUEST", message: "Not a household member." });
}

async function requireChild(ctx: Ctx, id: string) {
  const child = await ctx.prisma.child.findFirst({ where: { id, householdId: ctx.householdId } });
  if (!child) throw new TRPCError({ code: "NOT_FOUND" });
  return child;
}

async function requireStep(ctx: Ctx, id: string) {
  const step = await ctx.prisma.childStep.findFirst({ where: { id, child: { householdId: ctx.householdId } }, include: { child: true } });
  if (!step) throw new TRPCError({ code: "NOT_FOUND" });
  return step;
}

async function requireAppointment(ctx: Ctx, id: string) {
  const appointment = await ctx.prisma.appointment.findFirst({ where: { id, child: { householdId: ctx.householdId } } });
  if (!appointment) throw new TRPCError({ code: "NOT_FOUND" });
  return appointment;
}

/** A Vault Entry may be linked only if this Member can see it. */
async function requireVaultEntry(ctx: Ctx, id: string) {
  const entry = await ctx.prisma.vaultEntry.findFirst({ where: { id, ...vaultReadable(ctx) }, select: { id: true } });
  if (!entry) throw new TRPCError({ code: "NOT_FOUND" });
}

/** A Step's anchor and offset must agree: a Step with no anchor has no offset, and the other way round. */
function checkAnchor(anchor: "DUE" | "BIRTH" | "NONE" | undefined, offsetDays: number | null | undefined) {
  if (anchor === undefined) return;
  if ((anchor === "NONE") !== (offsetDays === null || offsetDays === undefined)) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "A deadline needs an anchor and an offset." });
  }
}

const offsetSchema = z.number().int().min(-300).max(3650).nullable();

export const kidsRouter = createTRPCRouter({
  /** Every Child with its Steps, Appointments and the Vault Entries linked to it that this Member can see. */
  list: householdProcedure.query(async ({ ctx }) => {
    const visible = vaultReadable(ctx);
    const children = await ctx.prisma.child.findMany({
      where: { householdId: ctx.householdId },
      orderBy: [{ position: "asc" }, { createdAt: "asc" }],
      include: {
        steps: {
          orderBy: [{ position: "asc" }, { createdAt: "asc" }],
          include: { vaultEntries: { where: { vaultEntry: visible }, select: { vaultEntryId: true } } },
        },
        appointments: { orderBy: { startsAt: "asc" } },
        vaultEntries: {
          where: { vaultEntry: visible },
          select: { vaultEntry: { select: { id: true, title: true, expiresOn: true, expiryLabel: true } } },
        },
      },
    });
    return children.map((c) => ({
      ...c,
      steps: c.steps.map(({ vaultEntries, ...s }) => ({ ...s, vaultEntryIds: vaultEntries.map((v) => v.vaultEntryId) })),
      vaultEntries: c.vaultEntries.map((v) => v.vaultEntry),
    }));
  }),

  /** Adds a Child with its own copy of the Dutch Step list; Steps about the parents already done stay done. */
  create: householdProcedure
    .input(
      z.object({
        id: clientIdSchema,
        name: text(80).nullable(),
        dueDate: date,
        pregnantId: z.string().nullable(),
        /** Built-in Steps (by key) the Member says are already done: for a Child added partway through the pregnancy. */
        doneSeedKeys: z.array(z.string().max(60)).max(60).default([]),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await requireMember(ctx, input.pregnantId);
      const done = await ctx.prisma.childStep.findMany({
        where: { child: { householdId: ctx.householdId }, aboutParents: true, status: "DONE", seedKey: { not: null } },
        select: { seedKey: true },
      });
      const doneKeys = new Set(done.map((s) => s.seedKey!));
      const now = new Date();
      const count = await ctx.prisma.child.count({ where: { householdId: ctx.householdId } });
      return rejectDuplicateId(() =>
        ctx.prisma.child.create({
          data: {
            id: input.id,
            householdId: ctx.householdId,
            name: input.name || null,
            dueDate: input.dueDate,
            pregnantId: input.pregnantId,
            position: count,
            steps: {
              create: seedStepRows(doneKeys, now, new Set(input.doneSeedKeys)).map((s) => ({
                ...s,
                closedDeadline: s.status === "DONE" ? stepDeadline({ ...s, status: "OPEN", closedDeadline: null }, { dueDate: input.dueDate, birthDate: null }) : null,
              })),
            },
          },
        }),
      );
    }),

  /** Name, Due date and who is pregnant. Moving the Due date moves every open Step with it (ADR 0015). */
  update: householdProcedure
    .input(z.object({ id: z.string(), name: text(80).nullable().optional(), dueDate: date.optional(), pregnantId: z.string().nullable().optional() }))
    .mutation(async ({ ctx, input }) => {
      await requireChild(ctx, input.id);
      await requireMember(ctx, input.pregnantId);
      const { id, ...data } = input;
      return ctx.prisma.child.update({ where: { id }, data: { ...data, ...(data.name !== undefined ? { name: data.name || null } : {}) } });
    }),

  /**
   * Enters (or corrects) the Birth date. The first time, open Steps meant for before the birth become Skipped,
   * except those still possible after it, which move to count from the Birth date. Clearing it leaves Steps as they are.
   */
  setBirth: householdProcedure
    .input(z.object({ id: z.string(), birthDate: date.nullable() }))
    .mutation(async ({ ctx, input }) => {
      const child = await requireChild(ctx, input.id);
      if (!input.birthDate || child.birthDate) {
        return ctx.prisma.child.update({ where: { id: child.id }, data: { birthDate: input.birthDate } });
      }
      const steps = await ctx.prisma.childStep.findMany({ where: { childId: child.id, status: "OPEN", anchor: "DUE" } });
      const { skip, carry } = birthChanges(steps, child);
      const now = new Date();
      await ctx.prisma.$transaction([
        ...skip.map((s) => ctx.prisma.childStep.update({ where: { id: s.id }, data: { status: "SKIPPED", closedDeadline: s.closedDeadline, closedAt: now } })),
        ...carry.map((s) => ctx.prisma.childStep.update({ where: { id: s.id }, data: { anchor: "BIRTH", offsetDays: s.offsetDays } })),
        ctx.prisma.child.update({ where: { id: child.id }, data: { birthDate: input.birthDate } }),
      ]);
      return { id: child.id };
    }),

  delete: householdProcedure.input(z.object({ id: z.string() })).mutation(async ({ ctx, input }) => {
    await requireChild(ctx, input.id);
    await ctx.prisma.child.delete({ where: { id: input.id } });
    return { id: input.id };
  }),

  createStep: householdProcedure
    .input(
      z.object({
        id: clientIdSchema,
        childId: z.string(),
        title: text(160).min(1),
        note: text(2000).nullable(),
        anchor: anchorSchema,
        offsetDays: offsetSchema,
        assignee: assigneeSchema,
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await requireChild(ctx, input.childId);
      checkAnchor(input.anchor, input.offsetDays);
      const last = await ctx.prisma.childStep.aggregate({ where: { childId: input.childId }, _max: { position: true } });
      return rejectDuplicateId(() =>
        ctx.prisma.childStep.create({
          data: { ...input, note: input.note || null, offsetDays: input.anchor === "NONE" ? null : input.offsetDays, position: (last._max.position ?? -1) + 1 },
        }),
      );
    }),

  updateStep: householdProcedure
    .input(
      z.object({
        id: z.string(),
        title: text(160).min(1).optional(),
        note: text(2000).nullable().optional(),
        anchor: anchorSchema.optional(),
        offsetDays: offsetSchema.optional(),
        assignee: assigneeSchema.optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await requireStep(ctx, input.id);
      checkAnchor(input.anchor, input.offsetDays);
      const { id, ...data } = input;
      return ctx.prisma.childStep.update({
        where: { id },
        data: { ...data, ...(data.anchor === "NONE" ? { offsetDays: null } : {}), ...(data.note !== undefined ? { note: data.note || null } : {}) },
      });
    }),

  /** Done, Skipped, or open again. Closing keeps the deadline the Step had at that moment. */
  setStepStatus: householdProcedure
    .input(z.object({ id: z.string(), status: z.enum(["OPEN", "DONE", "SKIPPED"]) }))
    .mutation(async ({ ctx, input }) => {
      const step = await requireStep(ctx, input.id);
      if (input.status === "OPEN") {
        return ctx.prisma.childStep.update({ where: { id: step.id }, data: { status: "OPEN", closedDeadline: null, closedAt: null } });
      }
      const deadline = step.status === "OPEN" ? stepDeadline(step, step.child) : step.closedDeadline;
      return ctx.prisma.childStep.update({
        where: { id: step.id },
        data: { status: input.status, closedDeadline: deadline, closedAt: new Date() },
      });
    }),

  deleteStep: householdProcedure.input(z.object({ id: z.string() })).mutation(async ({ ctx, input }) => {
    await requireStep(ctx, input.id);
    await ctx.prisma.childStep.delete({ where: { id: input.id } });
    return { id: input.id };
  }),

  /** Links or unlinks a Vault Entry to a Child (its IDs) or to one of its Steps. */
  linkVault: householdProcedure
    .input(
      z.object({
        target: z.discriminatedUnion("kind", [z.object({ kind: z.literal("child"), id: z.string() }), z.object({ kind: z.literal("step"), id: z.string() })]),
        vaultEntryId: z.string(),
        linked: z.boolean(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await requireVaultEntry(ctx, input.vaultEntryId);
      const { vaultEntryId } = input;
      if (input.target.kind === "child") {
        const childId = (await requireChild(ctx, input.target.id)).id;
        if (input.linked) await ctx.prisma.childVaultEntry.upsert({ where: { childId_vaultEntryId: { childId, vaultEntryId } }, create: { childId, vaultEntryId }, update: {} });
        else await ctx.prisma.childVaultEntry.deleteMany({ where: { childId, vaultEntryId } });
      } else {
        const stepId = (await requireStep(ctx, input.target.id)).id;
        if (input.linked) await ctx.prisma.childStepVaultEntry.upsert({ where: { stepId_vaultEntryId: { stepId, vaultEntryId } }, create: { stepId, vaultEntryId }, update: {} });
        else await ctx.prisma.childStepVaultEntry.deleteMany({ where: { stepId, vaultEntryId } });
      }
      return { ok: true };
    }),

  createAppointment: householdProcedure
    .input(z.object({ id: clientIdSchema, childId: z.string(), startsAt: date, title: text(160).min(1), place: text(200).nullable(), notes: text(5000).nullable() }))
    .mutation(async ({ ctx, input }) => {
      await requireChild(ctx, input.childId);
      return rejectDuplicateId(() => ctx.prisma.appointment.create({ data: { ...input, place: input.place || null, notes: input.notes || null } }));
    }),

  updateAppointment: householdProcedure
    .input(
      z.object({
        id: z.string(),
        startsAt: date.optional(),
        title: text(160).min(1).optional(),
        place: text(200).nullable().optional(),
        notes: text(5000).nullable().optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await requireAppointment(ctx, input.id);
      const { id, ...data } = input;
      return ctx.prisma.appointment.update({
        where: { id },
        data: {
          ...data,
          ...(data.place !== undefined ? { place: data.place || null } : {}),
          ...(data.notes !== undefined ? { notes: data.notes || null } : {}),
        },
      });
    }),

  deleteAppointment: householdProcedure.input(z.object({ id: z.string() })).mutation(async ({ ctx, input }) => {
    await requireAppointment(ctx, input.id);
    await ctx.prisma.appointment.delete({ where: { id: input.id } });
    return { id: input.id };
  }),

  /** The Household's Shared "Hospital bag" Shopping list: made once with suggested items, then just found. */
  hospitalBag: householdProcedure.mutation(async ({ ctx }) => {
    return ctx.prisma.$transaction(async (tx) => {
      const household = await tx.household.findUniqueOrThrow({ where: { id: ctx.householdId }, select: { hospitalBagListId: true } });
      if (household.hospitalBagListId) return { listId: household.hospitalBagListId, created: false };
      const list = await tx.shoppingList.create({
        data: {
          householdId: ctx.householdId,
          ownerId: null,
          name: "Hospital bag",
          items: { create: HOSPITAL_BAG_ITEMS.map((name) => ({ name, addedById: ctx.userId })) },
        },
      });
      await tx.household.update({ where: { id: ctx.householdId }, data: { hospitalBagListId: list.id } });
      return { listId: list.id, created: true };
    });
  }),
});
