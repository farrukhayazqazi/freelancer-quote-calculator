# 05: Currency, Project Name and the full breakdown layout

**User story:** As Alex, a freelancer, I want to enter my hourly rate and currency and see a live, line-by-line breakdown of the Quote, so that I can explain exactly how the total was reached.

**What to build:**
- **Project section.** Optional Project Name, a Currency select, and the Hourly Rate with the currency symbol beside it and "/h" after it.
- **Breakdown.** The complete line-by-line breakdown in the spec's order, including the "Hourly Rate" line, with every amount formatted for the chosen currency.
- **Layout and accessibility.** The single-page layout and the accessibility basics from *Screen layout*.

This ticket completes S-4, whose acceptance criteria check the full breakdown, so Contingency (03) and Expenses (04) must already exist.

**Blocked by:** 03 (Allow for the unexpected), 04 (Recover project costs, with Reminders)

**Status:** ready-for-agent

**Spec sources:** S-4; *Screen layout*, *Formatting*, *Breakdown lines*, *Calculation*.

## Acceptance criteria

- [ ] Given Tasks of 2 h and 38 h, an Hourly Rate of 60, Contingency 10 and Expenses of 150 and 300, then, without pressing any button, the breakdown shows:
  - each Task with its hours
  - "Total Estimated Hours: 40 h"
  - "Hourly Rate: $60.00/h"
  - "Labour Cost: $2,400.00"
  - "Contingency (10%): $240.00"
  - each Expense
  - "Total Expenses: $450.00"
  - "Quote Total (excluding tax): $3,090.00"

  (S-4.1)
- [ ] Given the Quote above, when I change the Hourly Rate to 65, then Labour Cost, Contingency and Quote Total update immediately to $2,600.00, $260.00 and $3,310.00. (S-4.2)
- [ ] Given a new Quote, then the currency is USD. When I choose EUR, GBP, AUD or CAD, then every amount is shown with €, £, A$ or CA$ respectively and no number changes (the worked example shows "€3,090.00"). (S-4.4)
- [ ] Given 1.25 h at 33.33 and Contingency 12.5, then the breakdown shows Labour Cost $41.66, Contingency $5.21 and Quote Total $46.87, and the lines shown add up exactly to the total shown. (S-4.5)
- [ ] Given one Task of 10,000 h at 10,000, Contingency 100 and one Expense of 1,000,000, then the Quote Total is exactly $201,000,000.00. Given one Task of 0.01 h at 0.01, then Labour Cost and Quote Total show $0.00 as a valid result. (S-4.6)
- [ ] Given I enter the Project Name "Website redesign", then it appears as the breakdown heading. Given I leave it empty, then the heading reads "Untitled Project" and no error appears. The field accepts at most 80 characters and has the placeholder "e.g. Website redesign". (S-4.8)
- [ ] Money uses the same number format for every currency: comma thousands separators, a dot for decimals and always two decimals (e.g. `€1,234.56`, `CA$3,090.00`). Hours show up to two decimals with trailing zeros removed, followed by " h" (`40 h`, `1.5 h`, `0.25 h`). Task and Expense names in the breakdown are shown with leading and trailing spaces removed. (*Formatting*, *Name rules*)
- [ ] Input sections appear in this order: Project, Tasks, Expenses, Contingency. On wide screens the inputs are on the left and the breakdown is on the right, kept in view while scrolling. On narrow screens the inputs come first and the breakdown is below, with no horizontal scrolling at phone widths. (*Screen layout*)
- [ ] Every input has a visible label. The Quote Total / summary area is announced politely to screen readers when it changes. Everything is usable by keyboard. (*Screen layout*)
- [ ] Automated Vitest tests on the Quote module cover:
  - formatting for all five currencies, for hours and for percentages;
  - the maximum values reference case;
  - that the lines always sum to the Quote Total.

  (*Testing Decisions*)
