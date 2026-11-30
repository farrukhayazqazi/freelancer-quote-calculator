# Freelance Quote Calculator

Helps an independent freelancer turn an estimate of project work and expenses into a project quote they understand and can justify.

## Language

**Freelancer**:
An independent professional who works directly with clients and prices their own projects. The only person who uses the app.
_Avoid_: User, contractor, consultant, Alex (Alex is the example persona, not a term)

**Client**:
The person or business the Freelancer is quoting for. Receives the quote but does not use the app.
_Avoid_: Customer, buyer

**Hourly Rate**:
The amount the Freelancer charges per hour of work. The Freelancer supplies it as a known figure. The app does not derive, recommend or judge it.
_Avoid_: Price, fee, charge rate

**Project Name**:
An optional label the Freelancer gives a Quote to identify the project it's for.
_Avoid_: Title, job name, client name

**Task**:
A named piece of work within a project that the Freelancer expects to do, such as "Discovery call" or "Homepage design".
_Avoid_: Item, line, deliverable, milestone

**Estimated Hours**:
The Freelancer's estimate of the time one Task will take.
_Avoid_: Duration, effort, time

**Total Estimated Hours**:
The sum of Estimated Hours across all Tasks in a Quote.
_Avoid_: Total time, project hours

**Labour Cost**:
Total Estimated Hours multiplied by the Hourly Rate.
_Avoid_: Fee, base price, subtotal

**Contingency**:
An explicit allowance for uncertainty in the time estimate, expressed as a percentage of Labour Cost. It covers work the Freelancer cannot foresee. Work they *can* foresee, such as agreed revision rounds, is a Task.
_Avoid_: Buffer, padding, margin, risk premium

**Expense**:
A named cost the Freelancer will incur for the project, such as a software licence or travel, charged to the Client at exactly what it costs.
_Avoid_: Cost, disbursement, extra, add-on

**Total Expenses**:
The sum of all Expense amounts in a Quote.

**Reminder**:
A commonly overlooked Task or Expense the Freelancer can choose to add to a Quote, so that it isn't forgotten. It is a prompt, not a category or a requirement.
_Avoid_: Suggestion, template, preset, category

**Quote**:
What the Freelancer proposes to charge the Client for a project, together with the breakdown of how that amount was reached.
_Avoid_: Estimate (reserved for time), price, bid, proposal

**Quote Total**:
Labour Cost plus the Contingency amount plus Total Expenses, in a single currency and excluding tax. It exists only when the Quote is complete.
_Avoid_: Price, grand total, final amount

**Incomplete Quote**:
A Quote with at least one missing or invalid entry, or with no Tasks. It has no Quote Total.
_Avoid_: Draft, invalid quote, error state
