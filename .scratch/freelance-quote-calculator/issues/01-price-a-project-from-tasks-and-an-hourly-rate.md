# 01: Price a project from Tasks and an Hourly Rate

**User story:** As Alex, a freelancer, I want to enter my hourly rate and list my Tasks with estimated hours, so that I can see what the work will cost.

**What to build:** The first end-to-end path through the app. Set it up as the specification's *Technology* section describes: Vite, React, TypeScript and Vitest on Node.js 20, started locally with `npm install` and `npm run dev`, with no backend, accounts or API keys. Alex enters an Hourly Rate and adds, edits and removes Tasks (name and Estimated Hours). The breakdown updates as he types and shows each Task, Total Estimated Hours, Labour Cost and a Quote Total (excluding tax) in USD. All product rules live in the pure Quote module described under *Modules*. Hours are calculated in hundredths of an hour and money in whole cents.

Scope boundaries for this slice:
- Contingency is added in 03 and Expenses in 04. Until then the Quote Total equals Labour Cost.
- The full validation messages and summary area come in 02. Here, a Quote with no Tasks, or with any value that isn't a valid number, simply shows no Quote Total.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

**Spec sources:** S-1, S-4; *Technology*, *Modules*, *Calculation*, *Reminders* (Add Task behaviour).

## Acceptance criteria

- [ ] Given a fresh copy of the repository and Node.js 20, when I run `npm install` and `npm run dev`, then the app opens in a current browser as one page titled "Freelance Quote Calculator". `npm test` runs the Vitest suite.
- [ ] Given any Quote, when I click Add Task, then an empty Task row (Name, Hours, Remove) is added at the end of the list, the cursor is in its name field, and no errors are shown. (S-1.2)
- [ ] Given Tasks of 2 and 38 hours, then Total Estimated Hours shows "40 h". When I change 38 to 38.5, it shows "40.5 h" straight away. (S-1.3)
- [ ] Given Tasks of 2 h and 38 h and an Hourly Rate of 60, then without pressing any button the breakdown shows each Task with its hours, "Total Estimated Hours: 40 h" and "Labour Cost: $2,400.00". (S-4.1, labour lines)
- [ ] Given the Quote above, when I change the Hourly Rate to 65, then Labour Cost updates immediately to $2,600.00. (S-4.2, labour line)
- [ ] Given several Tasks, when I click Remove on one, then it disappears immediately with no confirmation and Total Estimated Hours updates. (S-1.9)
- [ ] Given no Tasks, or an Hourly Rate or Task hours that are empty or not a valid number, then no Quote Total is shown. An empty value is never treated as 0, and no partial value is shown. (D-7, D-8)
- [ ] Labour Cost = Total Estimated Hours × Hourly Rate, rounded half-up to the cent: 0.5 h at 0.01 gives $0.01. 0.01 h at 0.01 gives $0.00, shown as a valid result. (Reference cases: *Exact half cent*, *Very small*)
- [ ] The Task name input accepts at most 80 characters. (S-1.8)
- [ ] Automated Vitest tests drive the Quote module through its public interface and cover the calculations above and the add / update / remove Task transitions. They don't inspect internal helpers. (*Testing Decisions*)
