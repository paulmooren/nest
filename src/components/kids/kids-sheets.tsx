"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLinkIcon, LinkIcon, XIcon } from "lucide-react";

import { trpc } from "@/trpc/react";
import { Button } from "@/components/ui/button";
import { ChoiceChips } from "@/components/ui/choice-chips";
import { Field } from "@/components/ui/field";
import { ResponsiveSheet } from "@/components/ui/responsive-sheet";
import { TextField } from "@/components/ui/text-field";
import { Textarea } from "@/components/ui/textarea";
import { memberName } from "@/components/tasks/members";
import type { Member } from "@/components/tasks/types";
import { type Child, type Step, type Appointment } from "@/components/kids/use-kids";
import { childName, offsetToWeek, pastSeedSteps, stepDeadline, weekToOffset, type Anchor, type StepAssignee } from "@/lib/kids";
import { todayInHousehold } from "@/lib/schedule";
import { Checkbox } from "@/components/ui/checkbox";

/** A date-only value (UTC midnight) as an <input type="date"> value, and back. */
export const ymd = (d: Date | string) => new Date(d).toISOString().slice(0, 10);
export const fromYmd = (s: string) => new Date(`${s}T00:00:00Z`);
export const dayLabel = (d: Date | string, withYear = false) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", ...(withYear ? { year: "numeric" } : {}), timeZone: "UTC" });

/** A moment as an <input type="datetime-local"> value, in the device's time. */
const localInput = (d: Date) => {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
};

/** Who an assignee role means here: "You", a name, or "Both". */
export function assigneeName(assignee: StepAssignee, child: Pick<Child, "pregnantId">, members: Member[], meId: string) {
  if (assignee === "BOTH" || !child.pregnantId) return "Both";
  const who =
    assignee === "PREGNANT" ? members.find((m) => m.user.id === child.pregnantId) : members.find((m) => m.user.id !== child.pregnantId);
  if (!who) return assignee === "PREGNANT" ? "Mother" : "Partner";
  return who.user.id === meId ? "You" : memberName(who);
}

function assigneeChoices(child: Pick<Child, "pregnantId">, members: Member[], meId: string) {
  return (["PREGNANT", "PARTNER", "BOTH"] as const).map((value) => ({ value, label: assigneeName(value, child, members, meId) }));
}

// --- Child -----------------------------------------------------------------

type ChildValues = { name: string | null; dueDate: Date; pregnantId: string | null; doneSeedKeys: string[] };

/** Adds a Child or edits one: name, Due date, who is pregnant, and (once there is one) the Birth date. */
export function ChildSheet({
  child,
  members,
  meId,
  onClose,
  onSave,
  onBirth,
  onDelete,
}: {
  child?: Child;
  members: Member[];
  meId: string;
  onClose: () => void;
  onSave: (values: ChildValues) => void;
  onBirth?: (birthDate: Date | null) => void;
  onDelete?: () => void;
}) {
  const [name, setName] = useState(child?.name ?? "");
  const [due, setDue] = useState(child ? ymd(child.dueDate) : "");
  const [born, setBorn] = useState(child?.birthDate ? ymd(child.birthDate) : "");
  const [pregnantId, setPregnantId] = useState<string | null>(child ? child.pregnantId : (members.find((m) => m.user.id !== meId)?.user.id ?? meId));
  const valid = due !== "";
  // Adding a Child partway through: the Steps already past, ticked as done unless they are still possible later.
  const past = !child && valid ? pastSeedSteps(fromYmd(due), todayInHousehold()) : [];
  const [notDone, setNotDone] = useState<Set<string>>(new Set());
  const isDone = (s: { key: string; likelyDone: boolean }) => (s.likelyDone ? !notDone.has(s.key) : notDone.has(s.key));
  const toggle = (key: string) => setNotDone((prev) => new Set(prev.has(key) ? [...prev].filter((k) => k !== key) : [...prev, key]));

  function save() {
    if (!valid) return;
    onSave({
      name: name.trim() || null,
      dueDate: fromYmd(due),
      pregnantId: members.length > 1 ? pregnantId : null,
      doneSeedKeys: past.filter(isDone).map((s) => s.key),
    });
    if (child && onBirth && born !== (child.birthDate ? ymd(child.birthDate) : "")) onBirth(born ? fromYmd(born) : null);
    onClose();
  }

  return (
    <ResponsiveSheet open onOpenChange={(open) => !open && onClose()} title={child ? childName(child) : "Add a child"}>
      <form
        className="flex flex-col gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          save();
        }}
      >
        <TextField label="Name" hint="Leave empty until you have chosen one." value={name} onChange={(e) => setName(e.target.value)} maxLength={80} placeholder="Baby" />
        <TextField label="Due date" type="date" value={due} onChange={(e) => setDue(e.target.value)} required />
        {members.length > 1 && (
          <Field id="child-pregnant" label="Who is pregnant?">
            <ChoiceChips
              label="Who is pregnant?"
              value={pregnantId}
              onChange={setPregnantId}
              options={members.map((m) => ({ value: m.user.id, label: m.user.id === meId ? "You" : memberName(m) }))}
            />
          </Field>
        )}
        {child && (
          <TextField
            label="Birth date"
            type="date"
            hint={
              child.birthDate
                ? "Changing it moves the Steps for after the birth."
                : "Entering it closes the Steps meant for before the birth that are still open, except those still possible afterwards."
            }
            value={born}
            onChange={(e) => setBorn(e.target.value)}
          />
        )}
        {past.length > 0 && (
          <fieldset className="flex flex-col gap-1.5">
            <legend className="mb-1.5 text-sm font-medium">Already done?</legend>
            <p className="text-sm text-muted-foreground">These were due before today. Untick anything you haven&apos;t done yet; it stays on the list.</p>
            <ul className="flex flex-col gap-2">
              {past.map((s) => (
                <li key={s.key}>
                  <label className="flex min-h-11 items-center gap-3 text-base md:min-h-0 md:text-sm">
                    <Checkbox checked={isDone(s)} onCheckedChange={() => toggle(s.key)} />
                    {s.title}
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
        )}
        {!child && past.length === 0 && (
          <p className="text-sm text-muted-foreground">
            The Child gets its own copy of the Dutch list of things to do, with deadlines counted from the Due date. You can change, skip or add to it.
          </p>
        )}
        <div className="flex gap-2">
          <Button type="submit" size="lg" disabled={!valid} className="flex-1">
            {child ? "Save" : "Add child"}
          </Button>
          {onDelete && (
            <Button type="button" variant="outline" size="lg" className="text-destructive" onClick={onDelete}>
              Delete
            </Button>
          )}
        </div>
      </form>
    </ResponsiveSheet>
  );
}

// --- Step ------------------------------------------------------------------

export type StepValues = { title: string; note: string | null; anchor: Anchor; offsetDays: number | null; assignee: StepAssignee };

/** The timing fields: a pregnancy week, days after the birth, or no deadline. */
function timingFrom(anchor: Anchor, offsetDays: number | null) {
  if (anchor === "DUE") return String(offsetToWeek(offsetDays ?? 0));
  if (anchor === "BIRTH") return String(offsetDays ?? 0);
  return "";
}

/** Adds a Step of the Household's own, or edits any Step's title, note, timing and assignee. */
export function StepFormSheet({
  step,
  child,
  members,
  meId,
  onClose,
  onSave,
}: {
  step?: Step;
  child: Child;
  members: Member[];
  meId: string;
  onClose: () => void;
  onSave: (values: StepValues) => void;
}) {
  const [title, setTitle] = useState(step?.title ?? "");
  const [note, setNote] = useState(step?.note ?? "");
  const [anchor, setAnchor] = useState<Anchor>(step?.anchor ?? (child.birthDate ? "BIRTH" : "DUE"));
  const [amount, setAmount] = useState(step ? timingFrom(step.anchor, step.offsetDays) : child.birthDate ? "7" : "30");
  const [assignee, setAssignee] = useState<StepAssignee>(step?.assignee ?? "BOTH");
  const n = Number(amount);
  const timingOk = anchor === "NONE" || (amount !== "" && Number.isInteger(n) && (anchor === "DUE" ? n >= 1 && n <= 42 : n >= 0 && n <= 3650));
  const valid = title.trim() !== "" && timingOk;

  return (
    <ResponsiveSheet open onOpenChange={(open) => !open && onClose()} title={step ? "Edit step" : "New step"}>
      <form
        className="flex flex-col gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (!valid) return;
          onSave({
            title: title.trim(),
            note: note.trim() || null,
            anchor,
            offsetDays: anchor === "NONE" ? null : anchor === "DUE" ? weekToOffset(n) : n,
            assignee,
          });
          onClose();
        }}
      >
        <TextField label="What" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={160} autoFocus={!step} placeholder="e.g. Buy a car seat" />
        <Field id="step-anchor" label="Deadline">
          <ChoiceChips
            label="Deadline"
            value={anchor}
            onChange={setAnchor}
            options={[
              { value: "DUE", label: "Pregnancy week" },
              { value: "BIRTH", label: "Days after birth" },
              { value: "NONE", label: "No deadline" },
            ]}
          />
        </Field>
        {anchor !== "NONE" && (
          <TextField
            label={anchor === "DUE" ? "Week of the pregnancy" : "Days after the birth"}
            type="number"
            inputMode="numeric"
            min={anchor === "DUE" ? 1 : 0}
            max={anchor === "DUE" ? 42 : 3650}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            hint={anchor === "DUE" ? "Week 40 is the Due date. It moves when the Due date moves." : "Counted from the Due date until the Birth date is entered."}
          />
        )}
        {members.length > 1 && (
          <Field id="step-assignee" label="For">
            <ChoiceChips label="For" value={assignee} onChange={setAssignee} options={assigneeChoices(child, members, meId)} />
          </Field>
        )}
        <Field id="step-note" label="Note">
          <Textarea id="step-note" value={note} onChange={(e) => setNote(e.target.value)} rows={4} maxLength={2000} />
        </Field>
        <Button type="submit" size="lg" disabled={!valid}>
          {step ? "Save" : "Add step"}
        </Button>
      </form>
    </ResponsiveSheet>
  );
}

/** One Step: what it is, why, the official page, linked Vault Entries, and Done / Skip / Reopen. */
export function StepSheet({
  step,
  child,
  members,
  meId,
  vaultOn,
  onClose,
  onStatus,
  onEdit,
  onDelete,
  onLinkVault,
  onHospitalBag,
}: {
  step: Step;
  child: Child;
  members: Member[];
  meId: string;
  vaultOn: boolean;
  onClose: () => void;
  onStatus: (status: "OPEN" | "DONE" | "SKIPPED") => void;
  onEdit: () => void;
  onDelete: () => void;
  onLinkVault: (vaultEntryId: string, linked: boolean) => void;
  onHospitalBag?: () => void;
}) {
  const deadline = stepDeadline(step, child);
  const meta = [
    deadline ? `${step.status === "OPEN" ? "Due" : "Was due"} ${dayLabel(deadline, true)}` : "No deadline",
    assigneeName(step.assignee, child, members, meId),
    step.status === "DONE" ? "Done" : step.status === "SKIPPED" ? "Skipped" : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <ResponsiveSheet open onOpenChange={(open) => !open && onClose()} title={step.title} description={step.dutchTerm ?? undefined}>
      <div className="flex flex-col gap-5">
        <p className="text-sm text-muted-foreground">{meta}</p>
        {step.note && <p className="text-base whitespace-pre-line md:text-sm">{step.note}</p>}
        {step.sourceUrl && (
          <a
            href={step.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium underline underline-offset-4"
          >
            Official information <ExternalLinkIcon className="size-3.5" aria-hidden />
            {step.checkedOn && <span className="font-normal text-muted-foreground no-underline">(checked {dayLabel(step.checkedOn, true)})</span>}
          </a>
        )}
        {onHospitalBag && (
          <Button variant="outline" onClick={onHospitalBag}>
            Open packing list
          </Button>
        )}
        {vaultOn && <VaultLinks linkedIds={step.vaultEntryIds} onLink={onLinkVault} />}
        <div className="flex flex-wrap gap-2">
          {step.status === "OPEN" ? (
            <>
              <Button size="lg" className="flex-1" onClick={() => (onStatus("DONE"), onClose())}>
                Done
              </Button>
              <Button size="lg" variant="outline" onClick={() => (onStatus("SKIPPED"), onClose())}>
                Skip
              </Button>
            </>
          ) : (
            <Button size="lg" variant="outline" className="flex-1" onClick={() => onStatus("OPEN")}>
              Reopen
            </Button>
          )}
          <Button size="lg" variant="outline" onClick={onEdit}>
            Edit
          </Button>
          <Button size="lg" variant="outline" className="text-destructive" onClick={onDelete}>
            Delete
          </Button>
        </div>
      </div>
    </ResponsiveSheet>
  );
}

/** The Vault Entries linked to a Step or Child, with a picker to link more. Only Entries this Member can see appear. */
export function VaultLinks({ linkedIds, onLink }: { linkedIds: string[]; onLink: (vaultEntryId: string, linked: boolean) => void }) {
  const { data: entries } = trpc.vault.list.useQuery();
  const [picking, setPicking] = useState(false);
  if (!entries) return null;
  const linked = entries.filter((e) => linkedIds.includes(e.id));
  const rest = entries.filter((e) => !linkedIds.includes(e.id));

  return (
    <Field id="vault-links" label="In the Vault">
      <div className="flex flex-col gap-2">
        {linked.map((e) => (
          <div key={e.id} className="flex items-center gap-2">
            <Link href={`/vault/${e.id}`} className="min-w-0 flex-1 truncate text-sm font-medium underline-offset-4 hover:underline">
              {e.title}
            </Link>
            <Button variant="ghost" size="icon-sm" aria-label={`Unlink ${e.title}`} onClick={() => onLink(e.id, false)}>
              <XIcon />
            </Button>
          </div>
        ))}
        {picking ? (
          rest.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Nothing else in the Vault. <Link href="/vault/new" className="underline">Add an Entry</Link>
            </p>
          ) : (
            <select
              id="vault-links"
              className="h-11 rounded-xl border bg-background px-3 text-base md:h-9 md:text-sm"
              defaultValue=""
              onChange={(e) => {
                if (e.target.value) onLink(e.target.value, true);
                setPicking(false);
              }}
            >
              <option value="" disabled>
                Choose an Entry…
              </option>
              {rest.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.title}
                </option>
              ))}
            </select>
          )
        ) : (
          <Button variant="outline" size="sm" className="self-start" onClick={() => setPicking(true)}>
            <LinkIcon /> Link a Vault Entry
          </Button>
        )}
      </div>
    </Field>
  );
}

// --- Appointment -------------------------------------------------------------

export type AppointmentValues = { startsAt: Date; title: string; place: string | null; notes: string | null };

/** Adds an Appointment or edits one, including the notes on what was said. */
export function AppointmentSheet({
  appointment,
  onClose,
  onSave,
  onDelete,
}: {
  appointment?: Appointment;
  onClose: () => void;
  onSave: (values: AppointmentValues) => void;
  onDelete?: () => void;
}) {
  const [title, setTitle] = useState(appointment?.title ?? "");
  const [when, setWhen] = useState(appointment ? localInput(new Date(appointment.startsAt)) : "");
  const [place, setPlace] = useState(appointment?.place ?? "");
  const [notes, setNotes] = useState(appointment?.notes ?? "");
  const valid = title.trim() !== "" && when !== "";

  return (
    <ResponsiveSheet open onOpenChange={(open) => !open && onClose()} title={appointment ? "Appointment" : "New appointment"}>
      <form
        className="flex flex-col gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (!valid) return;
          onSave({ title: title.trim(), startsAt: new Date(when), place: place.trim() || null, notes: notes.trim() || null });
          onClose();
        }}
      >
        <TextField label="What" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={160} autoFocus={!appointment} placeholder="e.g. Midwife check" />
        <TextField label="When" type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} required />
        <TextField label="Where" value={place} onChange={(e) => setPlace(e.target.value)} maxLength={200} placeholder="Optional" />
        <Field id="appointment-notes" label="Notes">
          <Textarea
            id="appointment-notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={5}
            maxLength={5000}
            placeholder="Questions to ask, and what was said"
          />
        </Field>
        <div className="flex gap-2">
          <Button type="submit" size="lg" disabled={!valid} className="flex-1">
            {appointment ? "Save" : "Add appointment"}
          </Button>
          {onDelete && (
            <Button type="button" variant="outline" size="lg" className="text-destructive" onClick={onDelete}>
              Delete
            </Button>
          )}
        </div>
      </form>
    </ResponsiveSheet>
  );
}
