# 07: Keep my work across refreshes

**User story:** As Alex, a freelancer, I want my Quote kept when I refresh or come back later, so that I can pick up where I left off without retyping.

**What to build:** A Persistence module that saves the Quote exactly as typed to the browser's local storage, under one versioned key, after every change. The saved Quote covers the Project Name, currency, Hourly Rate, Contingency, and every Task and Expense with its raw name and value strings, in order. The app restores the Quote on load. The module takes its storage as an input, reports whether saving is working, and never throws to the caller. Damaged data and blocked storage are handled without a crash. Only the current Quote is kept, with no history.

**Blocked by:** 03 (Allow for the unexpected), 04 (Recover project costs, with Reminders), 05 (Currency, Project Name and the full breakdown layout). These tickets add every part of the Quote that gets saved.

**Status:** ready-for-agent

**Spec sources:** S-7; *Persistence*, *Modules*, *When errors are shown*, *Initial state*.

## Acceptance criteria

- [ ] Given a Quote with a Task whose hours read `1,5` and an Expense with an empty amount, when I refresh the page or close and reopen the browser, then every field is restored exactly as I left it, including the invalid and empty values. (S-7.1)
- [ ] After a reload, visited-field state starts fresh: non-empty invalid values show their messages straight away, and empty ones wait for a visit or "Show what needs attention". Visited-field state, the New Quote dialog and copy messages are not saved. (*When errors are shown*, *Persistence*)
- [ ] Given the saved data is damaged or unreadable, when I open the app, then it starts with a blank Quote (USD, Contingency 10, no Tasks) and does not crash. Saved data that isn't the expected shape is treated the same way, and a saved currency outside the five allowed falls back to USD. (S-7.2; *Persistence*)
- [ ] Given the browser blocks local storage, when I use the app, then everything still works, and the notice "Your progress can't be saved in this browser. Copy your Quote before closing or refreshing the page." is shown near the top of the page. (S-7.3)
- [ ] Automated Vitest tests on the Persistence module, using a fake storage passed in, cover:
  - a round trip of a complete Quote;
  - a round trip of an incomplete Quote with empty and invalid values kept exactly;
  - unreadable data and wrong-shaped data;
  - an unknown currency;
  - storage that throws on read;
  - storage that throws on write (reports "not saving" and does not throw).

  (*Testing Decisions*)
