# User Stories with Acceptance Criteria

Seven stories, one for each job in [`jobs-to-be-done.md`](jobs-to-be-done.md). Every job belongs to the single role in [`app-roles.md`](app-roles.md), the Freelancer. "Alex" is the example Freelancer.

**Status:** all seven stories are **Implemented**. Every acceptance criterion was verified in the running app on 2026-12-01 (Chrome, desktop and 375px) and re-checked after the final UI refinement (desktop, 814px and 375px), as well as by the automated tests on the Quote and Persistence modules.

| Story | Title | Role | Serves | Status |
|---|---|---|---|---|
| S-1 | Plan all the work | Freelancer | J-1 | Implemented |
| S-2 | Recover project costs | Freelancer | J-2 | Implemented |
| S-3 | Allow for the unexpected | Freelancer | J-3 | Implemented |
| S-4 | See how the Quote adds up | Freelancer | J-4 | Implemented |
| S-5 | Trust the Quote Total | Freelancer | J-5 | Implemented |
| S-6 | Send the Quote to the Client | Freelancer | J-6 | Implemented |
| S-7 | Keep my work and start the next Quote | Freelancer | J-7 | Implemented |

## Conventions used in the acceptance criteria

- Amounts are in USD unless stated.
- **Worked example:** Tasks "Discovery call" 2 h and "Homepage design" 38 h, an Hourly Rate of 60, Contingency 10, and Expenses "Travel" 150 and "Software licences" 300. It gives Labour Cost $2,400.00, Contingency $240.00, Total Expenses $450.00 and Quote Total $3,090.00 (excluding tax).
- "Move on" or "leave a field" means moving focus out of that field.
- Number fields are Hourly Rate, Estimated Hours, Expense amount and Contingency. Each accepts only digits with an optional dot and at most two decimal places. A dot is the only decimal separator.
- Inclusive limits: Hourly Rate up to 10,000, Estimated Hours up to 10,000, Expense amount up to 1,000,000, Contingency up to 100%. Zero is allowed for Expense amount and Contingency only.

---

## S-1: Plan all the work

**Role:** Freelancer · **Serves:** J-1 (Account for all the work) · **Status:** Implemented

As Alex, a freelancer, I want to break the project into named Tasks with estimated hours, with reminders for work I usually forget, so that I can price all the work I'll actually do.

**Acceptance criteria**

1. Given a blank Quote, when I look at the Tasks section, then there are no Tasks and the summary area shows "Add at least one Task to see your Quote Total" as a neutral prompt, not an error.
2. Given any Quote, when I click Add Task, then an empty Task row is added at the end of the list, the cursor is in its name field, and no errors are shown.
3. Given Tasks of 2 and 38 hours, then Total Estimated Hours shows "40 h"; when I change 38 to 38.5, it shows "40.5 h" straight away.
4. Given a Task, when I enter hours of `0.5` or `10000`, then they are accepted; `0` shows "Hours must be greater than 0"; `10000.01` shows "Hours can be at most 10,000"; `1.234` shows "Use at most 2 decimal places".
5. Given no Task matches "Revisions", when I click the Revisions reminder, then a Task named "Revisions" with empty hours is added at the end, the cursor moves to its hours field, and no error is shown.
6. Given a Task named " revisions " exists, then the Revisions reminder is greyed out and can't be activated; when I rename that Task to something else or remove it, then the reminder becomes available again.
7. Given a Task named "Revisions" exists, when I type "Revisions" as another Task's name, then it is accepted.
8. Given I leave a Task's name empty and move to another field, then "Enter a name for this Task" appears; the name field accepts at most 80 characters.
9. Given several Tasks, when I click Remove on one, then it disappears immediately and Total Estimated Hours updates; when I remove the last Task, the "Add at least one Task" prompt returns.

---

## S-2: Recover project costs

**Role:** Freelancer · **Serves:** J-2 (Recover every cost) · **Status:** Implemented

As Alex, a freelancer, I want to list the costs I'll pay for the project, with reminders for costs I usually overlook, so that I can recover them from the Client instead of paying them myself.

**Acceptance criteria**

1. Given any Quote, when I click Add Expense, then an empty Expense row is added at the end of the list, the cursor is in its name field, and no errors are shown.
2. Given Expenses "Travel" 150 and "Software licences" 300, then each is listed at exactly its amount and Total Expenses shows "$450.00"; no markup or Contingency is added to them.
3. Given an Expense, when I enter `0`, then it is accepted and shown as "$0.00"; when I leave the amount empty and move on, then "Enter an amount (0 is allowed)" appears and no Quote Total is shown.
4. Given an Expense, when I enter `1000000`, then it is accepted; `1000000.01` shows "Amount can be at most 1,000,000".
5. Given no Expenses, then the breakdown shows "No expenses" and Total Expenses "$0.00", and the Quote can still be complete.
6. Given no Expense matches "Travel", when I click the Travel reminder, then an Expense named "Travel" with an empty amount is added and the cursor moves to its amount field; while it exists the Travel reminder is unavailable, but I can still type "Travel" as another Expense's name.
7. Given I added "Stock Assets" by mistake and left its amount empty, when I click Remove on it, then it disappears and no longer counts as an entry needing attention.

---

## S-3: Allow for the unexpected

**Role:** Freelancer · **Serves:** J-3 (Allow openly for the unexpected) · **Status:** Implemented

As Alex, a freelancer, I want a visible contingency allowance on my labour, starting at 10%, so that I can cover unforeseen work without padding the price invisibly.

**Acceptance criteria**

1. Given a new Quote, then the Contingency field shows `10` with the helper text "For work you can't foresee. Add planned work, such as revision rounds, as a Task."
2. Given a Labour Cost of $2,400.00 and Contingency 10, then the breakdown shows "Contingency (10%): $240.00"; when I change it to 12.5, it shows "Contingency (12.5%): $300.00".
3. Given the worked example with $450.00 of Expenses, then the Contingency amount is still $240.00, because it applies to Labour Cost only.
4. Given Contingency `0`, then the breakdown shows "Contingency (0%): $0.00" and the Quote can be complete; `100` gives an amount equal to Labour Cost; `100.01` shows "Contingency can be at most 100%".
5. Given I clear the Contingency field and move on, then "Enter a percentage (0 is allowed)" appears, the Contingency line shows "—", and no Quote Total is shown.
6. Given a Labour Cost of $41.66 and Contingency 12.5, then the Contingency amount is $5.21 (5.2075 rounded half-up).

---

## S-4: See how the Quote adds up

**Role:** Freelancer · **Serves:** J-4 (Understand and justify the price) · **Status:** Implemented

As Alex, a freelancer, I want to enter my hourly rate and currency and see a live, line-by-line breakdown of the Quote, so that I can explain exactly how the total was reached.

**Acceptance criteria**

1. Given Tasks of 2 h and 38 h, an Hourly Rate of 60, Contingency 10 and Expenses of 150 and 300, then without pressing any button the breakdown shows each Task with its hours, "Total Estimated Hours: 40 h", "Hourly Rate: $60.00/h", "Labour Cost: $2,400.00", "Contingency (10%): $240.00", each Expense, "Total Expenses: $450.00" and "Quote Total (excluding tax): $3,090.00".
2. Given the Quote above, when I change the Hourly Rate to 65, then Labour Cost, Contingency and Quote Total update immediately to $2,600.00, $260.00 and $3,310.00.
3. Given the Hourly Rate field, when I enter `10000`, then it is accepted; `0` shows "Hourly rate must be greater than 0"; `10000.01` shows "Hourly rate can be at most 10,000"; leaving it empty shows "Enter your hourly rate" once I move on.
4. Given a new Quote, then the currency is USD; when I choose EUR, GBP, AUD or CAD, then every amount is shown with €, £, A$ or CA$ respectively and no number changes (the worked example shows "€3,090.00").
5. Given 1.25 h at 33.33 and Contingency 12.5, then the breakdown shows Labour Cost $41.66, Contingency $5.21 and Quote Total $46.87, and the lines shown add up exactly to the total shown.
6. Given one Task of 10,000 h at 10,000, Contingency 100 and one Expense of 1,000,000, then the Quote Total is exactly $201,000,000.00; given one Task of 0.01 h at 0.01, then Labour Cost and Quote Total show $0.00 as a valid result.
7. Given a line whose inputs are not all valid (for example an empty Hourly Rate), then that line and every line that depends on it show "—", never a partial value.
8. Given I enter the Project Name "Website redesign", then it appears as the breakdown heading; given I leave it empty, then the heading reads "Untitled Project" (in muted text) and no error appears; the field accepts at most 80 characters.

---

## S-5: Trust the Quote Total

**Role:** Freelancer · **Serves:** J-5 (Be certain the price is right) · **Status:** Implemented

As Alex, a freelancer, I want the calculator to refuse to show a total while anything is missing or mistyped, and to tell me what to fix, so that I can quote without fear of a hidden mistake.

**Acceptance criteria**

1. Given a complete Quote showing $3,090.00, when I clear one Expense amount, then the Quote Total disappears immediately, "Quote incomplete: 1 entry needs attention" is shown and Copy Quote is disabled; when I enter the amount again, the correct total returns without reloading.
2. Given I add the Software Licences reminder and leave its amount empty, then no Quote Total is shown; the empty amount is never treated as 0.
3. Given any number field, when I type `1,5`, then "Use a dot for decimals, e.g. 1.5" appears; `-5` shows "Negative numbers aren't allowed"; `1.234` shows "Use at most 2 decimal places"; `abc`, `1e3`, `$60` and `5.` show that field's "Enter a number, e.g. …" message; ` 12 ` and `.5` are accepted as 12 and 0.5.
4. Given a newly added or reminder-added entry, then no errors are shown until I leave an empty field or type something invalid; an invalid value shows its message as I type; fixing it removes the message immediately; what I typed is never cleared or changed.
5. Given an empty Hourly Rate and two Tasks that each have a problem, then the summary reads "Quote incomplete: 3 entries need attention"; with a single problem it reads "1 entry needs attention".
6. Given empty fields I haven't visited yet, when I click "Show what needs attention", then every outstanding message is shown.
7. Given a Task or Expense name made only of spaces, then it counts as empty and blocks the Quote Total.
8. Given no Tasks and an empty Hourly Rate, then the summary shows both "Add at least one Task to see your Quote Total" and "1 entry needs attention".

---

## S-6: Send the Quote to the Client

**Role:** Freelancer · **Serves:** J-6 (Get the price to the Client) · **Status:** Implemented

As Alex, a freelancer, I want to copy the finished Quote as clean, readable text, so that I can paste it straight into a message to the Client without retyping it.

**Reference text** for the worked example with Project Name "Website redesign" (used by criterion 1):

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

**Acceptance criteria**

1. Given the complete worked example with Project Name "Website redesign", when I click Copy Quote, then the clipboard holds exactly the reference text above (headings, line breaks, indentation and blank lines between sections) and the Copy Quote button reads "Quote copied" for about 2 seconds, then returns to "Copy Quote".
2. Given no Project Name, then the copied text starts with the line "Quote".
3. Given no Expenses, then the copied Expenses section reads "Expenses" followed by "  None", and Total Expenses shows $0.00.
4. Given the currency is EUR, then the copied amounts use € and the last line reads "Quote Total: €3,090.00 (EUR, excluding tax)".
5. Given an incomplete Quote, then Copy Quote is disabled (pressing it does nothing) and "Complete the Quote to copy it" appears in a tooltip when the button is hovered or focused by keyboard.
6. Given the browser blocks clipboard access, when I click Copy Quote, then "Couldn't copy the Quote. Your browser blocked clipboard access." is shown, the app keeps working and the Quote is unchanged.
7. Given names typed with extra leading or trailing spaces, then they appear trimmed in the copied text, in the same order as on screen.

---

## S-7: Keep my work and start the next Quote

**Role:** Freelancer · **Serves:** J-7 (Pick up where I left off, or start cleanly) · **Status:** Implemented

As Alex, a freelancer, I want my Quote kept when I refresh or come back later, and a safe way to start the next one, so that I can pick up where I left off without retyping or mixing up projects.

**Acceptance criteria**

1. Given a Quote with a Task whose hours read `1,5` and an Expense with an empty amount, when I refresh the page or close and reopen the browser, then every field is restored exactly as I left it, including the invalid and empty values.
2. Given the saved data is damaged or unreadable, when I open the app, then it starts with a blank Quote (USD, Contingency 10, no Tasks) and does not crash.
3. Given the browser blocks local storage, when I use the app, then everything still works and the notice "Your progress can't be saved in this browser. Copy your Quote before closing or refreshing the page." is shown.
4. Given any Quote, when I click New Quote, then an in-page confirmation asks "Start a new Quote?" and explains that the Project Name, Tasks and Expenses will be cleared, Contingency reset to 10%, and the Hourly Rate and currency kept.
5. Given the confirmation is open, when I click Cancel, press Escape or click outside it, then nothing in the Quote changes.
6. Given a Quote with Hourly Rate 60 in EUR, when I confirm New Quote, then the Project Name is empty, there are no Tasks or Expenses, Contingency is 10, the Hourly Rate is still 60 and the currency still EUR; after a refresh the new Quote is still shown.
7. Given nothing has been saved in this browser yet (a first visit), when I open the app, then it shows a realistic example project as a complete Quote to explore: Project Name "Bakery website redesign", USD, Hourly Rate 75, eight Tasks totalling 93 h, three Expenses totalling $385.00 and Contingency 10, giving Labour Cost $6,975.00, Contingency (10%) $697.50 and Quote Total $8,057.50. The same example appears when the browser blocks storage. New Quote clears it like any other Quote, a Quote cleared that way stays empty after a refresh, and damaged saved data still starts a blank Quote (S-7.2).

---

## Traceability

| Role | Job | Story |
|---|---|---|
| Freelancer (R-1) | J-1 Account for all the work | S-1 |
| Freelancer (R-1) | J-2 Recover every cost | S-2 |
| Freelancer (R-1) | J-3 Allow openly for the unexpected | S-3 |
| Freelancer (R-1) | J-4 Understand and justify the price | S-4 |
| Freelancer (R-1) | J-5 Be certain the price is right | S-5 |
| Freelancer (R-1) | J-6 Get the price to the Client | S-6 |
| Freelancer (R-1) | J-7 Pick up where I left off, or start cleanly | S-7 |
