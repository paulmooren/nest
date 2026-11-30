import type { PrismaClient } from "@prisma/client";

import { childName, isAssignedTo, stepDeadline } from "@/lib/kids";
import { addInterval, daysBetween, todayInHousehold } from "@/lib/schedule";

export type DueStep = { id: string; title: string; childName: string; deadline: Date; days: number; recipients: string[] };
export type DueAppointment = { id: string; title: string; childName: string; startsAt: Date; days: number; recipients: string[] };

/**
 * The open Steps with a deadline and the Appointments coming up, for the Inbox and the daily push (ADR 0014),
 * with the Members each one is for. A Step goes to its assignee (or everyone without a pregnant Member set);
 * an Appointment goes to everyone. Households with Kids switched off are left out.
 */
export async function kidsDue(
  prisma: PrismaClient,
  where: { householdId: string } | { householdIds: string[] } | "all",
  today: Date,
  appointmentDays: number,
) {
  const households =
    where === "all" ? {} : "householdId" in where ? { householdId: where.householdId } : { householdId: { in: where.householdIds } };
  const until = addInterval(today, appointmentDays + 1, "DAY");
  const children = await prisma.child.findMany({
    where: { ...households, household: { NOT: { disabledModules: { has: "kids" } } } },
    include: {
      steps: { where: { status: "OPEN", anchor: { not: "NONE" } } },
      appointments: { where: { startsAt: { gte: addInterval(today, -1, "DAY"), lt: until } } },
      household: { select: { members: { select: { userId: true } } } },
    },
  });

  const steps: DueStep[] = [];
  const appointments: DueAppointment[] = [];
  for (const child of children) {
    const everyone = child.household.members.map((m) => m.userId);
    for (const s of child.steps) {
      const deadline = stepDeadline(s, child);
      if (!deadline) continue;
      steps.push({
        id: s.id,
        title: s.title,
        childName: childName(child),
        deadline,
        days: daysBetween(today, deadline),
        recipients: everyone.filter((u) => isAssignedTo(s.assignee, child.pregnantId, u)),
      });
    }
    for (const a of child.appointments) {
      const days = daysBetween(today, todayInHousehold(a.startsAt));
      if (days < 0 || days > appointmentDays) continue;
      appointments.push({ id: a.id, title: a.title, childName: childName(child), startsAt: a.startsAt, days, recipients: everyone });
    }
  }
  return { steps, appointments };
}
