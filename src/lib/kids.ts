/**
 * Kids date rules (CONTEXT.md "Kids", ADR 0015). Dates are date-only values held as UTC midnight,
 * like everything in src/lib/schedule.ts.
 */
import { addInterval, daysBetween } from "@/lib/schedule";
import { SEED_STEPS, STEPS_CHECKED_ON, type SeedStep } from "@/lib/kids-steps";

export type Anchor = "DUE" | "BIRTH" | "NONE";
export type StepStatus = "OPEN" | "DONE" | "SKIPPED";
export type StepAssignee = "PREGNANT" | "PARTNER" | "BOTH";

type ChildDates = { dueDate: Date; birthDate: Date | null };
type StepDates = { anchor: Anchor; offsetDays: number | null; status: StepStatus; closedDeadline: Date | null };

/** Days in a full-term pregnancy: week 40 is the Due date. */
export const PREGNANCY_DAYS = 280;

/** A Step's push and Inbox windows (ADR 0014). */
export const STEP_NOTIFY_DAYS = [7, 0] as const;
export const STEP_INBOX_DAYS = 7;

export const weekToOffset = (week: number) => (week - 40) * 7;
export const offsetToWeek = (offsetDays: number) => Math.round(offsetDays / 7) + 40;

/**
 * The day a Step is due. An open Step's deadline is worked out from the Child's dates every time;
 * a closed one keeps the deadline it had when it was closed. Null when it has none.
 */
export function stepDeadline(step: StepDates, child: ChildDates): Date | null {
  if (step.status !== "OPEN") return step.closedDeadline;
  if (step.anchor === "NONE" || step.offsetDays === null) return null;
  if (step.anchor === "DUE") return addInterval(child.dueDate, step.offsetDays, "DAY");
  // Before the birth, a Step for after it counts from the Due date.
  return addInterval(child.birthDate ?? child.dueDate, step.offsetDays, "DAY");
}

export type Phase = "T1" | "T2" | "T3" | "FIRST_WEEK" | "FIRST_MONTHS" | "LATER" | "WHENEVER";

export const PHASES: { key: Phase; label: string }[] = [
  { key: "T1", label: "1st trimester" },
  { key: "T2", label: "2nd trimester" },
  { key: "T3", label: "3rd trimester" },
  { key: "FIRST_WEEK", label: "First week" },
  { key: "FIRST_MONTHS", label: "First months" },
  { key: "LATER", label: "Later" },
  { key: "WHENEVER", label: "Whenever relevant" },
];

/** Which group a Step is listed in, from its anchor and offset (never from today's date). */
export function stepPhase(step: { anchor: Anchor; offsetDays: number | null }): Phase {
  if (step.anchor === "NONE" || step.offsetDays === null) return "WHENEVER";
  if (step.anchor === "DUE") {
    const week = offsetToWeek(step.offsetDays);
    if (week <= 13) return "T1";
    if (week <= 27) return "T2";
    return "T3";
  }
  if (step.offsetDays <= 7) return "FIRST_WEEK";
  if (step.offsetDays <= 92) return "FIRST_MONTHS";
  return "LATER";
}

/** "Week 24 · 112 days to go", or "3 weeks old" once born. */
export function childStatus(child: ChildDates, today: Date) {
  if (child.birthDate) {
    const days = daysBetween(child.birthDate, today);
    return { born: true as const, label: ageLabel(days) };
  }
  const toGo = daysBetween(today, child.dueDate);
  const week = Math.floor((PREGNANCY_DAYS - toGo) / 7);
  const togo = toGo > 1 ? `${toGo} days to go` : toGo === 1 ? "1 day to go" : toGo === 0 ? "Due today" : `${-toGo} days past the Due date`;
  return { born: false as const, week, label: `Week ${Math.max(week, 0)} · ${togo}` };
}

export function ageLabel(days: number): string {
  if (days < 1) return "Born today";
  if (days < 14) return `${days} ${days === 1 ? "day" : "days"} old`;
  if (days < 61) return `${Math.floor(days / 7)} weeks old`;
  const months = Math.floor(days / 30.44);
  if (months < 24) return `${months} months old`;
  return `${Math.floor(months / 12)} years old`;
}

export const childName = (child: { name: string | null }) => child.name?.trim() || "Baby";

/** "Week 24" or "Day 3" / "Week 6" after birth: when a Step falls, independent of today. */
export function offsetLabel(step: { anchor: Anchor; offsetDays: number | null }): string | null {
  if (step.anchor === "NONE" || step.offsetDays === null) return null;
  if (step.anchor === "DUE") return `Week ${offsetToWeek(step.offsetDays)}`;
  const d = step.offsetDays;
  if (d < 14) return `Day ${d}`;
  if (d < 92) return `Week ${Math.round(d / 7)}`;
  return `Month ${Math.round(d / 30.44)}`;
}

/**
 * The rows a new Child's Step list starts with. Steps about the parents already done for an earlier Child start
 * as Done, and so do those in `alreadyDone` (picked by the Member when adding a Child partway through the pregnancy).
 */
export function seedStepRows(doneKeys: ReadonlySet<string>, now: Date, alreadyDone: ReadonlySet<string> = new Set()) {
  return SEED_STEPS.map((s: SeedStep, i) => {
    const offsetDays = s.anchor === "DUE" ? weekToOffset(s.week) : s.anchor === "BIRTH" ? s.days : null;
    const done = (!!s.aboutParents && doneKeys.has(s.key)) || alreadyDone.has(s.key);
    return {
      seedKey: s.key,
      title: s.title,
      dutchTerm: s.dutchTerm ?? null,
      note: s.note,
      sourceUrl: s.sourceUrl ?? null,
      checkedOn: new Date(`${STEPS_CHECKED_ON}T00:00:00Z`),
      anchor: s.anchor,
      offsetDays,
      assignee: s.assignee,
      aboutParents: !!s.aboutParents,
      carriesOver: s.carryOverDays !== undefined,
      carryOverDays: s.carryOverDays ?? null,
      position: i,
      status: done ? ("DONE" as const) : ("OPEN" as const),
      closedAt: done ? now : null,
    };
  });
}

/**
 * What entering the Birth date does to the Steps still open (CONTEXT.md "Skipped"): those meant for before
 * the birth become Skipped, keeping the deadline they had, except those that can still be done after it,
 * which move to count from the Birth date.
 */
export function birthChanges(
  steps: (StepDates & { id: string; carriesOver: boolean; carryOverDays: number | null })[],
  child: ChildDates,
) {
  const skip: { id: string; closedDeadline: Date | null }[] = [];
  const carry: { id: string; offsetDays: number }[] = [];
  for (const s of steps) {
    if (s.status !== "OPEN" || s.anchor !== "DUE") continue;
    if (s.carriesOver) carry.push({ id: s.id, offsetDays: s.carryOverDays ?? 0 });
    else skip.push({ id: s.id, closedDeadline: stepDeadline(s, child) });
  }
  return { skip, carry };
}

/**
 * The built-in Steps already past their deadline for a Child due on `dueDate`, for the Member to tick off when
 * adding it. `likelyDone` is false for those still possible later (the erkenning, wills), which matter too much
 * to assume.
 */
export function pastSeedSteps(dueDate: Date, today: Date) {
  return SEED_STEPS.filter((s) => s.anchor === "DUE" && addInterval(dueDate, weekToOffset(s.week), "DAY") < today).map((s) => ({
    key: s.key,
    title: s.title,
    likelyDone: s.carryOverDays === undefined,
  }));
}

/** Whether a Member is meant by a Step's assignee. Without a pregnant Member set, everyone is. */
export function isAssignedTo(assignee: StepAssignee, pregnantId: string | null, userId: string) {
  if (assignee === "BOTH" || !pregnantId) return true;
  return assignee === "PREGNANT" ? pregnantId === userId : pregnantId !== userId;
}
