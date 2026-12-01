# Specification: Freelance Quote Calculator

**Status:** Approved by the product owner (2026-12-01); user stories simplified to seven after approval, awaiting review.
**Sources:** `assignment.md` (constraints and deliverables), `CONTEXT.md` (glossary), `docs/discovery/discovery-log.md` (confirmed decisions D-1 to D-30, assumptions, risks, exclusions).
**Scope guard:** a small, single-screen calculator buildable in the assignment's 2–4 hours. Where this spec and the discovery log differ, the difference is listed under *Decisions made during specification* with its reason.

Glossary terms (Freelancer, Client, Hourly Rate, Project Name, Task, Estimated Hours, Total Estimated Hours, Labour Cost, Contingency, Expense, Total Expenses, Reminder, Quote, Quote Total, Incomplete Quote) are used exactly as defined in `CONTEXT.md`. "Alex" is the example Freelancer used in stories; the role is always the Freelancer.

---

## Problem Statement

Alex is an independent freelancer who prices his own projects. When a Client asks for a quote, Alex has to turn a rough sense of the work into a single figure he will be held to. He usually underprices, and not because his Hourly Rate is wrong: his project estimate is.

- He forgets work that always happens but never feels like "the project": client meetings, emails, research, revision rounds, admin and handover.
- He overlooks costs he will pay himself: software licences, stock assets, hosting, subcontractors, travel and platform fees.
- He has no deliberate allowance for the unexpected, so overruns come out of his own pocket, or he pads the figure by gut feeling and then can't explain it.
- A typo or a blank field in a spreadsheet can quietly produce a wrong number, and he only finds out after the Client has accepted it.
- Once he has a figure, he retypes it into an email, which is slow and invites more mistakes.

## Solution

A single-screen web calculator that turns Alex's existing Hourly Rate, a list of Tasks with Estimated Hours, a list of Expenses and a visible Contingency into a Quote he can explain line by line.

- Reminders prompt him for commonly forgotten Tasks and Expenses with one click.
- Contingency is pre-filled at 10%, shown as its own line with its percentage and amount, and fully under his control.
- A breakdown updates as he types. The Quote Total appears only when every entry is complete and valid. Until then the app tells him, calmly, what still needs attention and marks each problem on its field.
- Once the Quote is complete, he copies a cleanly formatted text version and pastes it straight to the Client.
- His work is saved in the browser automatically and restored after a refresh or a browser restart. When he moves on to the next project, New Quote clears the project-specific entries (after confirmation) and keeps his Hourly Rate and currency.

The app does not set, recommend or judge Alex's Hourly Rate, calculate tax, apply discounts or produce documents.

---

## User Stories

Seven stories, one for each job (see *Product documents plan*). Interaction details, validation rules and edge cases sit in each story's acceptance criteria; the full rules they refer to are under *Implementation Decisions*. Amounts are in USD unless stated.

| Story | Title | Serves |
|---|---|---|
| S-1 | Plan all the work | J-1 |
| S-2 | Recover project costs | J-2 |
| S-3 | Allow for the unexpected | J-3 |
| S-4 | See how the Quote adds up | J-4 |
| S-5 | Trust the Quote Total | J-5 |
| S-6 | Send the Quote to the Client | J-6 |
| S-7 | Keep my work and start the next Quote | J-7 |

### S-1: Plan all the work *(serves J-1)*

As Alex, a freelancer, I want to break the project into named Tasks with estimated hours, with reminders for work I usually forget, so that I can price all the work I'll actually do.

1. Given a blank Quote, when I look at the Tasks section, then there are no Tasks and the summary area shows "Add at least one Task to see your Quote Total" as a neutral prompt, not an error.
2. Given any Quote, when I click Add Task, then an empty Task row is added at the end of the list, the cursor is in its name field, and no errors are shown.
3. Given Tasks of 2 and 38 hours, then Total Estimated Hours shows "40 h"; when I change 38 to 38.5, it shows "40.5 h" straight away.
4. Given a Task, when I enter hours of `0.5` or `10000`, then they are accepted; `0` shows "Hours must be greater than 0"; `10000.01` shows "Hours can be at most 10,000"; `1.234` shows "Use at most 2 decimal places".
5. Given no Task matches "Revisions", when I click the Revisions reminder, then a Task named "Revisions" with empty hours is added at the end, the cursor moves to its hours field, and no error is shown.
6. Given a Task named " revisions " exists, then the Revisions reminder is greyed out and can't be activated; when I rename that Task to something else or remove it, then the reminder becomes available again.
7. Given a Task named "Revisions" exists, when I type "Revisions" as another Task's name, then it is accepted.
8. Given I leave a Task's name empty and move to another field, then "Enter a name for this Task" appears; the name field accepts at most 80 characters.
9. Given several Tasks, when I click Remove on one, then it disappears immediately and Total Estimated Hours updates; when I remove the last Task, the "Add at least one Task" prompt returns.

### S-2: Recover project costs *(serves J-2)*

As Alex, a freelancer, I want to list the costs I'll pay for the project, with reminders for costs I usually overlook, so that I can recover them from the Client instead of paying them myself.

1. Given any Quote, when I click Add Expense, then an empty Expense row is added at the end of the list, the cursor is in its name field, and no errors are shown.
2. Given Expenses "Travel" 150 and "Software licences" 300, then each is listed at exactly its amount and Total Expenses shows "$450.00"; no markup or Contingency is added to them.
3. Given an Expense, when I enter `0`, then it is accepted and shown as "$0.00"; when I leave the amount empty and move on, then "Enter an amount (0 is allowed)" appears and no Quote Total is shown.
4. Given an Expense, when I enter `1000000`, then it is accepted; `1000000.01` shows "Amount can be at most 1,000,000".
5. Given no Expenses, then the breakdown shows "No expenses" and Total Expenses "$0.00", and the Quote can still be complete.
6. Given no Expense matches "Travel", when I click the Travel reminder, then an Expense named "Travel" with an empty amount is added and the cursor moves to its amount field; while it exists the Travel reminder is unavailable, but I can still type "Travel" as another Expense's name.
7. Given I added "Stock Assets" by mistake and left its amount empty, when I click Remove on it, then it disappears and no longer counts as an entry needing attention.

### S-3: Allow for the unexpected *(serves J-3)*

As Alex, a freelancer, I want a visible contingency allowance on my labour, starting at 10%, so that I can cover unforeseen work without padding the price invisibly.

1. Given a new Quote, then the Contingency field shows `10` with the helper text "For work you can't foresee. Add planned work, such as revision rounds, as a Task."
2. Given a Labour Cost of $2,400.00 and Contingency 10, then the breakdown shows "Contingency (10%): $240.00"; when I change it to 12.5, it shows "Contingency (12.5%): $300.00".
3. Given the worked example with $450.00 of Expenses, then the Contingency amount is still $240.00, because it applies to Labour Cost only.
4. Given Contingency `0`, then the breakdown shows "Contingency (0%): $0.00" and the Quote can be complete; `100` gives an amount equal to Labour Cost; `100.01` shows "Contingency can be at most 100%".
5. Given I clear the Contingency field and move on, then "Enter a percentage (0 is allowed)" appears, the Contingency line shows "—", and no Quote Total is shown.
6. Given a Labour Cost of $41.66 and Contingency 12.5, then the Contingency amount is $5.21 (5.2075 rounded half-up).

### S-4: See how the Quote adds up *(serves J-4)*

As Alex, a freelancer, I want to enter my hourly rate and currency and see a live, line-by-line breakdown of the Quote, so that I can explain exactly how the total was reached.

1. Given Tasks of 2 h and 38 h, an Hourly Rate of 60, Contingency 10 and Expenses of 150 and 300, then without pressing any button the breakdown shows each Task with its hours, "Total Estimated Hours: 40 h", "Hourly Rate: $60.00/h", "Labour Cost: $2,400.00", "Contingency (10%): $240.00", each Expense, "Total Expenses: $450.00" and "Quote Total (excluding tax): $3,090.00".
2. Given the Quote above, when I change the Hourly Rate to 65, then Labour Cost, Contingency and Quote Total update immediately to $2,600.00, $260.00 and $3,310.00.
3. Given the Hourly Rate field, when I enter `10000`, then it is accepted; `0` shows "Hourly rate must be greater than 0"; `10000.01` shows "Hourly rate can be at most 10,000"; leaving it empty shows "Enter your hourly rate" once I move on.
4. Given a new Quote, then the currency is USD; when I choose EUR, GBP, AUD or CAD, then every amount is shown with €, £, A$ or CA$ respectively and no number changes (the worked example shows "€3,090.00").
5. Given 1.25 h at 33.33 and Contingency 12.5, then the breakdown shows Labour Cost $41.66, Contingency $5.21 and Quote Total $46.87, and the lines shown add up exactly to the total shown.
6. Given one Task of 10,000 h at 10,000, Contingency 100 and one Expense of 1,000,000, then the Quote Total is exactly $201,000,000.00; given one Task of 0.01 h at 0.01, then Labour Cost and Quote Total show $0.00 as a valid result.
7. Given a line whose inputs are not all valid (for example an empty Hourly Rate), then that line and every line that depends on it show "—", never a partial value.
8. Given I enter the Project Name "Website redesign", then it appears as the breakdown heading; given I leave it empty, then the heading reads "Untitled Project" (in muted text) and no error appears; the field accepts at most 80 characters.

### S-5: Trust the Quote Total *(serves J-5)*

As Alex, a freelancer, I want the calculator to refuse to show a total while anything is missing or mistyped, and to tell me what to fix, so that I can quote without fear of a hidden mistake.

1. Given a complete Quote showing $3,090.00, when I clear one Expense amount, then the Quote Total disappears immediately, "Quote incomplete: 1 entry needs attention" is shown and Copy Quote is disabled; when I enter the amount again, the correct total returns without reloading.
2. Given I add the Software Licences reminder and leave its amount empty, then no Quote Total is shown; the empty amount is never treated as 0.
3. Given any number field, when I type `1,5`, then "Use a dot for decimals, e.g. 1.5" appears; `-5` shows "Negative numbers aren't allowed"; `1.234` shows "Use at most 2 decimal places"; `abc`, `1e3`, `$60` and `5.` show that field's "Enter a number, e.g. …" message; ` 12 ` and `.5` are accepted as 12 and 0.5.
4. Given a newly added or reminder-added entry, then no errors are shown until I leave an empty field or type something invalid; an invalid value shows its message as I type; fixing it removes the message immediately; what I typed is never cleared or changed.
5. Given an empty Hourly Rate and two Tasks that each have a problem, then the summary reads "Quote incomplete: 3 entries need attention"; with a single problem it reads "1 entry needs attention".
6. Given empty fields I haven't visited yet, when I click "Show what needs attention", then every outstanding message is shown.
7. Given a Task or Expense name made only of spaces, then it counts as empty and blocks the Quote Total.
8. Given no Tasks and an empty Hourly Rate, then the summary shows both "Add at least one Task to see your Quote Total" and "1 entry needs attention".

### S-6: Send the Quote to the Client *(serves J-6)*

As Alex, a freelancer, I want to copy the finished Quote as clean, readable text, so that I can paste it straight into a message to the Client without retyping it.

1. Given the complete worked example with Project Name "Website redesign", when I click Copy Quote, then the clipboard holds exactly the reference text under *Copy Quote* (headings, line breaks, indentation and blank lines between sections) and the Copy Quote button reads "Quote copied" for about 2 seconds, then returns to "Copy Quote".
2. Given no Project Name, then the copied text starts with the line "Quote".
3. Given no Expenses, then the copied Expenses section reads "Expenses" followed by "  None", and Total Expenses shows $0.00.
4. Given the currency is EUR, then the copied amounts use € and the last line reads "Quote Total: €3,090.00 (EUR, excluding tax)".
5. Given an incomplete Quote, then Copy Quote is disabled (pressing it does nothing) and "Complete the Quote to copy it" appears in a tooltip when the button is hovered or focused by keyboard.
6. Given the browser blocks clipboard access, when I click Copy Quote, then "Couldn't copy the Quote. Your browser blocked clipboard access." is shown, the app keeps working and the Quote is unchanged.
7. Given names typed with extra leading or trailing spaces, then they appear trimmed in the copied text, in the same order as on screen.

### S-7: Keep my work and start the next Quote *(serves J-7)*

As Alex, a freelancer, I want my Quote kept when I refresh or come back later, and a safe way to start the next one, so that I can pick up where I left off without retyping or mixing up projects.

1. Given a Quote with a Task whose hours read `1,5` and an Expense with an empty amount, when I refresh the page or close and reopen the browser, then every field is restored exactly as I left it, including the invalid and empty values.
2. Given the saved data is damaged or unreadable, when I open the app, then it starts with a blank Quote (USD, Contingency 10, no Tasks) and does not crash.
3. Given the browser blocks local storage, when I use the app, then everything still works and the notice "Your progress can't be saved in this browser. Copy your Quote before closing or refreshing the page." is shown.
4. Given any Quote, when I click New Quote, then an in-page confirmation asks "Start a new Quote?" and explains that the Project Name, Tasks and Expenses will be cleared, Contingency reset to 10%, and the Hourly Rate and currency kept.
5. Given the confirmation is open, when I click Cancel, press Escape or click outside it, then nothing in the Quote changes.
6. Given a Quote with Hourly Rate 60 in EUR, when I confirm New Quote, then the Project Name is empty, there are no Tasks or Expenses, Contingency is 10, the Hourly Rate is still 60 and the currency still EUR; after a refresh the new Quote is still shown.
7. Given nothing has been saved in this browser yet (a first visit), when I open the app, then it shows a realistic example project as a complete Quote to explore: Project Name "Bakery website redesign", USD, Hourly Rate 75, eight Tasks totalling 93 h, three Expenses totalling $385.00 and Contingency 10, giving Labour Cost $6,975.00, Contingency (10%) $697.50 and Quote Total $8,057.50. The same example appears when the browser blocks storage. New Quote clears it like any other Quote, a Quote cleared that way stays empty after a refresh, and damaged saved data still starts a blank Quote (S-7.2).

---

## Implementation Decisions

### Decisions made during specification

| Item | Resolution |
|---|---|
| A-1 | Confirmed: one role, the Freelancer. |
| A-5 | Confirmed: Reminders are small quick-add buttons under each list. |
| A-8 | Confirmed, with the number grammar below. |
| A-12 | Confirmed: no stale totals. |
| A-13 | Confirmed: names are capped at 80 characters by the input itself; whitespace-only names are empty. |
| A-14 | Confirmed: an empty Contingency is missing, not 0%. |
| A-15 | Confirmed: Copy Quote is disabled while the Quote is incomplete. |
| A-16 / Q-11 | Confirmed: copied text mirrors the breakdown, in the format below. |
| A-17 | Confirmed: saved exactly as typed; unavailable storage is announced and the app keeps working. |
| A-18 | Confirmed: "Add at least one Task" is a neutral prompt on a blank Quote. |
| A-19 | Confirmed: cancelling New Quote changes nothing. |
| Q-8 | Limits set as below. |
| **Q-10 (changes D-30)** | **New Quote keeps the Hourly Rate and currency**; it clears the Project Name, Tasks and Expenses and resets Contingency to 10%. D-30 said a new Quote "starts blank"; the product owner chose to keep rate and currency to remove friction. |
| Reminder labels | Shown in Title Case as the product owner illustrated. D-6's full lists are kept, so **Handover** remains a Task Reminder and the Expense Reminders read **Hosting & Domains** and **Payment & Platform Fees** to preserve D-6's meaning. |
| Rate derivation (X-1) | Not a job the calculator supports and not a core story. |

### Technology

- Vite, React and TypeScript, tested with Vitest, on Node.js 20. Runs locally with `npm install` and `npm run dev`. No backend, accounts, API keys or cloud services.
- Clipboard access uses the browser's asynchronous clipboard API, which works on `localhost` and HTTPS.

### Modules

1. **Quote module (pure, no browser APIs).** The single deep module holding all product rules. Its interface:
   - *State transitions* on the Quote as typed: set Project Name, set currency, set Hourly Rate, set Contingency, add blank Task, add Task from Reminder, update Task, remove Task, and the same three-plus-one for Expenses, and start New Quote. All raw values are kept as the strings Alex typed.
   - *Evaluation*: given the Quote as typed, returns the error (if any) for every field, the breakdown lines (each either a value or "not calculable"), whether at least one Task exists, the number of entries needing attention, whether the Quote is complete, the Quote Total (only when complete), which Reminders are available, and the copy text (only when complete).
   - Number parsing, the error-message rules, integer-cent arithmetic, rounding, money and hours formatting, Reminder matching and the copy-text format all live behind this interface.
2. **Persistence module.** Loads and saves the Quote as typed, with the storage passed in. Reports whether saving is working. Never throws to the caller.
3. **Screen.** React components that render the Quote module's output and send state transitions. It owns only presentation state: which fields have been visited, whether "Show what needs attention" was used, whether the New Quote confirmation is open, and the copy status message. None of this is saved.

### Screen layout

- One page titled **Freelance Quote Calculator**, with a **New Quote** button in the header.
- Wide screens: inputs on the left, breakdown on the right (kept in view while scrolling). Narrow screens: inputs first, breakdown below. No horizontal scrolling at phone widths.
- Input sections, in order:
  1. **Project**: Project Name (optional, placeholder "e.g. Website redesign"), Currency select, Hourly Rate (with the currency symbol shown beside it and "/h" after it).
  2. **Tasks**: one row per Task (Name, Hours, Remove). An **Add Task** button. Below it, "Often forgotten:" followed by the six Task Reminder buttons.
  3. **Expenses**: one row per Expense (Name, Amount, Remove). An **Add Expense** button. Below it, "Often overlooked:" followed by the six Expense Reminder buttons.
  4. **Contingency**: a percentage input with helper text: "For work you can't foresee. Add planned work, such as revision rounds, as a Task."
- Every input has a visible label. Field errors appear directly beneath the field, are linked to it for screen readers, and are visually distinct. The Quote Total / summary area is announced politely to screen readers when it changes. Everything is usable by keyboard.

### Initial state

| Field | Initial value |
|---|---|
| Project Name | empty |
| Currency | USD |
| Hourly Rate | empty |
| Tasks | none |
| Expenses | none |
| Contingency | `10` |

If a saved Quote exists, it is restored instead (see Persistence). On a first visit, when nothing is saved yet (or storage is blocked), the app starts with a realistic example project instead, so there is a Quote to explore at once. It is "Bakery website redesign" in USD at an Hourly Rate of 75 with Contingency 10. Its eight Tasks are: Discovery workshop and brief 3 h, Sitemap and content plan 6 h, Wireframes 10 h, Visual design (homepage and 4 templates) 24 h, Responsive front-end build 32 h, CMS setup and content migration 8 h, Revision rounds (2) 6 h, and Client Meetings 4 h. Its three Expenses are: Design software licence (1 month) 120, Stock Assets 85, and Hosting and domain (first year) 180. That gives 93 h, Labour Cost $6,975.00, Contingency $697.50, Total Expenses $385.00 and Quote Total $8,057.50. New Quote still produces the initial state above.

### Number input rules

Applies to Hourly Rate, Estimated Hours, Expense amount and Contingency. Leading and trailing spaces are ignored. Checks run in this order; the first that applies sets the message.

| # | Condition | Message |
|---|---|---|
| 1 | Empty | Field-specific "required" message (table below) |
| 2 | Contains a comma | "Use a dot for decimals, e.g. 1.5" |
| 3 | Starts with a minus sign | "Negative numbers aren't allowed" |
| 4 | Digits, a dot and 3 or more decimal digits (e.g. `1.234`) | "Use at most 2 decimal places" |
| 5 | Anything other than digits with an optional dot and 1–2 decimal digits; a leading dot is allowed (`.5`), a trailing dot is not (`5.`) | Field-specific "Enter a number" message |
| 6 | Zero, where zero is not allowed | Field-specific "greater than 0" message |
| 7 | Above the upper limit | Field-specific limit message |

Accepted examples: `60`, `60.5`, `60.50`, `.5`, `007` (read as 7), ` 12 `. Rejected examples: `1,5`, `1,000`, `-5`, `1.234`, `1e3`, `$60`, `60h`, `5.`, `1.2.3`, `abc`, `Infinity`.

| Field | Required message | Not-a-number message | Zero allowed? | Zero message | Upper limit (inclusive) | Limit message |
|---|---|---|---|---|---|---|
| Hourly Rate | "Enter your hourly rate" | "Enter a number, e.g. 60" | No | "Hourly rate must be greater than 0" | 10,000 | "Hourly rate can be at most 10,000" |
| Estimated Hours | "Enter the estimated hours" | "Enter a number, e.g. 1.5" | No | "Hours must be greater than 0" | 10,000 | "Hours can be at most 10,000" |
| Expense amount | "Enter an amount (0 is allowed)" | "Enter a number, e.g. 150" | Yes | — | 1,000,000 | "Amount can be at most 1,000,000" |
| Contingency | "Enter a percentage (0 is allowed)" | "Enter a number, e.g. 10" | Yes | — | 100 | "Contingency can be at most 100%" |

### Name rules

- Task and Expense names are required. A name that is empty or only spaces shows "Enter a name for this Task" / "Enter a name for this Expense".
- Project Name is optional and never shows an error.
- All three name inputs accept at most 80 characters; the input stops accepting characters beyond that, so no error is needed.
- Names are stored as typed. In the breakdown and the copied text they are shown with leading and trailing spaces removed.

### When errors are shown

- A **non-empty** invalid value shows its message immediately while Alex types (rules 2–7).
- A **required** message (empty value) appears only after Alex has left that field, or after he uses "Show what needs attention".
- A newly added entry, whether blank or from a Reminder, shows no errors until one of the above happens.
- After a page reload, visited-field state starts fresh: non-empty invalid values show their messages; empty ones wait for a visit or "Show what needs attention".
- Fixing a value removes its message immediately.
- Errors never block typing, never clear what Alex typed and never move the focus.

### Completeness and the summary area

The Quote is **complete** when all of these hold: at least one Task exists; the Hourly Rate is valid; the Contingency is valid; every Task has a valid name and valid hours; every Expense has a valid name and a valid amount.

The **entries needing attention** count is: 1 for an invalid or empty Hourly Rate, plus 1 for an invalid or empty Contingency, plus 1 for each Task row with any problem, plus 1 for each Expense row with any problem. It counts every problem whether or not its message is currently shown.

The area at the bottom of the breakdown shows exactly one of:

| State | Shown |
|---|---|
| Complete | "Quote Total (excluding tax)" with the amount, prominently. Copy Quote enabled. |
| No Tasks and nothing else needs attention | Neutral prompt: "Add at least one Task to see your Quote Total". |
| No Tasks and N entries need attention | "Add at least one Task to see your Quote Total" and, beneath it, the attention line below. |
| Tasks exist and N entries need attention | "Quote incomplete: N entries need attention" (singular: "1 entry needs attention") with a **Show what needs attention** link that reveals all outstanding messages. |

In every non-complete state Copy Quote is disabled (pressing it does nothing) and "Complete the Quote to copy it" appears in a tooltip when the button is hovered or focused by keyboard.

### Breakdown lines

The breakdown shows these lines in order. A line shows a value only when all of its inputs are valid; otherwise it shows "—". It never shows a partial sum.

| Line | Shown value | Needs |
|---|---|---|
| Project Name (heading) | the name, or "Untitled Project" in muted text if empty | — |
| Each Task | name (or "Unnamed Task" in muted text if empty) and its hours, e.g. "2 h" | that Task's hours valid (for the hours) |
| Total Estimated Hours | e.g. "40 h" | every Task's hours valid, and at least one Task |
| Hourly Rate | e.g. "$60.00/h" | valid Hourly Rate |
| Labour Cost | money | Total Estimated Hours and Hourly Rate both calculable |
| Contingency (P%) | money, with P shown, e.g. "Contingency (12.5%)" | Labour Cost calculable and Contingency valid |
| Each Expense | name (or "Unnamed Expense") and amount | that Expense's amount valid |
| Total Expenses | money; "$0.00" when there are no Expenses, with "No expenses" shown in place of the list | every Expense amount valid |
| Quote Total (excluding tax) | money | Quote complete (see summary area) |

Missing names block the Quote Total but not the number lines.

### Calculation

All money is calculated in whole cents; all hours in hundredths of an hour; Contingency in hundredths of a percent. This keeps every result exact.

```
Total Estimated Hours = sum of every Task's Estimated Hours
Labour Cost           = Total Estimated Hours × Hourly Rate, rounded half-up to the cent
Contingency amount    = Labour Cost (already rounded) × Contingency %, rounded half-up to the cent
Total Expenses        = sum of every Expense amount
Quote Total           = Labour Cost + Contingency amount + Total Expenses
```

Because each total is the sum of the rounded lines shown above it, the breakdown always adds up exactly (D-26). There are no per-Task money amounts (D-27).

Reference cases (these become automated tests):

| Case | Inputs | Expected |
|---|---|---|
| Worked example | Tasks 2 h + 38 h; rate 60; Contingency 10; Expenses 150 + 300 | Total hours 40 h; Labour $2,400.00; Contingency $240.00; Total Expenses $450.00; Quote Total $3,090.00 |
| Half-up rounding | 1.25 h at 33.33; Contingency 12.5 | Labour $41.66 (41.6625); Contingency $5.21 (5.2075); Quote Total $46.87 |
| Exact half cent | 0.5 h at 0.01 | Labour $0.01 (0.005 rounds up) |
| Very small | 0.01 h at 0.01; Contingency 10 | Labour $0.00; Contingency $0.00; Quote Total $0.00 (valid: correct rounding of a real but tiny amount) |
| Zero contingency | 40 h at 60; Contingency 0 | "Contingency (0%): $0.00"; Quote Total $2,400.00 |
| No expenses | 40 h at 60; Contingency 10; no Expenses | Total Expenses $0.00; Quote Total $2,640.00 |
| Zero expense | as worked example plus an Expense of 0 | Expense shown as $0.00; Quote Total unchanged at $3,090.00 |
| Maximum values | 1 Task 10,000 h; rate 10,000; Contingency 100; 1 Expense 1,000,000 | Labour $100,000,000.00; Contingency $100,000,000.00; Quote Total $201,000,000.00, exact |
| Over the limit | rate 10,000.01 | "Hourly rate can be at most 10,000"; no Labour Cost; no Quote Total |

There is no cap on the number of Tasks or Expenses. Integer-cent arithmetic stays exact for any realistic list (thousands of maximum-sized entries).

### Formatting

- Money uses the same number format for every currency: comma thousands separators, a dot for decimals, always two decimals. Symbols: USD `$`, EUR `€`, GBP `£`, AUD `A$`, CAD `CA$`. Example: `€1,234.56`, `CA$3,090.00`.
- Hours show up to two decimals with trailing zeros removed, followed by " h": `40 h`, `1.5 h`, `0.25 h`.
- Contingency percentage shows up to two decimals with trailing zeros removed: `10%`, `12.5%`.
- Changing currency reformats every amount on screen and in the copied text immediately. No value changes.

### Reminders

| List | Reminder labels (added as the entry's name) |
|---|---|
| Tasks | Client Meetings, Communication, Research, Revisions, Project Administration, Handover |
| Expenses | Software Licences, Stock Assets, Hosting & Domains, Subcontractors, Travel, Payment & Platform Fees |

- Clicking a Reminder immediately adds an entry to the end of its list with the label as the name and the hours or amount empty. Focus moves to that entry's hours or amount field.
- Clicking **Add Task** / **Add Expense** adds an empty entry to the end of the list and moves focus to its name field.
- A Reminder is **unavailable** while its own list contains an entry whose name matches it after trimming, collapsing internal runs of spaces to one, and ignoring capitalisation (`"  client   meetings "` matches "Client Meetings"). Task Reminders check only Tasks; Expense Reminders check only Expenses.
- An unavailable Reminder is shown visibly greyed out, cannot be activated, and is labelled "already added" for screen readers.
- Removing or renaming the matching entry makes the Reminder available again immediately.
- Typed names are never restricted; Alex may type a name that matches a Reminder or duplicates another entry.
- Removing an entry takes effect immediately with no confirmation.

### Copy Quote

- Enabled only when the Quote is complete.
- Copies plain text with line breaks, two-space indentation and a blank line between sections. Reference output for the worked example with Project Name "Website redesign":

```
Quote: Website redesign

Tasks
  Discovery call: 2 h
  Homepage design: 38 h
Total Estimated Hours: 40 h

Hourly Rate: $60.00/h
Labour Cost: $2,400.00
Contingency (10%): $240.00

Expenses
  Travel: $150.00
  Software licences: $300.00
Total Expenses: $450.00

Quote Total: $3,090.00 (USD, excluding tax)
```

- Without a Project Name the first line is `Quote`.
- With no Expenses, the Expenses section reads `Expenses` followed by `  None`, and `Total Expenses` shows `$0.00` in the chosen currency.
- Tasks and Expenses appear in the order shown on screen. Names appear trimmed.
- The total line always names the currency code and "excluding tax".
- On success the Copy Quote button itself reads "Quote copied" (with a tick) for about 2 seconds, then returns to "Copy Quote"; copying again restarts that time.
- If the clipboard is unavailable or refuses, the page shows "Couldn't copy the Quote. Your browser blocked clipboard access." until the next copy attempt. The app does not crash and the Quote is unchanged.

### Persistence

- The Quote as typed (Project Name, currency, Hourly Rate, Contingency, and every Task and Expense with its raw name and value strings, in order) is saved to the browser's local storage under one versioned key after every change.
- On load, a saved Quote is restored exactly: unfinished, empty and invalid values come back as they were and are never fixed, dropped or zeroed. It survives a refresh and closing and reopening the browser.
- Visited-field state, the New Quote dialog and copy messages are not saved.
- If nothing is saved (a first visit), or storage cannot be read, the app starts with the example project (see Initial state). If the saved data is unreadable or not the expected shape, the app starts with the initial state and does not crash. A saved currency outside the five allowed falls back to USD.
- If local storage cannot be read or written (for example blocked by browser settings), the app works fully and shows a persistent notice near the top of the page: "Your progress can't be saved in this browser. Copy your Quote before closing or refreshing the page."
- Only the current Quote is kept. There is no history.

### New Quote

- The **New Quote** button is always available.
- It opens an in-page confirmation (not a browser pop-up): title "Start a new Quote?", text "This clears the Project Name, Tasks and Expenses and resets Contingency to 10%. Your Hourly Rate and currency are kept." Buttons: **Start new Quote** and **Cancel**. Escape and clicking outside also cancel.
- **Start new Quote**: Project Name empty, no Tasks, no Expenses, Contingency `10`. Hourly Rate and currency are kept exactly as they were, including an invalid Hourly Rate. Visited-field state resets. The new state is saved immediately.
- **Cancel**: nothing changes.

---

## Testing Decisions

- **What makes a good test here:** it drives the module through its public interface with inputs Alex could actually type and checks what Alex would observe: messages, line values, completeness, the Quote Total and the copied text. Tests do not inspect internal helpers, so the internals can be refactored freely.
- **Quote module (automated, Vitest).** The main test seam. Covers:
  - every row of the number-input rules table, per field, including the order of checks and boundary values (0, 0.01, the limit and the limit plus 0.01);
  - name rules (empty, whitespace-only);
  - completeness and the attention count across the four summary-area states;
  - every reference calculation case above, and that the lines always sum to the Quote Total;
  - "not calculable" lines when inputs are invalid, and no stale total after a valid Quote is made invalid and then fixed;
  - formatting of all five currencies, hours and percentages;
  - Reminder availability with capitalisation and spacing variants, and availability returning after removal or rename;
  - state transitions, including adding from a Reminder and New Quote keeping the rate and currency;
  - the exact copy text for the worked example, without a Project Name, with no Expenses and in another currency.
- **Persistence module (automated, Vitest)** with a fake storage passed in: round trip of a complete Quote; round trip of an incomplete Quote with empty and invalid values preserved exactly; unreadable data; wrong-shaped data; unknown currency; storage that throws on read; storage that throws on write (reports "not saving" and does not throw).
- **Screen (manual).** Verified by hand in a current browser against each story's acceptance criteria, as the reviewers will do, including copy success and failure, refresh restore, storage-blocked notice and the New Quote dialog. No browser automation, to stay within the time budget.
- **Prior art:** none; this is a new codebase. These tests set the pattern.

---

## Out of Scope

From the discovery log's exclusions, plus decisions above:

- Setting, deriving, recommending or judging the Hourly Rate (X-1). Not a supported job.
- Markup on Expenses (X-2) and percentage-based Expenses or fees (X-3).
- Smart or context-aware Reminders, templates and presets (X-4).
- Per-Task Contingency and per-Task Hourly Rates (X-5).
- Tax calculation of any kind (X-6), discounts (X-7) and rounding the total to a clean figure (X-8).
- Currency conversion, mixed currencies and currencies other than USD, EUR, GBP, AUD and CAD (X-9).
- Accounts, multiple users, Client records, invoicing, time tracking, project management and branded documents (X-10).
- PDF or other document generation (X-11); Copy Quote is the only export.
- Quote history, multiple saved Quotes, cloud storage or sync, and any backend (X-12).
- A Client name field (X-13) and per-Task money amounts (X-14).
- Undo, drag-and-drop reordering, printing, dark mode, localisation and browser automation tests.

---

## Further Notes

### Product documents plan

The three deliverables are written after the build so each story's status reflects what the app actually does.

- **`docs/app-roles.md`: one role.** "A Freelancer is an independent professional who works directly with Clients and prices their own projects using an hourly rate they already charge. They can enter their rate and currency, build lists of Tasks and Expenses, set a Contingency, read a live breakdown, copy a complete Quote and start a new one. They must never be shown or able to copy a Quote Total while any entry is missing or invalid." The Client receives the Quote but does not use the app, so is not a role (A-1).
- **`docs/jobs-to-be-done.md`: seven jobs, all for the Freelancer, none naming the app:**
  - **J-1** When I'm working out what a project will involve, I want to account for all the work it will take, including the parts that are easy to forget, so I can avoid giving away unpaid hours.
  - **J-2** When delivering a project will cost me money, I want to account for every cost I'll incur, so I can recover it from the Client instead of paying it myself.
  - **J-3** When I can't be sure how long the work will take, I want to make a deliberate, visible allowance for the unexpected, so I can absorb overruns without losing money or padding the price invisibly.
  - **J-4** When I've arrived at a price, I want to understand how every part of it was reached, so I can justify it confidently if the Client questions it.
  - **J-5** When I'm about to commit to a price, I want to be certain it isn't distorted by a typo or something I left out, so I can quote without fear of an embarrassing or costly mistake.
  - **J-6** When I'm ready to send a price to a Client, I want to pass on the full breakdown in a clear, professional form without retyping it, so I can respond quickly and look credible.
  - **J-7** When my pricing work is interrupted or I move on to the next project, I want to pick up exactly where I left off or start cleanly, so I don't redo work or mix up projects.
- **`docs/user-stories.md`:** stories S-1 to S-7 above, one per job, each in the style "As Alex, a freelancer, I want to…, so that I can…", with its acceptance criteria in Given / When / Then form (normal case, invalid input, boundaries, very large and very small numbers, and continuing after a result or an error), and a status of Implemented or Not implemented based on the finished app.

### Ticket format for the next stage (`/to-tickets`)

Agreed with the product owner, for presentation only; it does not change the skill's vertical-slice method:

- A short, human-readable title.
- A user story: "As Alex, a freelancer, I want to … so that I can …".
- A brief explanation of what the ticket delivers for Alex.
- Specific, testable acceptance criteria describing what Alex does and how the app responds, including relevant invalid and boundary cases.
- Genuine dependencies on other tickets only.
- Each ticket is an end-to-end slice (rules, screen and tests together), never a frontend-only, backend-only or test-only ticket.

### Follow-ups outside this spec

- The README must later list: what the app is and who it's for, Node.js 20, install/start/test commands, the AI tool and model, any hand-edited code, and assumptions (including R-3 fixed-amount fees and R-5 browser-only storage).
