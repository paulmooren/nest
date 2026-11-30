"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDownIcon, PencilIcon, PlusIcon } from "lucide-react";

import { trpc } from "@/trpc/react";
import { Button } from "@/components/ui/button";
import { AddChip, ChoiceChips } from "@/components/ui/choice-chips";
import { ConfirmDelete } from "@/components/ui/confirm-delete";
import { PageBody, PageHeader } from "@/components/ui/page-header";
import { Row, RowList } from "@/components/ui/row";
import { Skeleton } from "@/components/ui/skeleton";
import { useDelayed } from "@/components/use-delayed";
import { useModules } from "@/components/use-modules";
import { newId } from "@/lib/client-id";
import { PHASES, childName, childStatus, offsetLabel, stepDeadline, stepPhase } from "@/lib/kids";
import { daysBetween, todayInHousehold } from "@/lib/schedule";
import { useKidsActions, type Appointment, type Step } from "@/components/kids/use-kids";
import {
  AppointmentSheet,
  ChildSheet,
  StepFormSheet,
  StepSheet,
  VaultLinks,
  assigneeName,
  dayLabel,
} from "@/components/kids/kids-sheets";

/** Steps due within this many days show at the top, under "Next". */
const SOON_DAYS = 14;

const heading = "text-xs font-semibold tracking-[0.09em] text-muted-foreground uppercase";

function relative(days: number) {
  if (days === 0) return "today";
  if (days === 1) return "tomorrow";
  if (days === -1) return "yesterday";
  return days > 0 ? `in ${days} days` : `${-days} days overdue`;
}

const when = (d: Date | string) =>
  new Date(d).toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Amsterdam" });

type Sheet =
  | { kind: "addChild" }
  | { kind: "editChild" }
  | { kind: "step"; id: string }
  | { kind: "editStep"; id: string }
  | { kind: "newStep" }
  | { kind: "appointment"; id?: string }
  | null;

export function KidsPage() {
  const router = useRouter();
  const { data: children } = trpc.kids.list.useQuery();
  const { data: me } = trpc.user.me.useQuery();
  const { data: household } = trpc.household.current.useQuery();
  const { isEnabled } = useModules();
  const actions = useKidsActions();
  const showSkeleton = useDelayed(!children || !me || !household);

  const [childId, setChildId] = useState<string | null>(null);
  const [sheet, setSheet] = useState<Sheet>(null);
  const [deleting, setDeleting] = useState<{ kind: "child" | "step" | "appointment"; id: string; name: string } | null>(null);
  const [openDone, setOpenDone] = useState<Set<string>>(new Set());
  const [pastOpen, setPastOpen] = useState(false);
  // When the page opened: an Appointment counts as upcoming until 2 hours after it started.
  const [openedAt] = useState(() => Date.now());

  if (!children || !me || !household) {
    return (
      <>
        <PageHeader title="Kids" inHeader />
        {showSkeleton && (
          <div role="status" aria-busy="true" className="flex flex-col gap-3">
            <span className="sr-only">Loading…</span>
            <Skeleton className="h-10 w-64" />
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </div>
        )}
      </>
    );
  }

  const members = household.members;
  const today = todayInHousehold();
  const child = children.find((c) => c.id === childId) ?? children[0];

  const addChild = (
    <ChildSheet
      members={members}
      meId={me.id}
      onClose={() => setSheet(null)}
      onSave={async (v) => {
        const id = newId();
        await actions.createChild.mutateAsync({ id, ...v });
        setChildId(id);
      }}
    />
  );

  if (!child) {
    return (
      <>
        <PageHeader title="Kids" inHeader />
        <PageBody>
          <div className="flex max-w-prose flex-col gap-4">
            <p className="text-2xl font-semibold">Expecting a baby?</p>
            <p className="text-muted-foreground">
              Add the baby with the Due date. You get the Dutch list of things to arrange — recognising the baby, leave, registering the birth,
              insurance, benefits — each with its deadline, and a place for appointments and their notes.
            </p>
            <Button size="lg" className="self-start" onClick={() => setSheet({ kind: "addChild" })}>
              <PlusIcon /> Add a child
            </Button>
          </div>
        </PageBody>
        {sheet?.kind === "addChild" && addChild}
      </>
    );
  }

  const status = childStatus(child, today);
  const deadlineOf = (s: Step) => stepDeadline(s, child);

  const open = child.steps.filter((s) => s.status === "OPEN");
  const soon = open
    .filter((s) => {
      const d = deadlineOf(s);
      return d !== null && daysBetween(today, d) <= SOON_DAYS;
    })
    .sort((a, b) => deadlineOf(a)!.getTime() - deadlineOf(b)!.getTime());
  const soonIds = new Set(soon.map((s) => s.id));

  const upcoming = child.appointments.filter((a) => new Date(a.startsAt).getTime() >= openedAt - 2 * 3600_000);
  const past = child.appointments.filter((a) => !upcoming.includes(a)).reverse();

  const selectedStep = sheet && "id" in sheet && (sheet.kind === "step" || sheet.kind === "editStep") ? child.steps.find((s) => s.id === sheet.id) : undefined;
  const selectedAppointment = sheet?.kind === "appointment" && sheet.id ? child.appointments.find((a) => a.id === sheet.id) : undefined;

  const stepRow = (s: Step) => {
    const d = deadlineOf(s);
    const who = members.length > 1 ? assigneeName(s.assignee, child, members, me.id) : null;
    const days = d ? daysBetween(today, d) : null;
    const timing =
      s.status !== "OPEN"
        ? s.status === "SKIPPED"
          ? "Skipped"
          : "Done"
        : d
          ? `${offsetLabel(s) ?? ""} · ${dayLabel(d)} · ${relative(days!)}`
          : "Whenever relevant";
    const overdue = s.status === "OPEN" && days !== null && days < 0;
    return (
      <Row
        key={s.id}
        check={{
          checked: s.status === "DONE",
          onChange: () => actions.setStepStatus({ id: s.id, status: s.status === "OPEN" ? "DONE" : "OPEN" }),
          label: s.status === "DONE" ? `Reopen ${s.title}` : `Mark ${s.title} done`,
        }}
        title={s.title}
        meta={
          <span className={overdue ? "text-destructive" : undefined}>
            {[timing, who, s.dutchTerm].filter(Boolean).join(" · ")}
          </span>
        }
        done={s.status !== "OPEN"}
        onClick={() => setSheet({ kind: "step", id: s.id })}
      />
    );
  };

  const appointmentRow = (a: Appointment) => (
    <Row
      key={a.id}
      title={a.title}
      meta={[when(a.startsAt), a.place, a.notes ? "Notes" : null].filter(Boolean).join(" · ")}
      onClick={() => setSheet({ kind: "appointment", id: a.id })}
      chevron
    />
  );

  return (
    <>
      <PageHeader
        title="Kids"
        inHeader
        actions={
          <Button onClick={() => setSheet({ kind: "appointment" })}>
            <PlusIcon /> Appointment
          </Button>
        }
      />
      <PageBody>
        {/* One chip per Child, and the way to add another (a second baby later). */}
        {
          <ChoiceChips
            label="Child"
            value={child.id}
            onChange={setChildId}
            options={children.map((c) => ({ value: c.id, label: childName(c) }))}
            trailing={<AddChip onClick={() => setSheet({ kind: "addChild" })}>Add child</AddChip>}
          />
        }

        {/* The key figure, unboxed. */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground">{childName(child)}</p>
            <p className="text-3xl font-semibold tracking-tight">{status.label}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {child.birthDate ? `Born ${dayLabel(child.birthDate, true)}` : `Due ${dayLabel(child.dueDate, true)}`}
              {open.length > 0 && ` · ${open.length} steps open`}
            </p>
          </div>
          <Button variant="ghost" size="icon" aria-label={`Edit ${childName(child)}`} onClick={() => setSheet({ kind: "editChild" })}>
            <PencilIcon />
          </Button>
        </div>
        {!child.birthDate && status.week !== undefined && status.week >= 30 && (
          <Button variant="outline" className="self-start" onClick={() => setSheet({ kind: "editChild" })}>
            The baby is born
          </Button>
        )}

        {soon.length > 0 && (
          <section aria-label="Next" className="flex flex-col gap-2">
            <h2 className={heading}>Next</h2>
            <RowList>{soon.map(stepRow)}</RowList>
          </section>
        )}

        <section aria-label="Appointments" className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <h2 className={heading}>Appointments</h2>
            <Button variant="ghost" size="sm" onClick={() => setSheet({ kind: "appointment" })}>
              <PlusIcon /> Add
            </Button>
          </div>
          {upcoming.length > 0 ? (
            <RowList>{upcoming.map(appointmentRow)}</RowList>
          ) : (
            <p className="text-sm text-muted-foreground">Nothing planned. Add midwife checks, scans and consultatiebureau visits, with notes.</p>
          )}
          {past.length > 0 && (
            <>
              <Button variant="ghost" size="sm" className="self-start" aria-expanded={pastOpen} onClick={() => setPastOpen(!pastOpen)}>
                <ChevronDownIcon className={pastOpen ? "rotate-180" : undefined} /> {past.length} earlier
              </Button>
              {pastOpen && <RowList>{past.map(appointmentRow)}</RowList>}
            </>
          )}
        </section>

        {PHASES.map((phase) => {
          const steps = child.steps.filter((s) => stepPhase(s) === phase.key);
          if (steps.length === 0) return null;
          const byDeadline = (a: Step, b: Step) => (deadlineOf(a)?.getTime() ?? 0) - (deadlineOf(b)?.getTime() ?? 0) || a.position - b.position;
          const openHere = steps.filter((s) => s.status === "OPEN" && !soonIds.has(s.id)).sort(byDeadline);
          const closed = steps.filter((s) => s.status !== "OPEN").sort(byDeadline);
          const showClosed = openDone.has(phase.key);
          if (openHere.length === 0 && closed.length === 0) return null;
          return (
            <section key={phase.key} aria-label={phase.label} className="flex flex-col gap-2">
              <h2 className={heading}>{phase.label}</h2>
              {openHere.length > 0 && <RowList>{openHere.map(stepRow)}</RowList>}
              {openHere.length === 0 && <p className="text-sm text-muted-foreground">All done here.</p>}
              {closed.length > 0 && (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="self-start"
                    aria-expanded={showClosed}
                    onClick={() => setOpenDone((prev) => new Set(prev.has(phase.key) ? [...prev].filter((k) => k !== phase.key) : [...prev, phase.key]))}
                  >
                    <ChevronDownIcon className={showClosed ? "rotate-180" : undefined} /> {closed.length} done or skipped
                  </Button>
                  {showClosed && <RowList>{closed.map(stepRow)}</RowList>}
                </>
              )}
            </section>
          );
        })}

        <Button variant="outline" className="self-start" onClick={() => setSheet({ kind: "newStep" })}>
          <PlusIcon /> Add a step
        </Button>

        {isEnabled("vault") && (
          <section aria-label="IDs and documents" className="flex flex-col gap-2">
            <h2 className={heading}>IDs and documents</h2>
            <VaultLinks
              linkedIds={child.vaultEntries.map((e) => e.id)}
              onLink={(vaultEntryId, linked) => actions.linkVault({ target: { kind: "child", id: child.id }, vaultEntryId, linked })}
            />
            <p className="text-sm text-muted-foreground">Keep the BSN and the health insurance card in the Vault — there are templates for both.</p>
          </section>
        )}

      </PageBody>

      {sheet?.kind === "addChild" && addChild}
      {sheet?.kind === "editChild" && (
        <ChildSheet
          child={child}
          members={members}
          meId={me.id}
          onClose={() => setSheet(null)}
          onSave={(v) => {
            const patch: { id: string; name?: string | null; dueDate?: Date; pregnantId?: string | null } = { id: child.id };
            if (v.name !== child.name) patch.name = v.name;
            if (v.dueDate.getTime() !== new Date(child.dueDate).getTime()) patch.dueDate = v.dueDate;
            if (members.length > 1 && v.pregnantId !== child.pregnantId) patch.pregnantId = v.pregnantId;
            if (Object.keys(patch).length > 1) actions.updateChild(patch);
          }}
          onBirth={(birthDate) => actions.setBirth.mutate({ id: child.id, birthDate })}
          onDelete={() => {
            setSheet(null);
            setDeleting({ kind: "child", id: child.id, name: childName(child) });
          }}
        />
      )}
      {sheet?.kind === "step" && selectedStep && (
        <StepSheet
          step={selectedStep}
          child={child}
          members={members}
          meId={me.id}
          vaultOn={isEnabled("vault")}
          onClose={() => setSheet(null)}
          onStatus={(s) => actions.setStepStatus({ id: selectedStep.id, status: s })}
          onEdit={() => setSheet({ kind: "editStep", id: selectedStep.id })}
          onDelete={() => {
            setSheet(null);
            setDeleting({ kind: "step", id: selectedStep.id, name: selectedStep.title });
          }}
          onLinkVault={(vaultEntryId, linked) => actions.linkVault({ target: { kind: "step", id: selectedStep.id }, vaultEntryId, linked })}
          onHospitalBag={
            selectedStep.seedKey === "hospital-bag" && isEnabled("shopping")
              ? async () => {
                  const { listId } = await actions.hospitalBag.mutateAsync();
                  router.push(`/lists/shopping?list=${listId}`);
                }
              : undefined
          }
        />
      )}
      {(sheet?.kind === "editStep" || sheet?.kind === "newStep") && (
        <StepFormSheet
          step={sheet.kind === "editStep" ? selectedStep : undefined}
          child={child}
          members={members}
          meId={me.id}
          onClose={() => setSheet(null)}
          onSave={(v) =>
            sheet.kind === "editStep" && selectedStep
              ? actions.updateStep({ id: selectedStep.id, ...v })
              : actions.createStep({ id: newId(), childId: child.id, ...v })
          }
        />
      )}
      {sheet?.kind === "appointment" && (
        <AppointmentSheet
          appointment={selectedAppointment}
          onClose={() => setSheet(null)}
          onSave={(v) =>
            selectedAppointment
              ? actions.updateAppointment({ id: selectedAppointment.id, ...v })
              : actions.createAppointment({ id: newId(), childId: child.id, ...v })
          }
          onDelete={
            selectedAppointment
              ? () => {
                  setSheet(null);
                  setDeleting({ kind: "appointment", id: selectedAppointment.id, name: selectedAppointment.title });
                }
              : undefined
          }
        />
      )}
      <ConfirmDelete
        open={deleting !== null}
        onOpenChange={(o) => !o && setDeleting(null)}
        title={deleting ? `Delete "${deleting.name}"?` : ""}
        description={deleting?.kind === "child" ? "Its Steps and Appointments are deleted with it. Vault Entries stay in the Vault. This can't be undone." : "This can't be undone."}
        onConfirm={async () => {
          if (!deleting) return;
          if (deleting.kind === "child") {
            await actions.deleteChild.mutateAsync({ id: deleting.id });
            setChildId(null);
          } else if (deleting.kind === "step") actions.deleteStep({ id: deleting.id });
          else actions.deleteAppointment({ id: deleting.id });
          setDeleting(null);
        }}
      />
    </>
  );
}

