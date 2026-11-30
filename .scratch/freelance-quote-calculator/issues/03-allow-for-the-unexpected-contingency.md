# 03: Allow for the unexpected (Contingency)

**User story:** As Alex, a freelancer, I want a visible contingency allowance on my labour, starting at 10%, so that I can cover unforeseen work without padding the price invisibly.

**What to build:** Add a Contingency percentage input, pre-filled at `10`, with the spec's helper text. Show it as its own breakdown line with both the percentage and the amount, calculated from the rounded Labour Cost. The Contingency field uses the shared number input rules and counts towards "entries needing attention". From this ticket on, the Quote Total is Labour Cost plus the Contingency amount (Expenses are added in 04).

**Blocked by:** 02 (Trust the Quote Total)

**Status:** ready-for-agent

**Spec sources:** S-3, S-5; *Number input rules*, *Calculation*, *Formatting*, *Breakdown lines*, *Initial state*.

## Acceptance criteria

- [ ] Given a new Quote, then the Contingency field shows `10` with the helper text "For work you can't foresee. Add planned work, such as revision rounds, as a Task." (S-3.1)
- [ ] Given a Labour Cost of $2,400.00 and Contingency 10, then the breakdown shows "Contingency (10%): $240.00". When I change it to 12.5, it shows "Contingency (12.5%): $300.00". (S-3.2)
- [ ] Contingency applies to Labour Cost only. (S-3.3; verified against the worked example's $450.00 of Expenses once 04 lands)
- [ ] Given Contingency `0`, then the breakdown shows "Contingency (0%): $0.00" and the Quote can be complete. `100` gives an amount equal to Labour Cost, and `100.01` shows "Contingency can be at most 100%". (S-3.4)
- [ ] Given I clear the Contingency field and move on, then "Enter a percentage (0 is allowed)" appears, the Contingency line shows "—", and no Quote Total is shown. (S-3.5)
- [ ] Given a Labour Cost of $41.66 and Contingency 12.5, then the Contingency amount is $5.21 (5.2075 rounded half-up). (S-3.6)
- [ ] Given the Contingency field, when I type `1,5`, `-5`, `1.234`, or `abc` / `1e3` / `5.`, then the shared messages appear, with "Enter a number, e.g. 10" as its not-a-number message. (S-5.3; *Number input rules*)
- [ ] An empty or invalid Contingency counts as 1 entry needing attention. (*Completeness and the summary area*)
- [ ] Given 40 h at 60 and Contingency 0, then the Quote Total is $2,400.00. Given 40 h at 60 and Contingency 10, then the Quote Total is $2,640.00. (Reference cases: *Zero contingency*, *No expenses*)
- [ ] The Contingency percentage shows up to two decimals with trailing zeros removed: `10%`, `12.5%`. (*Formatting*)
- [ ] Automated Vitest tests on the Quote module cover:
  - the Contingency rows of the number input rules table, including the boundaries 0, 0.01, 100 and 100.01;
  - the half-up rounding reference case (1.25 h at 33.33, Contingency 12.5 → Labour $41.66, Contingency $5.21);
  - the zero contingency case.

  (*Testing Decisions*)
