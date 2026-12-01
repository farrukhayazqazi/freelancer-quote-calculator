/**
 * The Quote module: every product rule for the Freelance Quote Calculator.
 * Pure (no browser APIs). The Quote is held exactly as typed; evaluateQuote
 * derives everything the screen shows from it.
 */

/** Task, Expense and Project names accept at most this many characters (enforced by the input). */
export const NAME_MAX_LENGTH = 80;

export interface Task {
  id: string;
  name: string;
  hours: string;
}

export interface Expense {
  id: string;
  name: string;
  amount: string;
}

/** The five currencies a Quote can be priced in, in the order the select offers them. */
export const CURRENCIES = [
  { code: "USD", symbol: "$", label: "USD ($)", unitName: "US dollars" },
  { code: "EUR", symbol: "€", label: "EUR (€)", unitName: "euros" },
  { code: "GBP", symbol: "£", label: "GBP (£)", unitName: "British pounds" },
  { code: "AUD", symbol: "A$", label: "AUD (A$)", unitName: "Australian dollars" },
  { code: "CAD", symbol: "CA$", label: "CAD (CA$)", unitName: "Canadian dollars" },
] as const;

export type CurrencyCode = (typeof CURRENCIES)[number]["code"];

export function isCurrencyCode(value: unknown): value is CurrencyCode {
  return CURRENCIES.some((currency) => currency.code === value);
}

export interface Quote {
  /** Optional; shown trimmed as the breakdown heading. */
  projectName: string;
  currency: CurrencyCode;
  hourlyRate: string;
  tasks: Task[];
  expenses: Expense[];
  /** A percentage of Labour Cost, as typed. */
  contingency: string;
}

export interface TaskLine {
  id: string;
  /** The trimmed name, or "Unnamed Task" when the name is empty. */
  name: string;
  /** True when the name is empty, so the screen shows `name` in muted text. */
  isUnnamed: boolean;
  /** Formatted hours, e.g. "2 h", or null when the hours aren't valid. */
  hours: string | null;
  nameError: FieldError | null;
  hoursError: FieldError | null;
}

export interface ExpenseLine {
  id: string;
  /** The trimmed name, or "Unnamed Expense" when the name is empty. */
  name: string;
  /** True when the name is empty, so the screen shows `name` in muted text. */
  isUnnamed: boolean;
  /** Formatted money, e.g. "$150.00", or null when the amount isn't valid. */
  amount: string | null;
  nameError: FieldError | null;
  amountError: FieldError | null;
}

/** A field's problem, in the spec's words. */
export interface FieldError {
  message: string;
  /**
   * True for the "required" message of an empty field. The screen shows a
   * required message only after the field is left or "Show what needs
   * attention" is used; every other message shows as soon as it applies.
   */
  isRequired: boolean;
}

export interface QuoteEvaluation {
  /** The trimmed Project Name, or null when it's empty (never an error). */
  projectName: string | null;
  /** The breakdown heading: the trimmed Project Name, or "Untitled Project" when it's empty. */
  projectHeading: string;
  /** The chosen currency's symbol, e.g. "€", shown beside the Hourly Rate. */
  currencySymbol: string;
  /** The Hourly Rate's helper text, e.g. "In euros per hour". */
  hourlyRateDescription: string;
  /** The Hourly Rate line, e.g. "$60.00/h", or null when the rate isn't valid. */
  hourlyRate: string | null;
  /** null when the Hourly Rate is valid. */
  hourlyRateError: FieldError | null;
  tasks: TaskLine[];
  /** null when not calculable. */
  totalEstimatedHours: string | null;
  /** null when not calculable. */
  labourCost: string | null;
  /** null when the Contingency is valid. */
  contingencyError: FieldError | null;
  contingency: ContingencyLine;
  expenses: ExpenseLine[];
  /** "$0.00" when there are no Expenses; null when any amount isn't valid. */
  totalExpenses: string | null;
  /** The six Task Reminders in the spec's order. */
  taskReminders: Reminder[];
  /** The six Expense Reminders in the spec's order. */
  expenseReminders: Reminder[];
  /** Present only when the Quote is complete. */
  quoteTotal: string | null;
  /** True when every entry is valid and at least one Task exists. */
  isComplete: boolean;
  /** Entries with any problem, whether or not their message is shown yet. */
  attentionCount: number;
  /** What the area at the bottom of the breakdown shows. */
  summary: Summary;
  /** The plain text Copy Quote puts on the clipboard; present only when the Quote is complete. */
  copyText: string | null;
}

export interface Reminder {
  label: string;
  /** False while an entry in the same list has this name, ignoring case and extra spaces. */
  isAvailable: boolean;
}

export interface ContingencyLine {
  /** "Contingency (12.5%)", or "Contingency" when the percentage isn't valid. */
  label: string;
  /** Money, or null when Labour Cost isn't calculable or the Contingency isn't valid. */
  amount: string | null;
}

export type Summary =
  | { state: "complete"; quoteTotal: string }
  | {
      state: "incomplete";
      /** The neutral "Add at least one Task" prompt; null when Tasks exist. */
      addTaskPrompt: string | null;
      /** "Quote incomplete: N entries need attention"; null when nothing needs attention. */
      attentionMessage: string | null;
    };

// ---------------------------------------------------------------------------
// State transitions
// ---------------------------------------------------------------------------

export function createQuote(): Quote {
  return {
    projectName: "",
    currency: "USD",
    hourlyRate: "",
    tasks: [],
    expenses: [],
    contingency: INITIAL_CONTINGENCY,
  };
}

/**
 * The Quote a first visit starts with, so a reviewer has a realistic project to explore at once:
 * a small-business website redesign (93 h at $75, Quote Total $8,057.50). Two entries match
 * Reminders ("Client Meetings", "Stock Assets") so those show as already added. New Quote clears it
 * like any other Quote.
 */
export function createSampleQuote(): Quote {
  return {
    projectName: "Bakery website redesign",
    currency: "USD",
    hourlyRate: "75",
    tasks: [
      { id: "sample-task-1", name: "Discovery workshop and brief", hours: "3" },
      { id: "sample-task-2", name: "Sitemap and content plan", hours: "6" },
      { id: "sample-task-3", name: "Wireframes", hours: "10" },
      { id: "sample-task-4", name: "Visual design (homepage and 4 templates)", hours: "24" },
      { id: "sample-task-5", name: "Responsive front-end build", hours: "32" },
      { id: "sample-task-6", name: "CMS setup and content migration", hours: "8" },
      { id: "sample-task-7", name: "Revision rounds (2)", hours: "6" },
      { id: "sample-task-8", name: "Client Meetings", hours: "4" },
    ],
    expenses: [
      { id: "sample-expense-1", name: "Design software licence (1 month)", amount: "120" },
      { id: "sample-expense-2", name: "Stock Assets", amount: "85" },
      { id: "sample-expense-3", name: "Hosting and domain (first year)", amount: "180" },
    ],
    contingency: INITIAL_CONTINGENCY,
  };
}

export function setProjectName(quote: Quote, projectName: string): Quote {
  return { ...quote, projectName };
}

/** Changes only how amounts are shown; no value changes. */
export function setCurrency(quote: Quote, currency: CurrencyCode): Quote {
  return { ...quote, currency };
}

export function setHourlyRate(quote: Quote, hourlyRate: string): Quote {
  return { ...quote, hourlyRate };
}

export function setContingency(quote: Quote, contingency: string): Quote {
  return { ...quote, contingency };
}

/** Adds an empty Task at the end of the list. The caller supplies a unique id. */
export function addTask(quote: Quote, id: string): Quote {
  return { ...quote, tasks: [...quote.tasks, { id, name: "", hours: "" }] };
}

export function updateTask(
  quote: Quote,
  id: string,
  changes: Partial<Pick<Task, "name" | "hours">>,
): Quote {
  return {
    ...quote,
    tasks: quote.tasks.map((task) => (task.id === id ? { ...task, ...changes } : task)),
  };
}

export function removeTask(quote: Quote, id: string): Quote {
  return { ...quote, tasks: quote.tasks.filter((task) => task.id !== id) };
}

/** Adds an empty Expense at the end of the list. The caller supplies a unique id. */
export function addExpense(quote: Quote, id: string): Quote {
  return { ...quote, expenses: [...quote.expenses, { id, name: "", amount: "" }] };
}

export function updateExpense(
  quote: Quote,
  id: string,
  changes: Partial<Pick<Expense, "name" | "amount">>,
): Quote {
  return {
    ...quote,
    expenses: quote.expenses.map((expense) => (expense.id === id ? { ...expense, ...changes } : expense)),
  };
}

export function removeExpense(quote: Quote, id: string): Quote {
  return { ...quote, expenses: quote.expenses.filter((expense) => expense.id !== id) };
}

/**
 * Adds a Task named after a Task Reminder, with empty hours, at the end of the list.
 * Returns the Quote unchanged while the Reminder is unavailable.
 */
export function addTaskFromReminder(quote: Quote, id: string, reminder: string): Quote {
  if (isTaken(reminder, quote.tasks)) return quote;
  return { ...quote, tasks: [...quote.tasks, { id, name: reminder, hours: "" }] };
}

/**
 * Adds an Expense named after an Expense Reminder, with an empty amount, at the end of the list.
 * Returns the Quote unchanged while the Reminder is unavailable.
 */
export function addExpenseFromReminder(quote: Quote, id: string, reminder: string): Quote {
  if (isTaken(reminder, quote.expenses)) return quote;
  return { ...quote, expenses: [...quote.expenses, { id, name: reminder, amount: "" }] };
}

/**
 * New Quote: empties the Project Name, Tasks and Expenses and resets Contingency, keeping the
 * Hourly Rate (exactly as typed, even if invalid) and the currency.
 */
export function startNewQuote(quote: Quote): Quote {
  return { ...createQuote(), hourlyRate: quote.hourlyRate, currency: quote.currency };
}

// ---------------------------------------------------------------------------
// Evaluation
// ---------------------------------------------------------------------------

export function evaluateQuote(quote: Quote): QuoteEvaluation {
  const currency = CURRENCIES.find((c) => c.code === quote.currency) ?? CURRENCIES[0];
  const formatMoney = (cents: number) => formatMoneyIn(currency.symbol, cents);
  const projectName = quote.projectName.trim();
  const rate = readNumber(quote.hourlyRate, HOURLY_RATE_RULES);
  const contingency = readNumber(quote.contingency, CONTINGENCY_RULES);

  const taskReadings = quote.tasks.map((task) => ({
    task,
    name: task.name.trim(),
    hours: readNumber(task.hours, ESTIMATED_HOURS_RULES),
  }));

  const tasks: TaskLine[] = taskReadings.map(({ task, name, hours }) => ({
    id: task.id,
    name: name === "" ? UNNAMED_TASK : name,
    isUnnamed: name === "",
    hours: hours.value === null ? null : formatHours(hours.value),
    nameError: name === "" ? TASK_NAME_REQUIRED : null,
    hoursError: hours.error,
  }));

  const totalHundredths =
    taskReadings.length > 0 ? sumOrNull(taskReadings.map(({ hours }) => hours.value)) : null;

  const expenseReadings = quote.expenses.map((expense) => ({
    expense,
    name: expense.name.trim(),
    amount: readNumber(expense.amount, EXPENSE_AMOUNT_RULES),
  }));

  const expenses: ExpenseLine[] = expenseReadings.map(({ expense, name, amount }) => ({
    id: expense.id,
    name: name === "" ? UNNAMED_EXPENSE : name,
    isUnnamed: name === "",
    amount: amount.value === null ? null : formatMoney(amount.value),
    nameError: name === "" ? EXPENSE_NAME_REQUIRED : null,
    amountError: amount.error,
  }));

  // No Expenses is a valid $0.00; any invalid amount makes the total not calculable.
  const totalExpensesCents = sumOrNull(expenseReadings.map(({ amount }) => amount.value));

  const labourCents =
    totalHundredths !== null && rate.value !== null
      ? multiplyDivideRoundHalfUp(totalHundredths, rate.value, 100)
      : null;

  // Labour Cost (already rounded) × hundredths of a percent / 10,000, rounded half-up to the cent.
  const contingencyCents =
    labourCents !== null && contingency.value !== null
      ? multiplyDivideRoundHalfUp(labourCents, contingency.value, 100_00)
      : null;

  const attentionCount =
    (rate.error === null ? 0 : 1) +
    (contingency.error === null ? 0 : 1) +
    tasks.filter((task) => task.nameError !== null || task.hoursError !== null).length +
    expenses.filter((expense) => expense.nameError !== null || expense.amountError !== null).length;

  const isComplete = tasks.length > 0 && attentionCount === 0;

  const quoteTotal =
    isComplete && labourCents !== null && contingencyCents !== null && totalExpensesCents !== null
      ? formatMoney(labourCents + contingencyCents + totalExpensesCents)
      : null;

  const summary: Summary =
    quoteTotal !== null
      ? { state: "complete", quoteTotal }
      : {
          state: "incomplete",
          addTaskPrompt: tasks.length === 0 ? ADD_TASK_PROMPT : null,
          attentionMessage: attentionCount === 0 ? null : formatAttentionMessage(attentionCount),
        };

  const contingencyLabel =
    contingency.value === null ? "Contingency" : `Contingency (${formatHundredths(contingency.value)}%)`;

  // Every value below is non-null whenever the Quote Total is (the Quote is complete).
  const copyText =
    quoteTotal === null
      ? null
      : [
          projectName === "" ? "Quote" : `Quote: ${projectName}`,
          "",
          "Tasks",
          ...tasks.map((task) => `  ${task.name}: ${task.hours}`),
          `Total Estimated Hours: ${formatHours(totalHundredths!)}`,
          "",
          `Hourly Rate: ${formatMoney(rate.value!)}/h`,
          `Labour Cost: ${formatMoney(labourCents!)}`,
          `${contingencyLabel}: ${formatMoney(contingencyCents!)}`,
          "",
          "Expenses",
          ...(expenses.length === 0 ? ["  None"] : expenses.map((expense) => `  ${expense.name}: ${expense.amount}`)),
          `Total Expenses: ${formatMoney(totalExpensesCents!)}`,
          "",
          `Quote Total: ${quoteTotal} (${currency.code}, excluding tax)`,
        ].join("\n");

  return {
    projectName: projectName === "" ? null : projectName,
    projectHeading: projectName === "" ? "Untitled Project" : projectName,
    currencySymbol: currency.symbol,
    hourlyRateDescription: `In ${currency.unitName} per hour`,
    hourlyRate: rate.value === null ? null : `${formatMoney(rate.value)}/h`,
    hourlyRateError: rate.error,
    tasks,
    totalEstimatedHours: totalHundredths === null ? null : formatHours(totalHundredths),
    labourCost: labourCents === null ? null : formatMoney(labourCents),
    contingencyError: contingency.error,
    contingency: {
      label: contingencyLabel,
      amount: contingencyCents === null ? null : formatMoney(contingencyCents),
    },
    expenses,
    totalExpenses: totalExpensesCents === null ? null : formatMoney(totalExpensesCents),
    taskReminders: TASK_REMINDERS.map((label) => ({ label, isAvailable: !isTaken(label, quote.tasks) })),
    expenseReminders: EXPENSE_REMINDERS.map((label) => ({ label, isAvailable: !isTaken(label, quote.expenses) })),
    quoteTotal,
    isComplete,
    attentionCount,
    summary,
    copyText,
  };
}

// ---------------------------------------------------------------------------
// Internals: Reminders
// ---------------------------------------------------------------------------

const TASK_REMINDERS = [
  "Client Meetings",
  "Communication",
  "Research",
  "Revisions",
  "Project Administration",
  "Handover",
] as const;

const EXPENSE_REMINDERS = [
  "Software Licences",
  "Stock Assets",
  "Hosting & Domains",
  "Subcontractors",
  "Travel",
  "Payment & Platform Fees",
] as const;

/** Trimmed, internal runs of whitespace collapsed to one space, and lower-cased. */
function normaliseName(name: string): string {
  return name.trim().replace(/\s+/g, " ").toLowerCase();
}

/** True when an entry in the list has a name matching the Reminder. */
function isTaken(reminder: string, entries: ReadonlyArray<{ name: string }>): boolean {
  const target = normaliseName(reminder);
  return entries.some((entry) => normaliseName(entry.name) === target);
}

// ---------------------------------------------------------------------------
// Internals: number input rules
// ---------------------------------------------------------------------------

/** One row of the spec's per-field table under *Number input rules*. */
interface NumberFieldRules {
  requiredMessage: string;
  notANumberMessage: string;
  /** null when zero is allowed. */
  zeroMessage: string | null;
  /** Inclusive upper limit, in hundredths. */
  maxHundredths: number;
  limitMessage: string;
}

const HOURLY_RATE_RULES: NumberFieldRules = {
  requiredMessage: "Enter your hourly rate",
  notANumberMessage: "Enter a number, e.g. 60",
  zeroMessage: "Hourly rate must be greater than 0",
  maxHundredths: 10_000_00,
  limitMessage: "Hourly rate can be at most 10,000",
};

const ESTIMATED_HOURS_RULES: NumberFieldRules = {
  requiredMessage: "Enter the estimated hours",
  notANumberMessage: "Enter a number, e.g. 1.5",
  zeroMessage: "Hours must be greater than 0",
  maxHundredths: 10_000_00,
  limitMessage: "Hours can be at most 10,000",
};

const EXPENSE_AMOUNT_RULES: NumberFieldRules = {
  requiredMessage: "Enter an amount (0 is allowed)",
  notANumberMessage: "Enter a number, e.g. 150",
  zeroMessage: null,
  maxHundredths: 1_000_000_00,
  limitMessage: "Amount can be at most 1,000,000",
};

const CONTINGENCY_RULES: NumberFieldRules = {
  requiredMessage: "Enter a percentage (0 is allowed)",
  notANumberMessage: "Enter a number, e.g. 10",
  zeroMessage: null,
  maxHundredths: 100_00,
  limitMessage: "Contingency can be at most 100%",
};

const INITIAL_CONTINGENCY = "10";
const UNNAMED_TASK = "Unnamed Task";
const UNNAMED_EXPENSE = "Unnamed Expense";
const ADD_TASK_PROMPT = "Add at least one Task to see your Quote Total";

function formatAttentionMessage(count: number): string {
  return count === 1
    ? "Quote incomplete: 1 entry needs attention"
    : `Quote incomplete: ${count} entries need attention`;
}
const TASK_NAME_REQUIRED: FieldError = { message: "Enter a name for this Task", isRequired: true };
const EXPENSE_NAME_REQUIRED: FieldError = { message: "Enter a name for this Expense", isRequired: true };

type NumberReading = { value: number; error: null } | { value: null; error: FieldError };

const TOO_MANY_DECIMALS_PATTERN = /^\d*\.\d{3,}$/;

/**
 * Applies the number input rules in the spec's order; the first check that
 * applies sets the message. A valid value is returned in hundredths.
 */
function readNumber(raw: string, rules: NumberFieldRules): NumberReading {
  const value = raw.trim();
  const fail = (message: string, isRequired = false): NumberReading => ({
    value: null,
    error: { message, isRequired },
  });

  if (value === "") return fail(rules.requiredMessage, true);
  if (value.includes(",")) return fail("Use a dot for decimals, e.g. 1.5");
  if (value.startsWith("-")) return fail("Negative numbers aren't allowed");
  if (TOO_MANY_DECIMALS_PATTERN.test(value)) return fail("Use at most 2 decimal places");
  const hundredths = parseHundredths(value);
  if (hundredths === null) return fail(rules.notANumberMessage);
  if (hundredths === 0 && rules.zeroMessage !== null) return fail(rules.zeroMessage);
  if (hundredths > rules.maxHundredths) return fail(rules.limitMessage);
  return { value: hundredths, error: null };
}

// ---------------------------------------------------------------------------
// Internals: number parsing, exact arithmetic and formatting
// ---------------------------------------------------------------------------

/** Digits with an optional dot and 1–2 decimal digits; a leading dot is allowed, a trailing dot is not. */
const NUMBER_PATTERN = /^(\d*)(?:\.(\d{1,2}))?$/;

/**
 * Parses an already-trimmed value into hundredths (cents for money, hundredths of an hour
 * for hours). Returns null when the value is empty or not a valid number.
 */
function parseHundredths(value: string): number | null {
  const match = NUMBER_PATTERN.exec(value);
  if (!match) return null;
  const [, whole, fraction] = match;
  if (whole === "" && fraction === undefined) return null; // empty
  return Number(whole || "0") * 100 + Number((fraction ?? "").padEnd(2, "0"));
}

/** The sum of every value, or null when any value is missing (never a partial sum). */
function sumOrNull(values: ReadonlyArray<number | null>): number | null {
  let sum = 0;
  for (const value of values) {
    if (value === null) return null;
    sum += value;
  }
  return sum;
}

/**
 * a × b / divisor rounded half-up, for non-negative integers. The product is taken in BigInt
 * because on long lists it passes 2^53, beyond which floating-point loses whole units; the
 * result (whole cents) stays well within the safe integer range.
 */
function multiplyDivideRoundHalfUp(a: number, b: number, divisor: number): number {
  const d = BigInt(divisor);
  return Number((BigInt(a) * BigInt(b) * 2n + d) / (d * 2n));
}

/** The same number format for every currency: "€1,234.56", "CA$3,090.00". */
function formatMoneyIn(symbol: string, cents: number): string {
  const whole = Math.floor(cents / 100).toLocaleString("en-US");
  const fraction = String(cents % 100).padStart(2, "0");
  return `${symbol}${whole}.${fraction}`;
}

function formatHours(hundredths: number): string {
  return `${formatHundredths(hundredths)} h`;
}

/** Up to two decimals with trailing zeros removed: 1250 → "12.5", 1000 → "10". */
function formatHundredths(hundredths: number): string {
  const whole = Math.floor(hundredths / 100);
  const fraction = String(hundredths % 100).padStart(2, "0").replace(/0+$/, "");
  return `${whole}${fraction ? `.${fraction}` : ""}`;
}
