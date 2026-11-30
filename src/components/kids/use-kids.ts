"use client";

import type { inferRouterOutputs } from "@trpc/server";

import type { AppRouter } from "@/server/api/root";
import { trpc } from "@/trpc/react";
import { asDate, useOptimisticMutation, useRefresh } from "@/trpc/optimistic";
import { newId } from "@/lib/client-id";
import { stepDeadline } from "@/lib/kids";

export type Child = inferRouterOutputs<AppRouter>["kids"]["list"][number];
export type Step = Child["steps"][number];
export type Appointment = Child["appointments"][number];

/** Every list a Kids change can alter: the page, the Inbox and the bell, Today, and the nav's Kids tab. */
const LISTS = ["kids.list", "inbox.list", "notification.badge"] as const;

const byStart = (a: Appointment, b: Appointment) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime();

/** Rewrites the one Child a change is about. */
const onChild = (rows: Child[], childId: string, change: (c: Child) => Child) => rows.map((c) => (c.id === childId ? change(c) : c));
const onStep = (rows: Child[], stepId: string, change: (s: Step, c: Child) => Step) =>
  rows.map((c) => (c.steps.some((s) => s.id === stepId) ? { ...c, steps: c.steps.map((s) => (s.id === stepId ? change(s, c) : s)) } : c));

/** Kids mutations: those the screen can predict show at once; adding a Child, the birth and the packing list wait. */
export function useKidsActions() {
  const refresh = useRefresh();
  const after = () => refresh("kids.list", "household.current", "inbox.list", "notification.badge");

  const createChild = trpc.kids.create.useMutation({ onSuccess: after });
  const setBirth = trpc.kids.setBirth.useMutation({ onSuccess: after });
  const deleteChild = trpc.kids.delete.useMutation({ onSuccess: after });
  const hospitalBag = trpc.kids.hospitalBag.useMutation({ onSuccess: () => refresh("shopping.lists") });

  const updateChild = useOptimisticMutation("kids.update", {
    lists: LISTS,
    scope: (v) => `child:${v.id}`,
    update: (v, cache) =>
      cache.update("kids.list", (rows) =>
        onChild(rows, v.id, (c) => ({
          ...c,
          ...(v.name !== undefined ? { name: v.name || null } : {}),
          ...(v.dueDate !== undefined ? { dueDate: asDate(v.dueDate) } : {}),
          ...(v.pregnantId !== undefined ? { pregnantId: v.pregnantId } : {}),
        })),
      ),
  });

  const setStepStatus = useOptimisticMutation("kids.setStepStatus", {
    lists: LISTS,
    scope: (v) => `step:${v.id}`,
    update: (v, cache) => {
      cache.update("inbox.list", (rows) => (v.status === "OPEN" ? rows : rows.filter((r) => r.id !== `step:${v.id}`)));
      cache.update("kids.list", (rows) =>
        onStep(rows, v.id, (s, c) =>
          v.status === "OPEN"
            ? { ...s, status: "OPEN", closedDeadline: null, closedAt: null }
            : { ...s, status: v.status, closedDeadline: s.status === "OPEN" ? stepDeadline(s, c) : s.closedDeadline, closedAt: new Date() },
        ),
      );
    },
  });

  const updateStep = useOptimisticMutation("kids.updateStep", {
    lists: LISTS,
    scope: (v) => `step:${v.id}`,
    update: (v, cache) =>
      cache.update("kids.list", (rows) =>
        onStep(rows, v.id, (s) => ({
          ...s,
          ...(v.title !== undefined ? { title: v.title } : {}),
          ...(v.note !== undefined ? { note: v.note || null } : {}),
          ...(v.assignee !== undefined ? { assignee: v.assignee } : {}),
          ...(v.anchor !== undefined ? { anchor: v.anchor, offsetDays: v.anchor === "NONE" ? null : (v.offsetDays ?? s.offsetDays) } : {}),
        })),
      ),
  });

  const createStep = useOptimisticMutation("kids.createStep", {
    lists: LISTS,
    scope: (v) => (v.id ? `step:${v.id}` : undefined),
    update: (v, cache) =>
      cache.update("kids.list", (rows) =>
        onChild(rows, v.childId, (c) => ({
          ...c,
          steps: [
            ...c.steps,
            {
              id: v.id ?? newId(),
              childId: v.childId,
              seedKey: null,
              title: v.title,
              dutchTerm: null,
              note: v.note || null,
              sourceUrl: null,
              checkedOn: null,
              anchor: v.anchor,
              offsetDays: v.anchor === "NONE" ? null : v.offsetDays,
              assignee: v.assignee,
              aboutParents: false,
              carriesOver: false,
              carryOverDays: null,
              status: "OPEN",
              closedDeadline: null,
              closedAt: null,
              position: c.steps.length,
              createdAt: new Date(),
              updatedAt: new Date(),
              vaultEntryIds: [],
            },
          ],
        })),
      ),
  });

  const deleteStep = useOptimisticMutation("kids.deleteStep", {
    lists: LISTS,
    scope: (v) => `step:${v.id}`,
    update: (v, cache) => cache.update("kids.list", (rows) => rows.map((c) => ({ ...c, steps: c.steps.filter((s) => s.id !== v.id) }))),
  });

  const linkVault = useOptimisticMutation("kids.linkVault", {
    lists: ["kids.list"],
    update: (v, cache) =>
      cache.update("kids.list", (rows) => {
        if (v.target.kind === "step") {
          return onStep(rows, v.target.id, (s) => ({
            ...s,
            vaultEntryIds: v.linked ? [...new Set([...s.vaultEntryIds, v.vaultEntryId])] : s.vaultEntryIds.filter((id) => id !== v.vaultEntryId),
          }));
        }
        // A newly linked Entry's title arrives with the refetch.
        return v.linked
          ? rows
          : onChild(rows, v.target.id, (c) => ({ ...c, vaultEntries: c.vaultEntries.filter((e) => e.id !== v.vaultEntryId) }));
      }),
  });

  const createAppointment = useOptimisticMutation("kids.createAppointment", {
    lists: LISTS,
    scope: (v) => (v.id ? `appointment:${v.id}` : undefined),
    update: (v, cache) =>
      cache.update("kids.list", (rows) =>
        onChild(rows, v.childId, (c) => ({
          ...c,
          appointments: [
            ...c.appointments,
            {
              id: v.id ?? newId(),
              childId: v.childId,
              startsAt: asDate(v.startsAt),
              title: v.title,
              place: v.place || null,
              notes: v.notes || null,
              createdAt: new Date(),
              updatedAt: new Date(),
            },
          ].sort(byStart),
        })),
      ),
  });

  const updateAppointment = useOptimisticMutation("kids.updateAppointment", {
    lists: LISTS,
    scope: (v) => `appointment:${v.id}`,
    update: (v, cache) =>
      cache.update("kids.list", (rows) =>
        rows.map((c) => ({
          ...c,
          appointments: c.appointments
            .map((a) =>
              a.id === v.id
                ? {
                    ...a,
                    ...(v.title !== undefined ? { title: v.title } : {}),
                    ...(v.startsAt !== undefined ? { startsAt: asDate(v.startsAt) } : {}),
                    ...(v.place !== undefined ? { place: v.place || null } : {}),
                    ...(v.notes !== undefined ? { notes: v.notes || null } : {}),
                  }
                : a,
            )
            .sort(byStart),
        })),
      ),
  });

  const deleteAppointment = useOptimisticMutation("kids.deleteAppointment", {
    lists: LISTS,
    scope: (v) => `appointment:${v.id}`,
    update: (v, cache) => cache.update("kids.list", (rows) => rows.map((c) => ({ ...c, appointments: c.appointments.filter((a) => a.id !== v.id) }))),
  });

  return {
    createChild,
    setBirth,
    deleteChild,
    hospitalBag,
    updateChild: updateChild.mutate,
    setStepStatus: setStepStatus.mutate,
    updateStep: updateStep.mutate,
    createStep: createStep.mutate,
    deleteStep: deleteStep.mutate,
    linkVault: linkVault.mutate,
    createAppointment: createAppointment.mutate,
    updateAppointment: updateAppointment.mutate,
    deleteAppointment: deleteAppointment.mutate,
  };
}
