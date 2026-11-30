# 08: Start the next Quote safely (New Quote)

**User story:** As Alex, a freelancer, I want a safe way to start the next Quote, so that I don't mix up projects or have to retype my rate and currency.

**What to build:** A New Quote button in the page header, always available. It opens a confirmation dialog inside the page (not a browser pop-up). Confirming clears the project-specific entries, keeps the Hourly Rate and currency, and saves the new Quote immediately. Cancelling changes nothing.

**Blocked by:** 07 (Keep my work across refreshes)

**Status:** ready-for-agent

**Spec sources:** S-7; *New Quote*, *Screen layout*.

## Acceptance criteria

- [ ] Given any Quote, when I click New Quote, then a dialog inside the page asks "Start a new Quote?" with the text "This clears the Project Name, Tasks and Expenses and resets Contingency to 10%. Your Hourly Rate and currency are kept." and the buttons **Start new Quote** and **Cancel**. (S-7.4; *New Quote*)
- [ ] Given the confirmation is open, when I click Cancel, press Escape or click outside it, then nothing in the Quote changes. (S-7.5)
- [ ] Given a Quote with Hourly Rate 60 in EUR, when I confirm New Quote, then the Project Name is empty, there are no Tasks or Expenses, Contingency is 10, the Hourly Rate is still 60 and the currency is still EUR. After a refresh the new Quote is still shown. (S-7.6)
- [ ] Given an invalid Hourly Rate, when I confirm New Quote, then the Hourly Rate is kept exactly as typed. Visited-field state resets. (*New Quote*)
- [ ] Automated Vitest tests on the Quote module cover the New Quote transition, which keeps the rate and currency and clears or resets everything else. The dialog is checked by hand in a browser. (*Testing Decisions*)
