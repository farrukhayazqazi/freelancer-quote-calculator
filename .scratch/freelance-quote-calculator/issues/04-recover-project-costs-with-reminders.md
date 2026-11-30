# 04: Recover project costs, with Reminders for forgotten work and costs

**User story:** As Alex, a freelancer, I want to list the costs I'll pay for the project and add commonly forgotten Tasks and Expenses with one click, so that my Quote covers all the work and recovers every cost instead of me paying it myself.

**What to build:**
- **Expenses.** Alex can add, edit and remove Expenses (name and amount). Amounts are passed through at cost, with no markup and no Contingency. Expense amounts use the shared number input rules, with 0 allowed. The breakdown lists each Expense and Total Expenses, and the Quote Total becomes Labour Cost + Contingency amount + Total Expenses.
- **Reminders.** Under the Tasks list, "Often forgotten:" is followed by six Task Reminder buttons. Under the Expenses list, "Often overlooked:" is followed by six Expense Reminder buttons. A Reminder adds a pre-named entry and is unavailable while a matching entry exists.

**Blocked by:** 02 (Trust the Quote Total)

**Status:** ready-for-agent

**Spec sources:** S-1, S-2, S-5; *Reminders*, *Number input rules*, *Name rules*, *Breakdown lines*, *Calculation*.

## Acceptance criteria

### Expenses
- [ ] Given any Quote, when I click Add Expense, then an empty Expense row (Name, Amount, Remove) is added at the end of the list, the cursor is in its name field, and no errors are shown. (S-2.1)
- [ ] Given Expenses "Travel" 150 and "Software licences" 300, then each is listed at exactly its amount and Total Expenses shows "$450.00". No markup or Contingency is added to them. (S-2.2)
- [ ] Given an Expense, when I enter `0`, then it is accepted and shown as "$0.00". When I leave the amount empty and move on, then "Enter an amount (0 is allowed)" appears and no Quote Total is shown. (S-2.3)
- [ ] Given an Expense, when I enter `1000000`, then it is accepted. `1000000.01` shows "Amount can be at most 1,000,000". (S-2.4)
- [ ] Given no Expenses, then the breakdown shows "No expenses" and Total Expenses "$0.00", and the Quote can still be complete. (S-2.5)
- [ ] Given an Expense amount, when I type `1,5`, `-5`, `1.234`, or `abc` / `1e3` / `$60` / `5.`, then the shared messages appear, with "Enter a number, e.g. 150" as its not-a-number message. (S-5.3)
- [ ] Given I leave an Expense name empty or only spaces, then "Enter a name for this Expense" appears once I've left the field, it blocks the Quote Total, and the breakdown shows "Unnamed Expense" in muted text. The Expense name input accepts at most 80 characters. (S-5.7; *Name rules*)
- [ ] Each Expense row with any problem counts as 1 entry needing attention. (*Completeness and the summary area*)
- [ ] Given the worked example (Tasks 2 h + 38 h, rate 60, Contingency 10, Expenses 150 + 300), then the Contingency amount is still $240.00 and the Quote Total is $3,090.00. Adding an Expense of 0 shows it as $0.00 and leaves the Quote Total at $3,090.00. (S-3.3; Reference cases: *Worked example*, *Zero expense*)
- [ ] Given a complete Quote showing $3,090.00, when I clear one Expense amount, then the Quote Total disappears immediately and "Quote incomplete: 1 entry needs attention" is shown. When I enter the amount again, the correct total returns without reloading. (S-5.1; the Copy Quote part is in 06)

### Reminders
- [ ] Task Reminders read Client Meetings, Communication, Research, Revisions, Project Administration and Handover. Expense Reminders read Software Licences, Stock Assets, Hosting & Domains, Subcontractors, Travel and Payment & Platform Fees. (*Reminders*)
- [ ] Given no Task matches "Revisions", when I click the Revisions reminder, then a Task named "Revisions" with empty hours is added at the end, the cursor moves to its hours field, and no error is shown. (S-1.5)
- [ ] Given a Task named " revisions " exists, then the Revisions reminder is greyed out and can't be activated. When I rename that Task to something else or remove it, then the reminder becomes available again. (S-1.6)
- [ ] Given a Task named "Revisions" exists, when I type "Revisions" as another Task's name, then it is accepted. (S-1.7)
- [ ] Given no Expense matches "Travel", when I click the Travel reminder, then an Expense named "Travel" with an empty amount is added and the cursor moves to its amount field. While it exists the Travel reminder is unavailable, but I can still type "Travel" as another Expense's name. (S-2.6)
- [ ] Given I added "Stock Assets" by mistake and left its amount empty, when I click Remove on it, then it disappears and no longer counts as an entry needing attention. (S-2.7)
- [ ] Given I add the Software Licences reminder and leave its amount empty, then no Quote Total is shown. The empty amount is never treated as 0. (S-5.2)
- [ ] Reminder matching trims the name, collapses internal runs of spaces to one and ignores capitalisation (`"  client   meetings "` matches "Client Meetings"). Task Reminders check only Tasks, and Expense Reminders check only Expenses. An unavailable Reminder is labelled "already added" for screen readers. (*Reminders*)

### Tests
- [ ] Automated Vitest tests on the Quote module cover:
  - the Expense amount rows of the number input rules table, including the boundaries 0, 0.01, 1,000,000 and 1,000,000.01;
  - Expense name rules;
  - the worked example, zero expense and no expenses reference cases;
  - Reminder availability with capitalisation and spacing variants, and availability returning after removal or rename;
  - the add-from-Reminder and Expense transitions.

  (*Testing Decisions*)
