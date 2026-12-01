# Freelance Quote Calculator

A single-screen web calculator that helps an independent freelancer turn an Hourly Rate, a list of Tasks and Expenses, and a visible Contingency into a Quote they can explain line by line, then copy as clean text for the Client.

## Who it is for, and why this calculator

The user is a **Freelancer**: an independent professional who prices their own projects using an hourly rate they already charge (persona: Alex, in the product documents).

Freelancers rarely underprice because their rate is wrong. They underprice because the **estimate** is wrong:

- they forget work that always happens (meetings, emails, revisions, admin, handover);
- they overlook costs they pay themselves (software licences, stock assets, hosting, subcontractors, travel, platform fees);
- they have no deliberate allowance for the unexpected;
- a typo or blank cell in a spreadsheet quietly produces a wrong number;
- they retype the figure into an email.

I chose this calculator because each of those problems has a clear, testable rule a calculator can enforce. The app never shows a Quote Total while anything is missing or invalid, and says calmly what needs attention.

## Features

- **Hourly Rate and currency.** USD, EUR, GBP, AUD or CAD. Display only; there is no conversion.
- **Tasks.** Each Task has a name and Estimated Hours. Reminders add commonly forgotten Tasks in one click: Client Meetings, Communication, Research, Revisions, Project Administration and Handover.
- **Expenses.** Each Expense has a name and an amount, passed through at cost. Reminders cover Software Licences, Stock Assets, Hosting & Domains, Subcontractors, Travel, and Payment & Platform Fees.
- **Contingency.** A percentage of Labour Cost, pre-filled at 10% and shown as its own line.
- **Live breakdown.** Headed by the Project Name, or "Untitled Project" when there isn't one. It shows each Task, Total Estimated Hours, Hourly Rate, Labour Cost, Contingency, each Expense and Total Expenses. A value that can't be calculated shows "—", never a partial sum.
- **Quote Total (excluding tax).** Shown only when the Quote is complete. Until then the app explains what needs attention, and "Show what needs attention" reveals every field message.
- **Validation.** Every field error appears under its field, in plain words: a comma decimal, a negative number, too many decimals, a non-number, zero where it isn't allowed, or a value over the limit. What you typed is never changed or cleared.
- **Copy Quote.** Copies the complete breakdown as plain text, ready to paste into an email. The button confirms with "Quote copied". It is disabled while the Quote is incomplete, with the reason in a tooltip on hover or keyboard focus. A blocked clipboard gets a clear message.
- **Ready to try.** A first visit opens with a realistic example project already filled in: a bakery website redesign with 8 Tasks (93 h at $75), 3 Expenses and 10% Contingency, totalling $8,057.50. New Quote clears it.
- **Saved automatically.** The Quote is kept in the browser's local storage and restored exactly after a refresh. If storage is blocked, the app keeps working and shows a notice.
- **New Quote.** Asks for confirmation, then clears the Project Name, Tasks and Expenses, resets Contingency to 10%, and keeps the Hourly Rate and currency.
- **Accessibility.** Keyboard operable throughout, built on React Aria components, with polite screen-reader announcements for the summary. Aimed at WCAG 2.2 AA.

## Prerequisites

- **Node.js 20** or later (`.nvmrc` pins 20) and npm.
- A current Chrome, Edge, Firefox or Safari.

No accounts, API keys, paid services or cloud services are needed.

## Install and run

```bash
npm install
npm run dev
```

`npm run dev` starts Vite and opens the app at <http://localhost:5173>. Copy Quote uses the browser clipboard API, which works on `localhost`.

To build and serve a production version instead:

```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages (optional)

`.github/workflows/deploy.yml` runs on every push to `main`, and by hand from the **Actions** tab. It installs dependencies with `npm ci`, runs the tests, type-checks, builds, and publishes `dist/` to GitHub Pages.

1. Push the repository to GitHub.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The site appears at `https://<owner>.github.io/<repository>/`.

`vite.config.ts` reads the repository name from GitHub Actions and builds with the base path `/<repository>/`. For a repository named `<owner>.github.io`, it builds with `/`. Nothing needs editing, and local `npm run dev` and `npm run build` keep the base `/`.

To check a Pages build locally (example repository name):

```bash
npm run build -- --base=/freelance-quote-calculator/
npx vite preview --base=/freelance-quote-calculator/
```

## Tests and checks

```bash
npm test            # 243 Vitest tests: the Quote and Persistence modules
npm run typecheck   # TypeScript, strict
npm run build       # typecheck plus production build
```

The tests cover the calculation and validation rules, rounding, formatting, the copy text, Reminders, and saving and restoring (including damaged and blocked storage). The screen itself was checked by hand in Chrome, at desktop, 814px and 375px widths, and by keyboard.

## Technology

- Vite 5, React 18 and TypeScript 5 (strict), tested with Vitest.
- Tailwind CSS 4, with shadcn/ui components on React Aria (`aria-vega` style), React Aria Components and Lucide icons.
- The Figtree font, self-hosted through `@fontsource-variable`.
- There is no backend.

### Where things are

| Path | What it holds |
|---|---|
| `src/quote/quote.ts` | All product rules: parsing, validation messages, integer-cent arithmetic, rounding, formatting, Reminders and the copy text |
| `src/quote/persistence.ts` | Saving and restoring the Quote in local storage |
| `src/App.tsx`, `src/components/` | The screen. It renders the Quote module's output and computes nothing itself |
| `docs/` | Product documents (see below) and the specification |
| `CONTEXT.md` | Glossary of the product's terms |
| `CLAUDE.md` | Instructions and UI rules given to the AI tool |
| `.scratch/…/issues/` | The eight implementation tickets |
| `.github/workflows/deploy.yml` | CI/CD: tests, type-check, build and GitHub Pages deploy |
| `transcripts/` | Full exports of every AI session |

## Product documents

- [`docs/app-roles.md`](docs/app-roles.md): who uses the app (one role, the Freelancer).
- [`docs/jobs-to-be-done.md`](docs/jobs-to-be-done.md): seven jobs, J-1 to J-7.
- [`docs/user-stories.md`](docs/user-stories.md): seven stories, S-1 to S-7, with acceptance criteria and statuses. All are **Implemented**.

Background material:

- [`docs/discovery/discovery-log.md`](docs/discovery/discovery-log.md): decisions D-1 to D-30 and the reasons behind them.
- [`docs/specification.md`](docs/specification.md): the approved specification.

## How AI was used

**Tool and model:** Claude Code (v2.1.33x) with **Claude Opus 5.5** (`claude-opus-5-5`) in every session.

**What the AI generated:**

- application source code and tests;
- the implementation tickets;
- the drafts of the discovery log, the specification, the glossary and the three product documents;
- this README.

I used these installed Claude Code skills:

- `grill-with-docs` for discovery;
- Matt Pocock's skills for the specification, tickets, TDD implementation and code review;
- `do-work` for the final passes;
- the Impeccable design skill for the visual redesign.

**What I did:**

- I framed the problem and the persona, and made every product decision. The confirmed decisions are recorded in the discovery log, and the specification records the change I made to D-30: New Quote keeps the Hourly Rate and currency.
- I approved the specification and the tickets.
- I directed each ticket and reviewed what was built.
- I rejected UI iterations that looked generic and directed the redesigns and the final visual refinement.
- I asked for verification passes in the running app.

The transcripts show these prompts, reviews and corrections in full.

**Code changed by hand:** none. Every change to the source code was made by Claude Code at my direction.

### Sessions

Each file is the full, unedited `/export` of one Claude Code session.

| File | Session | Work |
|---|---|---|
| `transcripts/session-01.md` | 30 Nov 2026 | Product discovery (`/grill-with-docs`) |
| `transcripts/session-02.md` | 30 Nov 2026 | Specification |
| `transcripts/session-03.md` | 30 Nov 2026 | Implementation tickets |
| `transcripts/session-04.md` | 30 Nov 2026 | Ticket 01: price a project from Tasks and an Hourly Rate |
| `transcripts/session-05.md` | 1 Dec 2026 | Visual identity and UI rules in `CLAUDE.md` |
| `transcripts/session-06.md` | 1 Dec 2026 | Ticket 02: trust the Quote Total |
| `transcripts/session-07.md` | 1 Dec 2026 | Tickets 03 to 08, and the final verification of every story (Part A) |
| `transcripts/session-08.md` | 1 Dec 2026 | UI redesign, final visual refinements, README and submission preparation |

## Assumptions and decisions

- **One role.** The Client receives the Quote but never uses the app, so the Client is not a role.
- **The Hourly Rate is supplied, not advised.** The app checks that it is a valid number. It does not judge or recommend it.
- **Expenses are fixed amounts, passed through at cost.** Payment and platform fees are entered as fixed amounts; percentage-based fees and markup are out of scope.
- **Storage is browser-only.** Only the current Quote is kept, in this browser's local storage: no accounts, sync or history. Clearing site data removes it.
- **Money is exact.**
  - Money is calculated in whole cents, hours in hundredths and Contingency in hundredths of a percent.
  - Labour Cost and the Contingency amount are rounded half-up to the cent.
  - Each total is the sum of the lines shown, so the breakdown always adds up.
- **The total excludes tax.** There are no discounts and no rounding to a "clean" figure.
- **One currency per Quote.** The currency changes only the symbol, with no conversion.
- **Number entry is strict but calm.**
  - Only a dot is accepted as the decimal separator, with at most 2 decimals.
  - There are upper limits: Hourly Rate 10,000, hours 10,000, Expense amount 1,000,000, Contingency 100%.
  - Errors show while typing, but a "required" message waits until you leave the field.
  - An empty value is never treated as 0.
- **Names.** Task and Expense names are required, at most 80 characters. A name of only spaces counts as empty.
- **Reminders** can't add a second entry with the same name, ignoring case and spaces. Typing a duplicate name yourself is allowed.
- **Light theme only, English only.** There is no dark mode, localisation or printing.

The complete list, with the reason behind each decision, is in `docs/discovery/discovery-log.md` and `docs/specification.md`.
