# Freelance Quote Calculator: KnowledgeCity take-home

## Sources of truth

- `assignment.md`: the brief. It sets the deliverables, constraints and how the work is graded.
- `docs/specification.md`: the approved product spec, covering rules, messages, calculations and acceptance criteria. Read it before building or changing behaviour.
- `CONTEXT.md`: the glossary. Use its terms exactly (Quote, Task, Expense, Contingency, Quote Total…).
- `docs/discovery/discovery-log.md`: confirmed decisions (D-n) and the reasons behind them.
- `.scratch/freelance-quote-calculator/issues/`: implementation tickets 01–08. Each ticket starts once all of its "Blocked by" tickets are done.

Changes to product decisions come from the product owner. When the code and the spec disagree, raise it with them before choosing one.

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
