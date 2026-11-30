"use client";

import { trpc } from "@/trpc/react";
import { Row, RowList } from "@/components/ui/row";
import { childName, isAssignedTo, STEP_INBOX_DAYS, stepDeadline } from "@/lib/kids";
import { daysBetween, todayInHousehold } from "@/lib/schedule";

const due = (days: number) => (days === -1 ? "1 day overdue" : days < 0 ? `${-days} days overdue` : days === 0 ? "Due today" : days === 1 ? "Due tomorrow" : `Due in ${days} days`);

/**
 * A short Kids glance on Today: Appointments today or tomorrow and the Steps for you due this week or overdue.
 * Shows nothing when there is nothing.
 */
export function TodayKids() {
  const { data: children } = trpc.kids.list.useQuery();
  const { data: me } = trpc.user.me.useQuery();
  if (!children || !me) return null;
  const today = todayInHousehold();

  const rows: { key: string; title: string; meta: string; rank: number }[] = [];
  for (const child of children) {
    const prefix = children.length > 1 ? `${childName(child)} · ` : "";
    for (const s of child.steps) {
      if (s.status !== "OPEN" || !isAssignedTo(s.assignee, child.pregnantId, me.id)) continue;
      const d = stepDeadline(s, child);
      if (!d) continue;
      const days = daysBetween(today, d);
      if (days > STEP_INBOX_DAYS) continue;
      rows.push({ key: `step:${s.id}`, title: s.title, meta: prefix + due(days), rank: days });
    }
    for (const a of child.appointments) {
      const start = new Date(a.startsAt);
      const days = daysBetween(today, todayInHousehold(start));
      if (days < 0 || days > 1) continue;
      const time = start.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Amsterdam" });
      rows.push({ key: `appointment:${a.id}`, title: a.title, meta: `${prefix}${days === 0 ? "Today" : "Tomorrow"} at ${time}${a.place ? ` · ${a.place}` : ""}`, rank: days });
    }
  }
  if (rows.length === 0) return null;

  return (
    <section aria-label="Kids" className="flex flex-col gap-2">
      <h2 className="text-xs font-semibold tracking-[0.09em] text-muted-foreground uppercase">Kids</h2>
      <RowList>
        {rows
          .sort((a, b) => a.rank - b.rank)
          .map((r) => (
            <Row key={r.key} title={r.title} meta={r.meta} href="/kids" chevron />
          ))}
      </RowList>
    </section>
  );
}
