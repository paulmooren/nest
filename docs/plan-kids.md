# Kids module

Status: **built on branch `kids-module` (2026-11-30), not merged.** Migration applied to the dev branch and the Demo, not to production.
Terms follow `CONTEXT.md` (Kids, Child, Step, Skipped, Due date, Birth date, Appointment). Decisions: ADR 0014 (push) and ADR 0015 (relative deadlines). Step content: `docs/research/kids-dutch-steps.md`.

## Behaviour

- Switchable Module `kids`, on by default like every other Module. Its tab appears only once the Household has a Child. Until then, Settings → Modules shows a row "Expecting a baby?" that opens the Add child form.
- **Add child:** name (optional, shown as "Baby"), Due date, and who is pregnant (a Member). The other Member is the partner. The Child gets its own copy of the Dutch Step list. With only one Member, every Step is assigned to both.
- **Kids page** (one tab per Child when there are several):
  - Opens unboxed with the key figure: "Week 24 · 112 days to go", after the birth "Lotte · 3 weeks old". Edit Due date, Birth date and name from there.
  - Then Steps that are overdue or due within 14 days, then upcoming Appointments, then every Step grouped by phase: 1st trimester (to week 13), 2nd (14–27), 3rd (28+), First week, First months (to 3 months), Later, Whenever relevant. Done and Skipped Steps fold away per phase.
- **Step:** title (English with Dutch term), note, official link with the date it was checked, assignee (pregnant Member, partner or both), deadline as an offset from the Due date or Birth date or none. Actions: Done, Skip, Reopen, edit, delete; add a custom Step. Link Vault Entries (only ones the viewer can see are shown).
- **Deadlines are computed, not stored** (ADR 0015): `anchorDate + offsetDays`. Moving the Due date moves every open Step for free. Closing a Step stores the deadline it had (`closedDeadline`), so done and Skipped Steps keep their dates.
- **Entering the Birth date:** open Steps anchored to the Due date become Skipped, except those marked `carriesOver` (see open question 1).
- **Steps about the parents** (wills, samenlevingscontract, pension and insurance beneficiaries; `aboutParents`): for a later Child they start as Done if the same `seedKey` was done for an earlier Child.
- **Appointment:** date and time, title, place, notes. Belongs to one Child. Listed upcoming first, past ones below with their notes.
- **Child's IDs:** Vault Templates "BSN" (category ID) and "Health insurance card" (category Insurance), with Secret Fields, starting Shared. No separate "Kids" Vault category was added. A Child links to Vault Entries; the Child page shows them as a short row list.
- **Hospital bag:** the Step "Pack hospital bag" has a button "Create packing list". It creates a Shared Shopping list "Hospital bag" with seeded items, once per Household; later the button opens it.
- **Inbox:** a Step due within 7 days or overdue (to its assignee, or both), an Appointment tomorrow or today (to everyone).
- **Daily push** (ADR 0014): a Step 7 days before its deadline and on the day; an Appointment the day before and on the day. Recorded in Earlier like every Notification.
- **Today:** a small "Kids" glance with Appointments today or tomorrow and Steps due this week, only when there are any.
- **Not built:** name ideas (next), growth and vaccination tracking, week-by-week info, contraction timer, twins, other countries.

## Data model (one migration, `2026120x_kids`)

```prisma
model Child {
  id          String    @id @default(cuid())
  householdId String
  name        String?                       // shown as "Baby" when empty
  dueDate     DateTime  @db.Date
  birthDate   DateTime? @db.Date
  pregnantId  String?                       // Member who is pregnant; the other is the partner
  position    Int       @default(0)
  createdAt   DateTime  @default(now())
  steps        ChildStep[]
  appointments Appointment[]
  vaultEntries ChildVaultEntry[]
  @@map("children")
}

enum StepAnchor { DUE BIRTH NONE }
enum StepStatus { OPEN DONE SKIPPED }
enum StepAssignee { PREGNANT PARTNER BOTH }

model ChildStep {
  id             String       @id @default(cuid())
  childId        String
  seedKey        String?                    // null for custom Steps; matches across Children
  title          String
  dutchTerm      String?
  note           String?
  sourceUrl      String?
  checkedOn      DateTime?    @db.Date
  anchor         StepAnchor
  offsetDays     Int?                       // relative to Due date or Birth date; null when anchor = NONE
  assignee       StepAssignee @default(BOTH)
  aboutParents   Boolean      @default(false)
  carriesOver    Boolean      @default(false) // stays open at birth instead of becoming Skipped
  status         StepStatus   @default(OPEN)
  closedDeadline DateTime?    @db.Date
  closedAt       DateTime?
  closedById     String?
  position       Int          @default(0)
  vaultEntries   ChildStepVaultEntry[]
  @@index([childId, status])
  @@map("child_steps")
}

model Appointment {
  id        String   @id @default(cuid())
  childId   String
  startsAt  DateTime
  title     String
  place     String?
  notes     String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  @@index([childId, startsAt])
  @@map("appointments")
}

model ChildVaultEntry     { childId String; vaultEntryId String; @@id([childId, vaultEntryId]) }
model ChildStepVaultEntry { stepId  String; vaultEntryId String; @@id([stepId, vaultEntryId]) }
```

Plus `Household.hospitalBagListId String?` (`onDelete: SetNull`). All relations cascade from Household and Child; deleting a Vault Entry removes its links only.
Assignee is stored as a role, not a user id, so it follows `pregnantId` if that is changed. Pregnancy week N becomes `offsetDays = (N − 40) × 7` against the Due date.

## Files

| Area | New / changed |
| --- | --- |
| Module | `src/lib/modules.ts` (`kids`), `src/components/ui/nav-shell.tsx` (tab only when a Child exists), Settings → Modules row |
| Content | `src/lib/kids-steps.ts`: the 34 seeded Steps from the research, each with `seedKey`, anchor, offset, assignee, flags, source and check date; `src/lib/kids.ts`: deadline, phase and pregnancy-week helpers |
| API | `src/server/api/routers/kids.ts` (child CRUD, birth, steps, appointments, vault links, hospital bag); register in `root.ts` |
| Pages | `src/app/(app)/kids/page.tsx`, `loading.tsx`, `layout.tsx`; components in `src/components/kids/` |
| Vault | `VAULT_TEMPLATES` in `src/lib/vault.ts`: BSN, Health insurance card; a "Kids" Vault category created on first use |
| Inbox | `src/server/api/routers/inbox.ts`: kinds `step` and `appointment` |
| Push | `src/server/reminder-digest.ts`: `kids` part of the Digest and message; `/kids` as URL when only Kids items |
| Today | `src/app/(app)/today/page.tsx` and `src/components/today/`: Kids glance |
| Demo | `src/server/demo/seed.ts`: one Child at week 26, erkenning and a few Steps done, two past Appointments with notes, one upcoming (the hospital bag list is left for the button to make) |

## Order of work

1. Schema and migration SQL; apply to the **dev branch** and the **Demo** (`npm run demo:migrate`). Never with a shadow database pointed at a real one.
2. `kids-steps.ts` content from the research, and `kids.ts` helpers. Small unit checks for deadline, phase and birth rules (run with `tsx`).
3. Router and the Kids page: add child, key figure, Steps by phase, Step actions, custom Steps.
4. Appointments.
5. Vault links and Templates; hospital bag list.
6. Inbox, push digest, Today glance.
7. Demo seed; Settings → Modules row.
8. Check: `npm run lint`, `npx tsc --noEmit`, `npm run build`; in the local Demo (:3100, "Continue as Alex") on phone and desktop widths; `tests/mobile/audit.mjs`.
9. PR. Then production migration — **🛑 APPROVAL**: through the Neon MCP as for Recipes (SQL plus `_prisma_migrations` row, checksum checked against dev). The `nest` project is at its branch limit, so the backup branch needs an old `pre-*` branch removed first (`pre-auth-cleanup` is the oldest), with Paul's OK.

## Open questions (answered 2026-11-30: all three as proposed)

1. **Erkenning after a birth that comes early.** Some before-birth Steps can still be done after the birth (erkenning at the birth registration, informing the employer, the wills). Auto-skipping them would hide the most important one. Proposal: mark them `carriesOver`; at birth they stay open and are re-anchored to the Birth date (erkenning: day 3, together with the birth registration). Everything else anchored to the Due date becomes Skipped as agreed.
2. **Steps for the pregnant Member's own employment** (leave notice, WAZO benefit, telling the employer about the birth) assume she is employed. Proposal: seed them anyway; the note says "if employed", and they can be Skipped.
3. **Content updates.** The seeded list is copied per Child, so a later correction in `kids-steps.ts` does not reach an existing Child. Proposal: accept this for v1; `seedKey` and `checkedOn` make a later "update from the latest list" possible.
