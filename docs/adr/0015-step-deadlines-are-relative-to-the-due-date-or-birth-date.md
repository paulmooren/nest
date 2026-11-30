# Step deadlines are relative to the Due date or Birth date

A Kids Step stores its deadline as an offset from an anchor ("week 30 of the pregnancy", "3 days after birth"), not as a calendar date. Its actual date is worked out from the Child's Due date until the Birth date is entered, and from the Birth date after that. We chose this over storing fixed dates because both anchors move. The Due date is often corrected at the 12- or 20-week ultrasound, and the birth can come weeks early or late. With fixed dates, every move would mean rewriting each Step by hand or a bulk update that cannot tell a seeded date from one a Member chose.

## Consequences

- Open Steps move when the Due date moves. Done and Skipped Steps keep the date they had when they were closed.
- When the Birth date is entered, unfinished Steps meant for before the birth become Skipped, and Steps meant for after the birth follow the Birth date.
- A Member who wants a fixed date for a custom Step still enters it as an offset. The form converts the chosen date into an offset from the current anchor.
- A Step may have no deadline at all when its moment depends on something other than the Child (childcare starting, a trip abroad). We chose this over a third kind of anchor: those Steps are listed as "Whenever relevant" and never notify.
- Appointments are the exception: they are meetings at a fixed time and never move.
