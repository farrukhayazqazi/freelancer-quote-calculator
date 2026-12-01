import { useEffect, useId, useRef, useState, type ReactNode, type RefObject } from "react";
import { cn } from "@/lib/utils";
import { Check, CircleAlert, Copy, FilePlus, Plus, TriangleAlert } from "lucide-react";

import { EntryRow } from "@/components/entry-row";
import { ReminderList } from "@/components/reminder-list";
import { TextField } from "@/components/text-field";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Tooltip, TooltipTrigger } from "@/components/ui/tooltip";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { useVisitedFields } from "@/hooks/use-visited-fields";
import { browserStorage, loadQuote, saveQuote } from "@/quote/persistence";
import {
  addExpense,
  addExpenseFromReminder,
  addTask,
  addTaskFromReminder,
  CURRENCIES,
  evaluateQuote,
  isCurrencyCode,
  NAME_MAX_LENGTH,
  removeExpense,
  removeTask,
  setContingency,
  setCurrency,
  setHourlyRate,
  setProjectName,
  startNewQuote,
  updateExpense,
  updateTask,
  type FieldError,
  type Quote,
  type Summary,
} from "@/quote/quote";

let nextEntryNumber = 0;
function newEntryId(kind: "task" | "expense"): string {
  nextEntryNumber += 1;
  return `${kind}-${Date.now()}-${nextEntryNumber}`;
}

/** Keys identifying each field for the screen's "visited" state. */
const HOURLY_RATE_FIELD = "hourlyRate";
const CONTINGENCY_FIELD = "contingency";
const taskNameField = (id: string) => `task:${id}:name`;
const taskHoursField = (id: string) => `task:${id}:hours`;
const expenseNameField = (id: string) => `expense:${id}:name`;
const expenseAmountField = (id: string) => `expense:${id}:amount`;

/** The entry just added, and which of its fields takes focus when it mounts. */
interface JustAdded {
  id: string;
  /** Add Task / Add Expense focus the name; a Reminder focuses the hours or amount. */
  field: "name" | "value";
}

/** Looked up once; null when the browser blocks local storage entirely. */
const storage = browserStorage();

export function App() {
  // The saved Quote, read once on first render (or a blank Quote).
  const [restored] = useState(() => loadQuote(storage));
  const [quote, setQuote] = useState<Quote>(restored.quote);
  const [lastSaveWorked, setLastSaveWorked] = useState(true);
  const isSaving = restored.isSaving && lastSaveWorked;

  // Save the Quote as typed after every change.
  useEffect(() => {
    setLastSaveWorked(saveQuote(storage, quote));
  }, [quote]);

  const { isVisited, markLeft, markAllVisited, resetVisited } = useVisitedFields();
  /** Bumped by New Quote so presentation state below it (the copy status) starts fresh. */
  const [quoteNumber, setQuoteNumber] = useState(0);
  const [justAdded, setJustAdded] = useState<JustAdded | null>(null);
  const tasksSection = useRef<HTMLElement>(null);
  const expensesSection = useRef<HTMLElement>(null);
  const focusAfterRemove = useFocusAfterRemove();

  const evaluation = evaluateQuote(quote);

  /**
   * *When errors are shown*: a non-empty invalid value shows its message at
   * once; a required message waits until the field has been visited.
   */
  function shownError(field: string, error: FieldError | null): string | null {
    if (error === null) return null;
    return !error.isRequired || isVisited(field) ? error.message : null;
  }

  const focusesOn = (id: string, field: JustAdded["field"]) =>
    justAdded !== null && justAdded.id === id && justAdded.field === field;

  function handleAddTask() {
    const id = newEntryId("task");
    setQuote((q) => addTask(q, id));
    setJustAdded({ id, field: "name" });
  }

  function handleAddTaskFromReminder(reminder: string) {
    const id = newEntryId("task");
    setQuote((q) => addTaskFromReminder(q, id, reminder));
    setJustAdded({ id, field: "value" });
  }

  function handleAddExpense() {
    const id = newEntryId("expense");
    setQuote((q) => addExpense(q, id));
    setJustAdded({ id, field: "name" });
  }

  function handleAddExpenseFromReminder(reminder: string) {
    const id = newEntryId("expense");
    setQuote((q) => addExpenseFromReminder(q, id, reminder));
    setJustAdded({ id, field: "value" });
  }

  function handleStartNewQuote() {
    setQuote(startNewQuote);
    resetVisited();
    setJustAdded(null);
    setQuoteNumber((n) => n + 1);
  }

  function handleShowWhatNeedsAttention() {
    markAllVisited([
      HOURLY_RATE_FIELD,
      ...quote.tasks.flatMap((task) => [taskNameField(task.id), taskHoursField(task.id)]),
      ...quote.expenses.flatMap((expense) => [expenseNameField(expense.id), expenseAmountField(expense.id)]),
      CONTINGENCY_FIELD,
    ]);
  }

  return (
    <div className="min-h-dvh">
      {/* Sticky so New Quote stays in reach on long Quotes; the dialog (z-50) still covers it. */}
      <header className="sticky top-0 z-40 border-b border-border bg-ambient">
        <div className="mx-auto flex h-16 w-full max-w-page items-center justify-between gap-3 px-4 sm:px-6">
          <h1 className="min-w-0 truncate text-base font-semibold tracking-title sm:text-lg">
            Freelance Quote Calculator
          </h1>
          <AlertDialogTrigger>
            <Button variant="outline">
              <FilePlus aria-hidden="true" />
              New Quote
            </Button>
            {/* Escape and clicking outside cancel too; focus starts on Cancel and returns to New Quote. */}
            <AlertDialog isDismissable aria-describedby="new-quote-description">
              <AlertDialogHeader>
                <AlertDialogTitle>Start a new Quote?</AlertDialogTitle>
                <AlertDialogDescription id="new-quote-description">
                  This clears the Project Name, Tasks and Expenses and resets Contingency to 10%. Your Hourly Rate
                  and currency are kept.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel autoFocus>Cancel</AlertDialogCancel>
                <AlertDialogAction onPress={handleStartNewQuote}>Start new Quote</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialog>
          </AlertDialogTrigger>
        </div>
      </header>

      {!isSaving && (
        <div className="mx-auto w-full max-w-page px-4 pt-6 sm:px-6">
          <p className="flex items-start gap-2.5 rounded-md bg-warning-surface px-4 py-3 text-warning">
            <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            Your progress can't be saved in this browser. Copy your Quote before closing or refreshing the page.
          </p>
        </div>
      )}

      <main className="mx-auto grid w-full max-w-page grid-cols-1 items-start gap-10 px-4 py-8 sm:px-6 lg:grid-cols-workspace lg:gap-12 lg:py-10 xl:gap-16">
        <div className="flex min-w-0 flex-col gap-10">
          <section aria-labelledby="project-heading" className="flex flex-col gap-4">
            <SectionHeading id="project-heading">Project</SectionHeading>
            <div className="grid grid-cols-2 items-start gap-x-3 gap-y-4 sm:grid-cols-project">
              <TextField
                label="Project Name"
                value={quote.projectName}
                onChange={(value) => setQuote((q) => setProjectName(q, value))}
                maxLength={NAME_MAX_LENGTH}
                placeholder="e.g. Website redesign"
                errorMessage={null}
                className="col-span-2 sm:col-span-1"
              />
              <Select
                value={quote.currency}
                onChange={(code) => {
                  if (isCurrencyCode(code)) setQuote((q) => setCurrency(q, code));
                }}
                className="flex w-full min-w-0 flex-col gap-1.5"
              >
                <Label>Currency</Label>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CURRENCIES.map((currency) => (
                    <SelectItem key={currency.code} id={currency.code}>
                      {currency.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <TextField
                label="Hourly Rate"
                description={evaluation.hourlyRateDescription}
                value={quote.hourlyRate}
                onChange={(value) => setQuote((q) => setHourlyRate(q, value))}
                onBlur={() => markLeft(HOURLY_RATE_FIELD)}
                inputMode="decimal"
                errorMessage={shownError(HOURLY_RATE_FIELD, evaluation.hourlyRateError)}
              >
                <InputGroup>
                  <InputGroupAddon aria-hidden="true">
                    <InputGroupText>{evaluation.currencySymbol}</InputGroupText>
                  </InputGroupAddon>
                  <InputGroupInput />
                  <InputGroupAddon align="inline-end" aria-hidden="true">
                    <InputGroupText>/h</InputGroupText>
                  </InputGroupAddon>
                </InputGroup>
              </TextField>
            </div>
          </section>

          <section ref={tasksSection} aria-labelledby="tasks-heading" className="flex flex-col gap-4">
            <SectionHeading id="tasks-heading">Tasks</SectionHeading>
            {quote.tasks.length > 0 && (
              <ul className="flex flex-col gap-5 sm:gap-2">
                {quote.tasks.map((task, i) => {
                  const line = evaluation.tasks[i];
                  return (
                    <EntryRow
                      key={task.id}
                      rowLabel={`Task ${i + 1}`}
                      displayName={line.isUnnamed ? null : line.name}
                      isFirst={i === 0}
                      name={{
                        value: task.name,
                        errorMessage: shownError(taskNameField(task.id), line.nameError),
                        onChange: (name) => setQuote((q) => updateTask(q, task.id, { name })),
                        onBlur: () => markLeft(taskNameField(task.id)),
                        autoFocus: focusesOn(task.id, "name"),
                      }}
                      valueLabel="Hours"
                      value={{
                        value: task.hours,
                        errorMessage: shownError(taskHoursField(task.id), line.hoursError),
                        onChange: (hours) => setQuote((q) => updateTask(q, task.id, { hours })),
                        onBlur: () => markLeft(taskHoursField(task.id)),
                        autoFocus: focusesOn(task.id, "value"),
                      }}
                      onRemove={() => {
                        setQuote((q) => removeTask(q, task.id));
                        focusAfterRemove(tasksSection, i);
                      }}
                    />
                  );
                })}
              </ul>
            )}
            <AddEntryButton onPress={handleAddTask}>Add Task</AddEntryButton>
            <ReminderList
              leadIn="Often forgotten:"
              reminders={evaluation.taskReminders}
              onAdd={handleAddTaskFromReminder}
            />
          </section>

          <section ref={expensesSection} aria-labelledby="expenses-heading" className="flex flex-col gap-4">
            <SectionHeading id="expenses-heading">Expenses</SectionHeading>
            {quote.expenses.length > 0 && (
              <ul className="flex flex-col gap-5 sm:gap-2">
                {quote.expenses.map((expense, i) => {
                  const line = evaluation.expenses[i];
                  return (
                    <EntryRow
                      key={expense.id}
                      rowLabel={`Expense ${i + 1}`}
                      displayName={line.isUnnamed ? null : line.name}
                      isFirst={i === 0}
                      name={{
                        value: expense.name,
                        errorMessage: shownError(expenseNameField(expense.id), line.nameError),
                        onChange: (name) => setQuote((q) => updateExpense(q, expense.id, { name })),
                        onBlur: () => markLeft(expenseNameField(expense.id)),
                        autoFocus: focusesOn(expense.id, "name"),
                      }}
                      valueLabel="Amount"
                      value={{
                        value: expense.amount,
                        errorMessage: shownError(expenseAmountField(expense.id), line.amountError),
                        onChange: (amount) => setQuote((q) => updateExpense(q, expense.id, { amount })),
                        onBlur: () => markLeft(expenseAmountField(expense.id)),
                        autoFocus: focusesOn(expense.id, "value"),
                      }}
                      onRemove={() => {
                        setQuote((q) => removeExpense(q, expense.id));
                        focusAfterRemove(expensesSection, i);
                      }}
                    />
                  );
                })}
              </ul>
            )}
            <AddEntryButton onPress={handleAddExpense}>Add Expense</AddEntryButton>
            <ReminderList
              leadIn="Often overlooked:"
              reminders={evaluation.expenseReminders}
              onAdd={handleAddExpenseFromReminder}
            />
          </section>

          <section aria-labelledby="contingency-heading" className="flex flex-col gap-4">
            <SectionHeading id="contingency-heading">Contingency</SectionHeading>
            <TextField
              label={
                <>
                  {/* The heading already says "Contingency"; the field's own name still needs it. */}
                  <span className="sr-only">Contingency, </span>
                  Percentage of Labour Cost
                </>
              }
              description="For work you can't foresee. Add planned work, such as revision rounds, as a Task."
              value={quote.contingency}
              onChange={(value) => setQuote((q) => setContingency(q, value))}
              onBlur={() => markLeft(CONTINGENCY_FIELD)}
              inputMode="decimal"
              errorMessage={shownError(CONTINGENCY_FIELD, evaluation.contingencyError)}
            >
              <InputGroup className="max-w-32">
                <InputGroupInput />
                <InputGroupAddon align="inline-end" aria-hidden="true">
                  <InputGroupText>%</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
            </TextField>
          </section>
        </div>

        <section
          aria-labelledby="breakdown-heading"
          className="rounded-md border border-border bg-card shadow-xs lg:sticky lg:top-below-header"
        >
          <div className="flex flex-col gap-6 p-4 sm:p-6">
            <SheetHeader
              key={quoteNumber}
              heading={evaluation.projectHeading}
              isUntitled={evaluation.projectName === null}
              copyText={evaluation.copyText}
            />

            {/* The groups follow the copied text: Tasks, rate and costs, Expenses. */}
            <div className="flex flex-col gap-3">
              {evaluation.tasks.length > 0 && (
                <BreakdownGroup heading="Tasks">
                  <BreakdownEntryList
                    entries={evaluation.tasks.map((task) => ({ ...task, value: task.hours }))}
                  />
                </BreakdownGroup>
              )}
              <dl className={cn(evaluation.tasks.length > 0 && "border-t border-border pt-3")}>
                <BreakdownLine label="Total Estimated Hours:" value={evaluation.totalEstimatedHours} isTotal />
              </dl>
            </div>

            <dl className="flex flex-col gap-1.5">
              <BreakdownLine label="Hourly Rate:" value={evaluation.hourlyRate} />
              <BreakdownLine label="Labour Cost:" value={evaluation.labourCost} />
              <BreakdownLine label={`${evaluation.contingency.label}:`} value={evaluation.contingency.amount} />
            </dl>

            <div className="flex flex-col gap-3">
              <BreakdownGroup heading="Expenses">
                {evaluation.expenses.length > 0 ? (
                  <BreakdownEntryList
                    entries={evaluation.expenses.map((expense) => ({ ...expense, value: expense.amount }))}
                  />
                ) : (
                  <p className="text-muted-foreground">No expenses</p>
                )}
              </BreakdownGroup>
              <dl className="border-t border-border pt-3">
                <BreakdownLine label="Total Expenses:" value={evaluation.totalExpenses} isTotal />
              </dl>
            </div>

            <SummaryArea summary={evaluation.summary} onShowWhatNeedsAttention={handleShowWhatNeedsAttention} />
          </div>
        </section>
      </main>
    </div>
  );
}

function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="text-base font-semibold">
      {children}
    </h2>
  );
}

/** Add Task / Add Expense. The data attribute lets focus fall back here after the last Remove. */
function AddEntryButton({ onPress, children }: { onPress: () => void; children: ReactNode }) {
  return (
    <Button variant="outline" onPress={onPress} data-add-entry className="self-start">
      <Plus aria-hidden="true" />
      {children}
    </Button>
  );
}


/**
 * Keeps focus in place when a row is removed (its Remove button had focus and is gone): it
 * moves to the Remove button now in that position, else the previous row's, else the
 * section's Add button. The shadcn wrappers drop refs on React 18, so the target is found
 * inside the section's own element once the row has left the DOM.
 */
function useFocusAfterRemove() {
  const [pending, setPending] = useState<{ section: RefObject<HTMLElement>; index: number } | null>(null);

  useEffect(() => {
    if (pending === null) return;
    const section = pending.section.current;
    setPending(null);
    if (section === null) return;
    const removeButtons = section.querySelectorAll<HTMLElement>("li [data-remove-entry]");
    const target =
      removeButtons[Math.min(pending.index, removeButtons.length - 1)] ??
      section.querySelector<HTMLElement>("[data-add-entry]");
    target?.focus();
  }, [pending]);

  return (section: RefObject<HTMLElement>, index: number) => setPending({ section, index });
}


/** A titled run of lines in the breakdown, titled as in the copied text ("Tasks", "Expenses"). */
function BreakdownGroup({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-helper font-medium text-muted-foreground">{heading}</h3>
      {children}
    </div>
  );
}

interface BreakdownEntry {
  id: string;
  name: string;
  isUnnamed: boolean;
  /** Formatted hours or money, or null when not calculable. */
  value: string | null;
}

/** The Tasks or Expenses in the breakdown: name on the left, value on the right. */
function BreakdownEntryList({ entries }: { entries: BreakdownEntry[] }) {
  return (
    <ul className="flex flex-col gap-1.5">
      {entries.map((entry) => (
        <li key={entry.id} className="flex items-baseline justify-between gap-4">
          <span
            className={cn(
              "min-w-0 break-words",
              entry.isUnnamed ? "text-muted-foreground" : "text-secondary-foreground",
            )}
          >
            {entry.name}
          </span>
          <BreakdownValue value={entry.value} />
        </li>
      ))}
    </ul>
  );
}

/** One named line of the breakdown; totals are set in medium weight. */
function BreakdownLine({ label, value, isTotal = false }: { label: string; value: string | null; isTotal?: boolean }) {
  return (
    <div className={cn("flex items-baseline justify-between gap-4", isTotal && "font-medium")}>
      <dt className={isTotal ? "text-foreground" : "text-secondary-foreground"}>{label}</dt>
      <dd>
        <BreakdownValue value={value} />
      </dd>
    </div>
  );
}

/** A breakdown value, or "—" (announced as "not calculated") when it can't be calculated. */
function BreakdownValue({ value }: { value: string | null }) {
  if (value !== null) return <span className="shrink-0 whitespace-nowrap tabular-nums text-foreground">{value}</span>;
  return (
    <span className="shrink-0 text-muted-foreground">
      <span aria-hidden="true">—</span>
      <span className="sr-only">not calculated</span>
    </span>
  );
}

interface SummaryAreaProps {
  summary: Summary;
  onShowWhatNeedsAttention: () => void;
}

/**
 * The foot of the Quote sheet and the page's polite live region. Complete: a heavy rule, then the
 * Quote Total as the page's one large figure, underlined with a lime highlighter stroke.
 * Incomplete: a light rule and a calm explanation in the same place.
 */
function SummaryArea({ summary, onShowWhatNeedsAttention }: SummaryAreaProps) {
  const isComplete = summary.state === "complete";
  return (
    <div
      className={cn(
        "flex flex-col gap-2 pt-4",
        isComplete ? "border-t-2 border-foreground" : "border-t border-border",
      )}
    >
      <div aria-live="polite" className="flex flex-col gap-1">
        {summary.state === "complete" ? (
          <>
            <span className="text-helper font-medium text-secondary-foreground">Quote Total (excluding tax)</span>
            <span className="text-total font-semibold tracking-total tabular-nums break-all">
              <span className="highlight-lime">{summary.quoteTotal}</span>
            </span>
          </>
        ) : (
          <>
            {summary.addTaskPrompt && <p className="text-secondary-foreground">{summary.addTaskPrompt}</p>}
            {summary.attentionMessage && <p className="font-medium">{summary.attentionMessage}</p>}
          </>
        )}
      </div>
      {summary.state === "incomplete" && summary.attentionMessage && (
        <Button variant="link" onPress={onShowWhatNeedsAttention} className="h-auto self-start px-0 py-0.5">
          Show what needs attention
        </Button>
      )}
    </div>
  );
}

/** How long the button reads "Quote copied" before returning to "Copy Quote". */
const COPY_CONFIRMATION_MS = 1800;

type CopyStatus = "idle" | "copied" | "failed";

/** Why Copy Quote is unavailable: its tooltip and accessible description (S-6.5). */
const INCOMPLETE_COPY_REASON = "Complete the Quote to copy it";

interface SheetHeaderProps {
  /** The Project Name, or "Untitled Project" when it's empty (S-4.8). */
  heading: string;
  /** True when there's no Project Name, so the heading is set in muted text. */
  isUntitled: boolean;
  /** The Quote module's copy text; null while the Quote is incomplete. */
  copyText: string | null;
}

/**
 * The Quote sheet's header: the Project Name on the left and Copy Quote on the right, on one row
 * (the name wraps rather than pushing the button off).
 *
 * After a successful copy the button itself reads "Quote copied" with a tick for about 2 seconds,
 * then returns to "Copy Quote"; each new copy restarts that time, so repeated clicks never leave a
 * stale state. A blocked clipboard is explained under the button until the next attempt. While the
 * Quote is incomplete, why the button is unavailable is in its tooltip. The copy status is also a
 * polite live region for screen readers.
 */
function SheetHeader({ heading, isUntitled, copyText }: SheetHeaderProps) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(timer.current), []);

  async function handleCopy() {
    if (copyText === null) return;
    clearTimeout(timer.current);
    setStatus("idle");
    try {
      await navigator.clipboard.writeText(copyText);
      setStatus("copied");
      timer.current = setTimeout(() => setStatus("idle"), COPY_CONFIRMATION_MS);
    } catch {
      // No clipboard API, or the browser refused: say so until the next attempt.
      setStatus("failed");
    }
  }

  const isCopied = status === "copied";
  const isIncomplete = copyText === null;
  const reasonId = useId();
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-start justify-between gap-3">
        <h2
          id="breakdown-heading"
          className={cn("min-w-0 py-1 text-lg font-semibold break-words", isUntitled && "text-muted-foreground")}
        >
          {heading}
        </h2>
        {/*
          * While the Quote is incomplete the button is aria-disabled rather than isDisabled, so it
          * stays focusable: the reason then appears in a tooltip on hover and keyboard focus, and is
          * always its accessible description. Pressing it does nothing (handleCopy returns).
          */}
        <TooltipTrigger delay={300} isDisabled={!isIncomplete}>
          <Button
            variant={isIncomplete ? "outline" : "lime"}
            aria-disabled={isIncomplete || undefined}
            aria-describedby={isIncomplete ? reasonId : undefined}
            onPress={handleCopy}
            className={cn(
              "ml-auto min-w-32",
              isIncomplete && "cursor-not-allowed opacity-50 hover:bg-card data-pressed:bg-card",
            )}
          >
          {/* Keyed so the label and icon fade in afresh on each change. */}
          <span key={status === "copied" ? "copied" : "copy"} className="flex items-center gap-1.5 animate-in fade-in-0 duration-150">
            {isCopied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            {isCopied ? "Quote copied" : "Copy Quote"}
          </span>
          </Button>
          <Tooltip placement="bottom">{INCOMPLETE_COPY_REASON}</Tooltip>
        </TooltipTrigger>
        <span id={reasonId} hidden>
          {INCOMPLETE_COPY_REASON}
        </span>
      </div>
      {!isIncomplete && (
        <p
          role="status"
          className={cn(
            "flex items-start justify-end gap-1.5 text-right text-helper font-medium text-destructive",
            isCopied && "sr-only",
          )}
        >
          {isCopied && "Quote copied"}
          {status === "failed" && (
            <>
              <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
              Couldn't copy the Quote. Your browser blocked clipboard access.
            </>
          )}
        </p>
      )}
    </div>
  );
}
