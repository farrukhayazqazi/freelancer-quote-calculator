# Discovery Log

A record of product discovery for the Freelance Quote Calculator. **This is not a specification.** Terminology lives in `/CONTEXT.md`. The assignment brief (`/assignment.md`) is the source of truth for constraints and deliverables.

**Status: discovery complete (2026-12-01). Specification written in `docs/specification.md`**, which also resolves the remaining working assumptions and Q-8, Q-10 and Q-11.

Each entry is marked as one of:
- **Confirmed decision (D-n)**: agreed with the product owner during discovery.
- **Working assumption (A-n)**: reasonable default, not explicitly confirmed. To be confirmed or overturned during specification.
- **Known risk or simplification (R-n)**: a recognised weakness and how we've chosen to handle it.
- **Open for specification (Q-n)**: a detail left for the specification to settle. None of these change the product's shape.
- **Excluded (X-n)**: deliberately out of scope.

IDs are stable and match the discovery transcript. Gaps in numbering are entries that were promoted to decisions; the original ID is noted on the decision.

---

## Summary

### The problem
An independent Freelancer quoting a project has to turn a vague sense of "how big is this" into a single number they'll be held to. They underprice in two distinct places:

- **A. The Hourly Rate itself is too low.** Unbillable time, holidays, taxes and overheads aren't accounted for.
- **B. The project estimate is wrong.** Hours are underestimated (forgotten meetings, revisions, admin), expenses are overlooked, there's no allowance for the unforeseen, or money is added by gut feeling so the final figure can't be explained.

**The product addresses B.** It takes the Freelancer's existing Hourly Rate as given.

### Alex's needs
- Remember the work and costs that are easy to forget.
- Make an explicit, deliberate allowance for uncertainty, rather than padding invisibly.
- Understand, and be able to defend, every part of the final figure.
- Trust that the number isn't wrong because of a typo or a blank field.
- Take the result to the Client without retyping it.

### Target experience
A single screen. Alex names the project (optional), picks a currency, enters his Hourly Rate, builds lists of Tasks and Expenses (helped by Reminders), and reviews a pre-filled 10% Contingency. A line-by-line breakdown updates as he types. The Quote Total appears only when everything is complete and valid. Otherwise the app says what still needs attention. Once the Quote is complete, he copies it to paste wherever he communicates with the Client. His work survives a page refresh, and he can deliberately start a New Quote.

### Core journey
1. Alex opens the app and sees a blank Quote, or the one he was working on before a refresh. Contingency is pre-filled at 10% and the currency defaults to USD.
2. He optionally enters a Project Name, picks a currency and enters his Hourly Rate.
3. He adds Tasks (name + Estimated Hours), using Task Reminders to prompt for commonly forgotten work.
4. He adds any Expenses (name + amount), using Expense Reminders to prompt for commonly overlooked costs.
5. He reviews the Contingency and keeps it or changes it.
6. He reads the breakdown. If anything is missing or invalid, the Quote Total is withheld and the problems are pointed out. Once everything is valid, the Quote Total is shown.
7. He copies the complete Quote and pastes it into his message to the Client.
8. For the next project, he chooses New Quote, confirms, and starts again.

### Calculation model
```
Total Estimated Hours = sum of Estimated Hours across all Tasks
Labour Cost           = Total Estimated Hours × Hourly Rate                 (rounded to 2 dp)
Contingency amount    = Labour Cost × Contingency %                          (rounded to 2 dp)
Total Expenses        = sum of all Expense amounts
Quote Total           = Labour Cost + Contingency amount + Total Expenses   (excluding tax)
```
The breakdown shows each Task's name and hours, Total Estimated Hours, a single Labour Cost line, the Contingency line (percentage and amount), each Expense, Total Expenses, and the Quote Total.

**Worked example:** Tasks totalling 40h at $60/h give a Labour Cost of $2,400.00. Contingency at 10% is $240.00. Expenses of $150.00 + $300.00 give Total Expenses of $450.00. **Quote Total = $3,090.00 (excl. tax).**

### What the brief requires vs. what discovery decided

| Source | Item |
|---|---|
| **Brief requires** | Runs in a current browser and starts locally with no accounts or keys. Invalid input gives a clear message, never a crash or a wrong result. Roles → Jobs → Stories documents with full traceability. Testable acceptance criteria covering errors, boundaries, large and small numbers, and continuing after an error. Honest Implemented / Not implemented status. |
| **Discovery decided** | Everything under *Confirmed decisions*: what is calculated, from which inputs, how it's explained, how invalid or incomplete input behaves, and what the Freelancer can do with the result. |
| **Scope creep (avoided)** | Everything under *Excluded*. |

---

## Confirmed decisions

### Scope and inputs
- **D-1: Scope is project estimation, not rate setting.** The Freelancer supplies an Hourly Rate they already use. The app builds a Quote from estimated time and expenses on top of that rate.
- **D-2: The Hourly Rate is checked for validity, not adequacy.** Empty, zero, negative or non-numeric rates are rejected with a clear message. The app does not judge whether a valid rate is high enough, and it does not recommend one.
- **D-3: Time is estimated as a list of Tasks.** Each Task has a name and Estimated Hours. The Freelancer can add, edit and remove Tasks. The app calculates Total Estimated Hours automatically.
  - Rationale: breaking a project into Tasks is the most effective guard against forgotten work, and it makes the Quote explainable line by line.
  - Rejected: a single total-hours field (it hides the work that gets underestimated); three-point estimates (too heavy, and they overlap with Contingency).
- **D-19 (was A-2): One Hourly Rate applies to every Task.** No per-Task rates, which are an agency pattern.
- **D-20 (was A-3): Fractional Estimated Hours are allowed** (e.g., 0.5, 1.5), within the two-decimal limit (D-15).
- **D-21: One optional Project Name.** It's a label for the Quote and appears in the copied Quote. There is no separate Client name field.

### Contingency
- **D-4: Uncertainty is handled by a single project-level Contingency percentage.**
  - It applies to Labour Cost only, not to Expenses. Uncertainty lives in time, and a known expense costs what it costs.
  - **It defaults to 10%**, shown as a pre-filled, editable value. The Freelancer can change it to any valid value, including 0%.
  - The breakdown shows both the percentage and the resulting amount as their own line (e.g., "Contingency (10%): $240.00").
  - *Product-owner decision:* the default is 10%, not the 0% originally proposed, because defaults are sticky and a 0% default would leave most Quotes with no allowance at all. Transparency is preserved because the default is visible and its effect is shown in the breakdown.
  - Rejected: per-Task contingency.
- **D-22 (resolves R-2): Foreseen work is a Task; Contingency is for the unforeseen.** Planned revision rounds are entered as a Task. Contingency is a separate allowance for unexpected work. They serve different purposes and don't double-count.

### Expenses
- **D-5: Expenses are a list of named amounts, passed through at cost.**
  - Each Expense has a name and an amount. The Freelancer can add, edit and remove Expenses. Expenses are optional.
  - The breakdown shows each Expense individually and shows Total Expenses.
  - No markup. Time spent sourcing things belongs in a Task.
- **D-23 (resolves R-3): Every Expense is a fixed amount, including payment/platform fees.** Fees calculated as a percentage are out of scope (X-3).

### Reminders
- **D-6: Reminders for commonly overlooked Tasks and Expenses.**
  - *Product-owner decision:* Task Reminders are core, not a stretch, because forgotten work is central to the problem.
  - **Task Reminders:** client meetings, communication, research, revisions, project administration, handover. **Expense Reminders:** software licences, stock assets, hosting/domains, subcontractors, travel, payment/platform fees.
  - Choosing a Reminder adds an entry to the relevant list with the name pre-filled and the hours or amount left empty.
  - Reminders are optional prompts, not mandatory categories. Custom names are always allowed.
  - No smart suggestions, templates, or behaviour beyond adding a pre-named entry.
- **D-24 (was A-4): Duplicate Reminders are prevented by name match.** While an entry exists whose name matches a Reminder (ignoring capitalisation and extra spaces), that Reminder can't be chosen again. Removing or renaming the entry makes it available again. Duplicates the Freelancer types by hand are allowed, e.g., two "Travel" Expenses for two trips.

### Completeness and validation
- **D-7: Incomplete or invalid input never produces a Quote Total.**
  - Breakdown values that can be calculated update live. There is no "Calculate" action.
  - **The Quote Total is withheld until every entry is complete and valid.** In its place, the app explains that the Quote is incomplete and how many entries need attention. Each problem is shown on the field concerned.
  - Rejected: treating blanks as zero; skipping incomplete entries and showing a warning next to a total.
- **D-8: Missing values are never treated as zero**, on any numeric input.
- **D-9: Every Task and every Expense needs a name.**
- **D-10: At least one valid Task is required.** With no Tasks, the app explains that at least one Task must be added.
- **D-11: Unwanted entries can be removed rather than completed**, including entries added from a Reminder. Every entry still in a list must be complete and valid.
- **D-12: Validation is not hostile.** A newly added entry doesn't show errors straight away. Problems are communicated at an appropriate point. Exact timing is for the specification.
- **D-13: Zero is valid for some fields and not others.** Expense amount: 0 allowed. Contingency: 0% allowed. Estimated Hours: must be greater than 0. Hourly Rate: must be greater than 0.
- **D-14: Only a dot is accepted as the decimal separator.** Commas are rejected with a clear message, e.g., "Use a dot for decimals, e.g. 1.5".
- **D-15: At most 2 decimal places on every numeric input.** Excess precision is rejected, not rounded silently.
- **D-25 (was A-10): Every numeric input has a generous upper limit** to catch unrealistic values and slips of the keyboard. The exact limits are set in the specification (Q-8). No validation rules beyond what's needed.

### Calculation and presentation
- **D-16: The Quote Total excludes tax and is labelled "excluding tax".**
- **D-17: One currency per Quote, display only.** Options: **USD, EUR, GBP, AUD, CAD**, with **USD as the default**. Changing the currency changes only the symbol and formatting. There is no conversion.
- **D-18: No discounts and no rounding of the total to a "clean" figure.** The Quote Total is exact to the cent.
- **D-26 (was A-11): The displayed breakdown always adds up to the displayed Quote Total.** Money is shown to two decimal places. Each money line is rounded to the cent where it's displayed, and each total is the exact sum of the lines displayed above it.
- **D-27: The breakdown shows each Task's name and Estimated Hours, but no per-Task money amounts.** Labour is presented as one Labour Cost line (Total Estimated Hours × Hourly Rate). This keeps the money calculation in one clear line and avoids rounding differences between Tasks.

### Using and keeping the Quote
- **D-28: Copy Quote.** One action copies the complete breakdown as text, including the Quote Total and currency, for the Freelancer to paste into an email or message. No PDF generation.
- **D-29: The current Quote survives a page refresh in the same browser.** There are no accounts, no cloud storage and no Quote history. Only the current Quote is kept.
- **D-30: New Quote with confirmation.** A New Quote action asks for confirmation before clearing the current Quote. *Amended during specification (2026-12-01, product-owner decision, resolves Q-10):* New Quote keeps the Hourly Rate and currency, clears the Project Name, Tasks and Expenses, and resets Contingency to 10%. Originally recorded as "a new Quote starts blank". See `docs/specification.md`.

---

## Working assumptions
*Reasonable defaults, not explicitly confirmed. To be confirmed or overturned during specification.*

- **A-1: A single role, the Freelancer.** The Client receives the Quote but doesn't use the app, so under the brief's definition ("who uses the app") they are not a role.
- **A-5: Reminders are presented compactly** alongside their list, so they don't compete with the form.
- **A-8: Only plain, non-negative numbers are accepted.** Scientific notation, currency symbols, units, signs and text are rejected. Surrounding whitespace is ignored.
- **A-12: No stale totals.** When a complete Quote becomes incomplete, the Quote Total disappears immediately. It returns as soon as the problem is fixed. (This follows directly from D-7.)
- **A-13: Name rules.** A name made up only of whitespace counts as empty. Task, Expense and Project names have a maximum length of around 80 characters.
- **A-14: An empty Contingency field is missing, not 0%** (applies D-8).
- **A-15: Copy Quote is available only when the Quote is complete.** This keeps it consistent with D-7: the app never hands over a figure it can't stand behind.
- **A-16: The copied Quote mirrors the on-screen breakdown.** It includes the Project Name (if given), each Task with its hours, Total Estimated Hours, Hourly Rate, Labour Cost, Contingency (percentage and amount), each Expense, Total Expenses, and the Quote Total with its currency and the "excluding tax" label. The app confirms when the copy succeeds and shows a clear message if it fails.
- **A-17: Saving keeps exactly what the Freelancer typed, including incomplete or invalid entries.** A refresh never "fixes", drops or zeroes partial input. If the browser won't allow saving, the app still works fully; it just doesn't remember the Quote.
- **A-18: On a blank Quote, "Add at least one Task" reads as a neutral prompt, not an error** (applies D-12).
- **A-19: Cancelling the New Quote confirmation leaves the current Quote untouched.**

---

## Known risks and simplifications

- **R-1: Reminders deliberately create incomplete entries.** *Handled by* D-7, D-8 and D-11: incomplete entries block the Quote Total and can be removed, so they are never silently treated as zero.
- **R-2: A "Revisions" Task may look like it overlaps with Contingency.** *Handled by* D-22: they serve different purposes. Users may still perceive an overlap, so the difference should be explained near Contingency.
- **R-3: Payment/platform fees are often a percentage of the total.** *Accepted* in D-23: the Freelancer works out the fee and enters it as a fixed amount.
- **R-4: A precise Quote can still rest on a wrong Hourly Rate.** *Accepted* under D-1 and D-2: the app makes no claim about whether the rate is adequate.
- **R-5: A Quote kept in the browser can be lost.** Clearing browser data, private browsing, or switching device or browser loses it. *Accepted* as the trade-off for having no accounts or cloud storage (D-29). Copy Quote (D-28) is the Freelancer's durable record.

---

## Open for specification
*Details for the specification to settle. None of them change the product's shape.*

- **Q-8: The exact upper limits for each numeric input** (D-25). Indicative values: Hourly Rate ≤ 10,000; Estimated Hours per Task ≤ 10,000; Expense ≤ 1,000,000; Contingency ≤ 100%.
- ~~**Q-10: Does New Quote keep the Hourly Rate and currency?**~~ Resolved in specification: yes (D-30 amended).
- **Q-11: The exact format of the copied text** (within A-16).

Resolved during discovery: ~~Q-1~~ (D-7 to D-12); ~~Q-2~~ (D-13 to D-15); ~~Q-3~~ (D-28); ~~Q-4~~ (D-29); ~~Q-5~~ (D-30); ~~Q-6~~ (D-21); ~~Q-7~~ (D-27); ~~Q-9~~ (D-19, D-24).

---

## Excluded

- **X-1: Hourly Rate derivation** (annual income target → billable capacity → minimum rate). This is a real job for the Freelancer, and a candidate for a Not implemented story.
- **X-2: Markup on Expenses.**
- **X-3: Percentage-based Expenses**, including fees calculated as a share of the total.
- **X-4: Smart or context-aware Reminders, project templates, and per-project-type Task presets.**
- **X-5: Per-Task Contingency and per-Task Hourly Rates.**
- **X-6: Tax calculation** (VAT/GST/sales tax) of any kind.
- **X-7: Discounts.**
- **X-8: Rounding the Quote Total to a clean figure.**
- **X-9: Currency conversion, multiple currencies within one Quote, and currencies beyond USD, EUR, GBP, AUD and CAD.**
- **X-10: Agency and business-management features:** multiple users or roles, accounts or login, Client records, invoicing, time tracking, project management, and branded documents.
- **X-11: PDF or other document generation.** Copy Quote is the only way to take the Quote out of the app.
- **X-12: Quote history, multiple saved Quotes, and cloud storage or sync.**
- **X-13: A Client name field.** The Project Name covers labelling.
- **X-14: Per-Task money amounts in the breakdown.**
