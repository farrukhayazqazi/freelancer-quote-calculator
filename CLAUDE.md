# Freelance Quote Calculator: KnowledgeCity take-home

## Sources of truth

- `assignment.md`: the brief. It sets the deliverables, constraints and how the work is graded.
- `docs/specification.md`: the approved product spec, covering rules, messages, calculations and acceptance criteria. Read it before building or changing behaviour.
- `CONTEXT.md`: the glossary. Use its terms exactly (Quote, Task, Expense, Contingency, Quote Total…).
- `docs/discovery/discovery-log.md`: confirmed decisions (D-n) and the reasons behind them.
- `.scratch/freelance-quote-calculator/issues/`: implementation tickets 01–08. Each ticket starts once all of its "Blocked by" tickets are done.

Changes to product decisions come from the product owner. When the code and the spec disagree, raise it with them before choosing one.

## UI and design rules

Apply these rules to every screen change. The spec and the ticket acceptance criteria take precedence over them. If a design rule conflicts with either, follow the spec and raise the conflict with the product owner.

### Direction

A calm white workspace: the inputs on the left, one Quote sheet on the right. White surfaces, charcoal type and neutral hairlines, with the lime accent, heavily diluted, as a faint ambient light at the top of the page. One lime accent, used only as a fill behind charcoal text: Copy Quote, the highlighter stroke under a complete Quote Total, and text selection. The Quote Total stands out through size, a heavy charcoal rule above it and the highlighter, never a coloured panel. Numbers are the main content. Leave out glows, illustrations and decorative icons. Use Lucide React icons where they make an action quicker to recognise (see **Icons** under *Components*). The theme is light only.

### Tokens

The values live as CSS variables in `src/styles.css` (`:root` plus `@theme inline`), which is their single source of truth. Components use Tailwind token classes (`bg-lime`, `text-muted-foreground`). Hex values, arbitrary `[...]` values and inline styles belong only in `src/styles.css`.

| Token | Value | Use |
|---|---|---|
| `--background`, `--card`, `--popover` | `#FFFFFF` | Page, Quote sheet, dialog, inputs |
| `--wash-strong` / `--wash-soft` | `--lime` at 14% / 7% in white | Ambient light at the top of the viewport (`bg-ambient`, on the body and sticky header) |
| `--muted` | `#F5F5F3` | Hover fills, select highlight |
| `--border` | `#E7E7E4` | Decorative dividers only |
| `--input` | `#8A8D93` | Input and outline-button borders (3.3:1) |
| `--foreground` | `#18191B` | Primary text, amounts, the rule above the Quote Total |
| `--secondary-foreground` | `#46484E` | Labels, breakdown line names |
| `--muted-foreground` | `#63666D` | Helper text, column heads, placeholders, "—", "Unnamed Task" |
| `--primary`, `--ring` | `#18191B` (hover `#33353A`) | Focus, links, the dialog's confirm button |
| `--lime` | `#D7F34A` (hover `#C9EC2C`) | Fill behind charcoal only (14:1). Never text or a border on white (1.25:1) |
| `--destructive` | `#B42318` | Field errors, invalid borders, copy failure |
| `--warning` / `--warning-surface` | `#8A4B06` / `#FFF6DC` | Storage notice (S-7.3) |

- Contrast: text ≥ 4.5:1. Input borders, control boundaries and focus indicators ≥ 3:1. Re-measure any new colour pair before using it.
- Pair every colour signal with text: errors have a message, the incomplete state has words, and "—" has an sr-only "not calculated".
- Radius: `--radius: 0.375rem`. Inputs and buttons use `rounded-md` (6px), the Quote sheet and dialog use `rounded-md` too; nothing is rounder.
- Borders are 1px. Focus rings are 2px.
- Shadows appear in three places only: breakdown card `shadow-xs`, select popover `shadow-md`, dialog `shadow-lg`.
- Motion: colour and border transitions are 150ms ease-out. Overlays enter in 200ms and leave in 150ms. Respect `prefers-reduced-motion`. Numbers update instantly and never animate.

### Typography

- Use Figtree (variable), self-hosted via `@fontsource-variable/figtree`, in weights 400, 500 and 600.
- Apply `tabular-nums` to every amount, hours value and numeric input.

| Role | Size / line height | Weight |
|---|---|---|
| Page title (h1) | 16/24px, 18/28px from `sm`, tracking −0.01em; never wraps | 600 |
| Section heading (h2) | 16/24px | 600 |
| Body, inputs, breakdown lines | 14/20px (inputs 16px below `md`) | 400 |
| Labels | 14/20px | 500 |
| Helper, error, Reminder lead-in | 13/18px | 400 (errors 500) |
| Quote Total label | 13/18px | 500 |
| Quote Total amount (`text-total`) | 40/44px, tracking −0.025em | 600 |

The Quote Total amount is the only large type on the page.

### Spacing and layout

- Spacing uses the Tailwind 4px scale, steps 1, 1.5, 2, 3, 4, 6, 8, 10 and 12:
  - 6px from label to input and from input to helper or error text;
  - 16px between fields and 40px between sections;
  - card padding 24px (16px below `sm`).
- The page is centred with a 1152px max width and a 16px side gutter (24px from `sm`).
- Breakpoints:
  - below `sm` (640px): Task and Expense rows wrap, with Name full width and Hours/Amount plus Remove on the next line;
  - from `sm`: each row sits on one line;
  - from `lg` (1024px): two columns, `1fr` inputs and a `26rem` Quote sheet held with `sticky` 24px below the sticky header.
  - Project Name, Currency and Hourly Rate share one row from `sm` (`1fr`, 9rem, 10rem); below `sm`, Project Name is full width and Currency and Hourly Rate share the next line.
  - Hours and Amount inputs are 7rem at every width; names take the rest. Contingency is 8rem.
  - The app header (title and New Quote) is `sticky top-0` with a white background and a hairline; dialogs sit above it.
  - Below `lg` the breakdown follows the inputs, and nothing scrolls horizontally at any width.
- Controls are 36px tall (shadcn `aria-vega` density) and touch targets are at least 36px.

### Components

The stack is shadcn's React Aria base (`components.json` style `aria-vega`) in `src/components/ui/`, plus `react-aria-components` used directly where shadcn has no wrapper. Every primitive comes from React Aria. Edit the generated `ui/` files only to apply these rules.

- **Buttons:**
  - `lime` for the single primary action (Copy Quote); `default` (charcoal) for the dialog's "Start new Quote";
  - `outline` for Add Task, Add Expense and New Quote;
  - `ghost` for Remove (icon-only, see **Icons**) and Reminders.
  - Every button has a 2px solid `ring` with an offset on focus.
- **Text and number fields:** use the local `TextField` composite, built from React Aria `TextField`, shadcn `Label` and `Input`, React Aria `Text slot="description"` and React Aria `FieldError`.
  - Set `validationBehavior="aria"`.
  - Numeric fields are text fields with `inputMode="decimal"` so the value stays exactly as typed.
  - Field errors are React Aria `FieldError` rather than shadcn's `Field`/`FieldError` (those are unlinked `role="alert"` divs).
  - Use text fields rather than React Aria `NumberField`, which reformats input.
- **Affixes:** the Hourly Rate and Contingency use shadcn `input-group`, with the currency symbol before and "/h" or "%" after. Affixes are `aria-hidden`, and the unit is given in the field's description.
- **Validation display:** the Quote module supplies the message. The screen decides only when to show it, following *When errors are shown*, and passes `isInvalid` plus the message to `FieldError`.
- **Task and Expense rows:**
  - each row is a `role="group"` labelled "Task N" or "Expense N". Every input keeps its own `<label>`. From `sm` the first row's labels are shown as the list's column heads and later rows' labels are `sr-only`; below `sm` every row shows its labels;
  - errors span the row (Name plus Hours/Amount width) rather than the narrow value column; Hours/Amount values are right-aligned at every width;
  - the Remove button's accessible name includes the row ("Remove Task 2: Homepage design").
- **Focus after adding:** move focus with React Aria `autoFocus`, set only on the target input of the row just added. The project stays on React 18, where the shadcn wrappers drop refs, so all focus control goes through `autoFocus` or React Aria.
- **Reminders:** ghost chips after a muted lead-in on the same wrapping line, with a `+` in the chip's text colour. Below `sm`, rows are separated by spacing, not rules. An unavailable chip shows a tick and uses `isDisabled` plus the spec's "already added" accessible label.
- **Breakdown:** the single card. Its groups follow the copy text: Tasks with Total Estimated Hours, then Hourly Rate, Labour Cost and Contingency, then Expenses with Total Expenses; "Tasks" and "Expenses" are small `h3`s. Each line puts the name on the left in secondary text and the value on the right in tabular foreground. Totals rows are 500 weight with a hairline divider above. Use `<ul>` and `<dl>` semantics, and keep the same order and wording as the copy text.
- **Quote sheet header:** the Project Name (h2; "Untitled Project" in muted text when empty, from the Quote module's `projectHeading`) on the left and Copy Quote on the right, on one row; the name wraps rather than pushing the button off. Copy Quote is the `lime` button variant when enabled. While the Quote is incomplete it is `outline` at 50% opacity and `aria-disabled` (not `isDisabled`), so it stays focusable; "Complete the Quote to copy it" is its tooltip and its accessible description. After a successful copy the button itself reads "Quote copied" with a Check icon for about 2 seconds (an sr-only live region announces it). Under it, right-aligned: the blocked-clipboard error.
- **Summary area:** the foot of the Quote sheet, and the page's `aria-live="polite"` region.
  - Complete: a 2px charcoal rule, the "Quote Total (excluding tax)" label and the 40px amount with the `highlight-lime` stroke under its lower half.
  - Incomplete: a hairline rule, the prompt and the attention line in plain text, plus "Show what needs attention" as a link-style button.
- **Dialog:** New Quote uses the shadcn `alert-dialog` with `isDismissable`, so Escape and clicking outside both cancel. Focus starts on Cancel and returns to New Quote. It is the only confirmation in the app.
- **Currency:** the shadcn `select`, with options shown as "USD ($)".
- **Feedback:** copy success is shown in the button; a copy failure is inline text under it. Both are in a polite live region. Toasts (`sonner`) are out because they are not React Aria based.
- **Icons:** Lucide React (`lucide-react`), marked `aria-hidden`.
  - Use them for actions where an icon is clearer than a word: `+` on Add buttons, Remove (trash), Copy Quote (copy), the select chevron. Keep text where a word reads better; don't replace every label.
  - Icon-only buttons have an accessible name that names the action and its target ("Remove Task 2: Homepage design") and that starts with the action's visible word.
  - Never rely on a tooltip alone to explain an action. Tooltips don't appear on touch screens, so an icon-only button also shows its text label on coarse pointers (`pointer-coarse:`).
- **Tooltips:** only the React Aria `tooltip`, and only for supplementary text on a control that already has an accessible name. Use one on icon-only buttons, naming the action.
- **Base UI and Radix are out:** neither is installed, and their primitives stay out of the codebase.

### UX principles

1. The Hourly Rate comes first and always shows its currency and "/h".
2. Adding an entry puts the cursor where the user types next. Tab order runs Name, Hours/Amount, Remove.
3. Hours always end in " h", and money always shows its symbol and two decimals. Values are right-aligned.
4. A complete Quote Total is the most prominent element. An incomplete one is a calm explanation in the same place.
5. Each error sits directly under its field in the spec's words. The input keeps exactly what was typed.
6. A value is either current or "—". Nothing suggests a number is settling.
7. Remove acts immediately. Only New Quote asks for confirmation.

### Accessibility

- Target WCAG 2.2 AA.
- Use semantic HTML: one `h1`, an `h2` per section, `header`, `main`, `section` with `aria-labelledby`, and real `<button>` elements.
- Use React Aria for labelling, keyboard, focus and overlay behaviour rather than hand-written ARIA.
- Field errors are linked through `aria-invalid` and `aria-describedby` (React Aria does this). Errors appear while the user types, so they carry no `role="alert"`.
- Live regions are limited to the summary area and the copy status.
- Every control works by keyboard, with a visible focus indicator at ≥ 3:1. The dialog traps focus and returns it when it closes.
- Check each screen change by keyboard in a browser before marking the work done.

### Engineering

- All rules, parsing, rounding and formatting live in the Quote module. Components render its output and never compute or format values themselves.
- Create a local component only when it is used three or more times or it removes duplicated accessibility wiring.
- Use strict TypeScript with explicit prop types and no `any`, and `cn()` for conditional classes.
- New dependencies need the product owner's approval before they are installed.

## Pre-submission checklist

Present this checklist proactively once implementation and testing are finished, and whenever the user talks about submitting. The assignment is ready only when every item is done:

1. Review `docs/app-roles.md`, `docs/jobs-to-be-done.md` and `docs/user-stories.md` against the finished app.
2. Set each story's status in `docs/user-stories.md`. A story is **Implemented** only when every one of its acceptance criteria has been verified in the running app. Otherwise it stays Not implemented.
3. Check that the README matches the final app. It must cover:
   - what the app is and who it's for;
   - prerequisites (Node.js 20);
   - the exact install, start and test commands;
   - the AI tool and model used;
   - every code change made by hand;
   - assumptions (including the fixed-amount platform fees and browser-only storage).
4. Save the full transcript of every Claude session under `transcripts/` (`session-NN.md`), exported with `/export`. Summaries don't count as transcripts.
5. Walk through `assignment.md` section by section and confirm the package meets each requirement:
   - layout;
   - `README.md` at the root;
   - `docs/`;
   - `transcripts/`;
   - no `node_modules` or `dist`;
   - no secrets in the transcripts.
