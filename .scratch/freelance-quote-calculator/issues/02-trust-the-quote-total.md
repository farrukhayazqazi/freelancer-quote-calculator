# 02: Trust the Quote Total (validation and the "needs attention" summary)

**User story:** As Alex, a freelancer, I want the calculator to refuse to show a total while anything is missing or mistyped, and to tell me what to fix, so that I can quote without fear of a hidden mistake.

**What to build:** Apply the specification's full number input rules to the Hourly Rate and Estimated Hours, and the name rules to Task names. Errors appear at the times set out under *When errors are shown*. Lines that can't be calculated show "—", and the summary area at the bottom of the breakdown shows the correct non-complete state. Contingency (03) and Expense amounts (04) reuse the same rules when they arrive.

**Blocked by:** 01 (Price a project from Tasks and an Hourly Rate)

**Status:** ready-for-agent

**Spec sources:** S-1, S-4, S-5; *Number input rules*, *Name rules*, *When errors are shown*, *Completeness and the summary area*, *Breakdown lines*.

## Acceptance criteria

- [ ] Given a blank Quote, when I look at the Tasks section, then there are no Tasks, and the summary area shows "Add at least one Task to see your Quote Total" as a neutral prompt, not an error. (S-1.1)
- [ ] Given a Task, when I enter hours of `0.5` or `10000`, then they are accepted. `0` shows "Hours must be greater than 0", `10000.01` shows "Hours can be at most 10,000" and `1.234` shows "Use at most 2 decimal places". (S-1.4)
- [ ] Given I leave a Task's name empty and move to another field, then "Enter a name for this Task" appears. (S-1.8)
- [ ] Given I remove the last Task, then the "Add at least one Task" prompt returns. (S-1.9)
- [ ] Given the Hourly Rate field, when I enter `10000`, then it is accepted. `0` shows "Hourly rate must be greater than 0", `10000.01` shows "Hourly rate can be at most 10,000", and leaving it empty shows "Enter your hourly rate" once I move on. (S-4.3)
- [ ] Given an Hourly Rate of 10,000.01, then no Labour Cost and no Quote Total are shown. (Reference case: *Over the limit*)
- [ ] Given a line whose inputs are not all valid (for example an empty Hourly Rate), then that line and every line that depends on it show "—", never a partial value. (S-4.7)
- [ ] Given a Task name is missing, then the Quote Total is blocked, but the number lines still show values, and the Task appears as "Unnamed Task" in muted text. (*Breakdown lines*)
- [ ] Given the Hourly Rate or a Task's hours, when I type `1,5`, then "Use a dot for decimals, e.g. 1.5" appears. `-5` shows "Negative numbers aren't allowed" and `1.234` shows "Use at most 2 decimal places". `abc`, `1e3`, `$60` and `5.` show that field's "Enter a number, e.g. …" message ("Enter a number, e.g. 60" for the rate, "Enter a number, e.g. 1.5" for hours). ` 12 ` and `.5` are accepted as 12 and 0.5. (S-5.3; checks run in the table's order and the first that applies sets the message)
- [ ] Given a newly added entry, then no errors are shown until I leave an empty field or type something invalid. An invalid value shows its message as I type, and fixing it removes the message immediately. What I typed is never cleared or changed, and errors never block typing or move the focus. (S-5.4)
- [ ] Given an empty Hourly Rate and two Tasks that each have a problem, then the summary reads "Quote incomplete: 3 entries need attention". With a single problem it reads "1 entry needs attention". (S-5.5)
- [ ] Given empty fields I haven't visited yet, when I click "Show what needs attention", then every outstanding message is shown. (S-5.6)
- [ ] Given a Task name made only of spaces, then it counts as empty and blocks the Quote Total. (S-5.7)
- [ ] Given no Tasks and an empty Hourly Rate, then the summary shows both "Add at least one Task to see your Quote Total" and "1 entry needs attention". (S-5.8)
- [ ] Given a complete Quote, when I clear a Task's hours, then the Quote Total disappears immediately and the incomplete summary shows. When I enter the hours again, the correct total returns without reloading. (A-12, no stale totals)
- [ ] Field errors appear directly beneath the field, are linked to it for screen readers, and are visually distinct. (*Screen layout*)
- [ ] Automated Vitest tests on the Quote module cover:
  - every row of the number input rules table for Hourly Rate and Estimated Hours, including the order of checks, the accepted and rejected examples, and the boundary values 0, 0.01, the limit and the limit plus 0.01;
  - the name rules;
  - the attention count and the non-complete summary states;
  - "not calculable" lines;
  - no stale total after a valid Quote is made invalid and then fixed.

  (*Testing Decisions*)
