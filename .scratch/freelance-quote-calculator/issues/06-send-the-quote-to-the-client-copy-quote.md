# 06: Send the Quote to the Client (Copy Quote)

**User story:** As Alex, a freelancer, I want to copy the finished Quote as clean, readable text, so that I can paste it straight into a message to the Client without retyping it.

**What to build:** A Copy Quote button that, when the Quote is complete, copies the full breakdown as plain text using the browser's asynchronous clipboard API. The text has line breaks, two-space indentation and a blank line between sections, and contains, in this order:
- the Project Name, when provided
- every Task with its hours
- Total Estimated Hours
- Hourly Rate
- Labour Cost
- Contingency, with its percentage and amount
- every Expense with its amount
- Total Expenses
- the Quote Total, with the currency code and "excluding tax"

The text must match the specification's reference output exactly. While the Quote is incomplete, the button is disabled. The copy text is produced by the Quote module.

**Blocked by:** 03 (Allow for the unexpected), 04 (Recover project costs, with Reminders), 05 (Currency, Project Name and the full breakdown layout)

**Status:** ready-for-agent

**Spec sources:** S-5, S-6; *Copy Quote*, *Completeness and the summary area*, *Formatting*.

## Reference output (from the specification)

The worked example with Project Name "Website redesign":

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

## Acceptance criteria

- [ ] Given the complete worked example with Project Name "Website redesign", when I click Copy Quote, then the clipboard holds exactly the reference text above (headings, line breaks, indentation and blank lines between sections), and the Copy Quote button reads "Quote copied" for about 2 seconds, then returns to "Copy Quote". (S-6.1)
- [ ] The copied text includes:
  - the Project Name when provided
  - every Task with its hours
  - Total Estimated Hours
  - Hourly Rate
  - Labour Cost
  - Contingency with its percentage and amount
  - every Expense with its amount
  - Total Expenses
  - the Quote Total

  The total line always names the currency code and "excluding tax". (*Copy Quote*; A-16)
- [ ] Given no Project Name, then the copied text starts with the line "Quote". (S-6.2)
- [ ] Given no Expenses, then the copied Expenses section reads "Expenses" followed by "  None", and Total Expenses shows $0.00 in the chosen currency. (S-6.3)
- [ ] Given the currency is EUR, then the copied amounts use € and the last line reads "Quote Total: €3,090.00 (EUR, excluding tax)". (S-6.4)
- [ ] Given an incomplete Quote, then Copy Quote is disabled (pressing it does nothing) and "Complete the Quote to copy it" appears in a tooltip when the button is hovered or focused by keyboard. Given a complete Quote showing $3,090.00, when I clear one Expense amount, then Copy Quote becomes disabled. When I enter the amount again, it is enabled. (S-6.5, S-5.1)
- [ ] Given the browser blocks clipboard access, when I click Copy Quote, then "Couldn't copy the Quote. Your browser blocked clipboard access." is shown until the next copy attempt. The app keeps working and the Quote is unchanged. (S-6.6)
- [ ] Given names typed with extra leading or trailing spaces, then they appear trimmed in the copied text, in the same order as on screen. (S-6.7)
- [ ] Automated Vitest tests on the Quote module check the exact copy text for the worked example, without a Project Name, with no Expenses, and in another currency. Copy success and failure are checked by hand in a browser. (*Testing Decisions*)
