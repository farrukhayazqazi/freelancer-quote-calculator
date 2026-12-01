import { describe, expect, it } from "vitest";
import {
  addExpense,
  addExpenseFromReminder,
  addTask,
  addTaskFromReminder,
  createQuote,
  createSampleQuote,
  evaluateQuote,
  removeExpense,
  removeTask,
  CURRENCIES,
  setContingency,
  setCurrency,
  setHourlyRate,
  setProjectName,
  startNewQuote,
  updateExpense,
  updateTask,
  type Quote,
} from "./quote";

/** Builds a Quote the way the Freelancer would: add each Task, then type its name and hours. */
function quoteWith(rate: string, tasks: Array<[name: string, hours: string]>): Quote {
  let quote = setHourlyRate(createQuote(), rate);
  tasks.forEach(([name, hours], i) => {
    const id = `t${i + 1}`;
    quote = addTask(quote, id);
    quote = updateTask(quote, id, { name, hours });
  });
  return quote;
}

/** Adds each Expense the way the Freelancer would: Add Expense, then type its name and amount. */
function withExpenses(quote: Quote, expenses: Array<[name: string, amount: string]>): Quote {
  return expenses.reduce((q, [name, amount]) => {
    const id = `e${q.expenses.length + 1}`;
    return updateExpense(addExpense(q, id), id, { name, amount });
  }, quote);
}

/** The spec's worked example: Tasks 2 h + 38 h, rate 60, Contingency 10, Expenses 150 + 300. */
function workedExample(): Quote {
  return withExpenses(
    quoteWith("60", [
      ["Discovery call", "2"],
      ["Homepage design", "38"],
    ]),
    [
      ["Travel", "150"],
      ["Software licences", "300"],
    ],
  );
}

describe("pricing a project from Tasks and an Hourly Rate", () => {
  it("prices the worked example: 2 h + 38 h at 60", () => {
    const result = evaluateQuote(
      quoteWith("60", [
        ["Discovery call", "2"],
        ["Homepage design", "38"],
      ]),
    );

    expect(result.tasks.map(({ id, name, hours }) => ({ id, name, hours }))).toEqual([
      { id: "t1", name: "Discovery call", hours: "2 h" },
      { id: "t2", name: "Homepage design", hours: "38 h" },
    ]);
    expect(result.totalEstimatedHours).toBe("40 h");
    expect(result.labourCost).toBe("$2,400.00");
    expect(result.contingency.amount).toBe("$240.00");
    expect(result.quoteTotal).toBe("$2,640.00");
  });

  it("updates Total Estimated Hours when a Task's hours change from 38 to 38.5", () => {
    let quote = quoteWith("60", [
      ["Discovery call", "2"],
      ["Homepage design", "38"],
    ]);
    quote = updateTask(quote, "t2", { hours: "38.5" });

    const result = evaluateQuote(quote);
    expect(result.tasks[1].hours).toBe("38.5 h");
    expect(result.totalEstimatedHours).toBe("40.5 h");
  });

  it("updates Labour Cost when the Hourly Rate changes from 60 to 65", () => {
    let quote = quoteWith("60", [
      ["Discovery call", "2"],
      ["Homepage design", "38"],
    ]);
    quote = setHourlyRate(quote, "65");

    const result = evaluateQuote(quote);
    expect(result.labourCost).toBe("$2,600.00");
    expect(result.contingency.amount).toBe("$260.00");
    expect(result.quoteTotal).toBe("$2,860.00");
  });

  it("rounds an exact half cent up: 0.5 h at 0.01 is $0.01", () => {
    const result = evaluateQuote(quoteWith("0.01", [["Tiny", "0.5"]]));
    expect(result.labourCost).toBe("$0.01");
    expect(result.quoteTotal).toBe("$0.01");
  });

  it("shows a real but tiny amount as a valid $0.00: 0.01 h at 0.01", () => {
    const result = evaluateQuote(quoteWith("0.01", [["Tiny", "0.01"]]));
    expect(result.labourCost).toBe("$0.00");
    expect(result.quoteTotal).toBe("$0.00");
  });

  it("rounds half-up to the cent: 1.25 h at 33.33 is $41.66 (41.6625)", () => {
    const result = evaluateQuote(quoteWith("33.33", [["Audit", "1.25"]]));
    expect(result.labourCost).toBe("$41.66");
  });

  it("calculates the maximum values exactly: 10,000 h at 10,000", () => {
    const result = evaluateQuote(quoteWith("10000", [["Huge", "10000"]]));
    expect(result.labourCost).toBe("$100,000,000.00");
  });

  it("accepts the spec's number forms: spaces, a leading dot and leading zeros", () => {
    const result = evaluateQuote(
      quoteWith(" 007 ", [
        ["A", ".5"],
        ["B", " 12 "],
        ["C", "60.50"],
      ]),
    );
    expect(result.tasks.map((t) => t.hours)).toEqual(["0.5 h", "12 h", "60.5 h"]);
    expect(result.totalEstimatedHours).toBe("73 h");
    expect(result.labourCost).toBe("$511.00");
  });

  it("shows Task names trimmed in the breakdown", () => {
    const result = evaluateQuote(quoteWith("60", [["  Discovery call  ", "2"]]));
    expect(result.tasks[0].name).toBe("Discovery call");
  });
});

describe("no Quote Total while the Quote is incomplete", () => {
  it("shows no Quote Total for a blank Quote", () => {
    const result = evaluateQuote(createQuote());
    expect(result.tasks).toEqual([]);
    expect(result.totalEstimatedHours).toBeNull();
    expect(result.labourCost).toBeNull();
    expect(result.quoteTotal).toBeNull();
  });

  it("shows no Quote Total with a valid rate but no Tasks", () => {
    const result = evaluateQuote(setHourlyRate(createQuote(), "60"));
    expect(result.labourCost).toBeNull();
    expect(result.quoteTotal).toBeNull();
  });

  it("never treats an empty Hourly Rate as 0", () => {
    const result = evaluateQuote(quoteWith("", [["Design", "2"]]));
    expect(result.totalEstimatedHours).toBe("2 h");
    expect(result.labourCost).toBeNull();
    expect(result.quoteTotal).toBeNull();
  });

  it("never treats empty Task hours as 0, and shows no partial total", () => {
    const result = evaluateQuote(
      quoteWith("60", [
        ["Design", "2"],
        ["Build", ""],
      ]),
    );
    expect(result.tasks.map((t) => t.hours)).toEqual(["2 h", null]);
    expect(result.totalEstimatedHours).toBeNull();
    expect(result.labourCost).toBeNull();
    expect(result.quoteTotal).toBeNull();
  });

  it.each(["abc", "1,5", "-5", "1.234", "1e3", "$60", "60h", "5.", "1.2.3", "Infinity", ".", " "])(
    "shows no Quote Total when a value is %j",
    (bad) => {
      const badRate = evaluateQuote(quoteWith(bad, [["Design", "2"]]));
      expect(badRate.labourCost).toBeNull();
      expect(badRate.quoteTotal).toBeNull();

      const badHours = evaluateQuote(quoteWith("60", [["Design", bad]]));
      expect(badHours.tasks[0].hours).toBeNull();
      expect(badHours.totalEstimatedHours).toBeNull();
      expect(badHours.quoteTotal).toBeNull();
    },
  );

  it("brings the correct total back once an invalid value is fixed", () => {
    let quote = quoteWith("60", [["Design", "2"]]);
    quote = updateTask(quote, "t1", { hours: "" });
    expect(evaluateQuote(quote).quoteTotal).toBeNull();

    quote = updateTask(quote, "t1", { hours: "3" });
    expect(evaluateQuote(quote).quoteTotal).toBe("$198.00"); // $180.00 + 10% Contingency
  });
});

describe("Task transitions", () => {
  it("adds an empty Task at the end of the list", () => {
    let quote = quoteWith("60", [["Design", "2"]]);
    quote = addTask(quote, "new");

    expect(quote.tasks.map((t) => t.id)).toEqual(["t1", "new"]);
    expect(quote.tasks[1]).toEqual({ id: "new", name: "", hours: "" });
  });

  it("keeps typed values exactly as typed", () => {
    let quote = addTask(createQuote(), "t1");
    quote = updateTask(quote, "t1", { name: "  Design ", hours: "1,5" });
    quote = setHourlyRate(quote, " 60 ");

    expect(quote.tasks[0]).toEqual({ id: "t1", name: "  Design ", hours: "1,5" });
    expect(quote.hourlyRate).toBe(" 60 ");
  });

  it("updates only the named Task", () => {
    let quote = quoteWith("60", [
      ["Design", "2"],
      ["Build", "3"],
    ]);
    quote = updateTask(quote, "t1", { name: "Discovery" });

    expect(quote.tasks).toEqual([
      { id: "t1", name: "Discovery", hours: "2" },
      { id: "t2", name: "Build", hours: "3" },
    ]);
  });

  it("removes a Task and updates Total Estimated Hours", () => {
    let quote = quoteWith("60", [
      ["Design", "2"],
      ["Build", "3"],
      ["Test", "5"],
    ]);
    quote = removeTask(quote, "t2");

    const result = evaluateQuote(quote);
    expect(result.tasks.map((t) => t.name)).toEqual(["Design", "Test"]);
    expect(result.totalEstimatedHours).toBe("7 h");
    expect(result.labourCost).toBe("$420.00");
  });

  it("removing the last Task leaves no Quote Total", () => {
    let quote = quoteWith("60", [["Design", "2"]]);
    quote = removeTask(quote, "t1");
    expect(evaluateQuote(quote).quoteTotal).toBeNull();
  });

  it("does not change the Quote it was given", () => {
    const original = quoteWith("60", [["Design", "2"]]);
    const snapshot = structuredClone(original);

    addTask(original, "x");
    updateTask(original, "t1", { hours: "9" });
    removeTask(original, "t1");
    setHourlyRate(original, "1");

    expect(original).toEqual(snapshot);
  });
});

describe("Hourly Rate number input rules", () => {
  const rateError = (raw: string) => evaluateQuote(setHourlyRate(createQuote(), raw)).hourlyRateError;

  it.each([
    ["", "Enter your hourly rate"],
    ["   ", "Enter your hourly rate"],
    ["1,5", "Use a dot for decimals, e.g. 1.5"],
    ["1,000", "Use a dot for decimals, e.g. 1.5"],
    ["-5", "Negative numbers aren't allowed"],
    ["1.234", "Use at most 2 decimal places"],
    ["abc", "Enter a number, e.g. 60"],
    ["1e3", "Enter a number, e.g. 60"],
    ["$60", "Enter a number, e.g. 60"],
    ["60h", "Enter a number, e.g. 60"],
    ["5.", "Enter a number, e.g. 60"],
    ["1.2.3", "Enter a number, e.g. 60"],
    ["Infinity", "Enter a number, e.g. 60"],
    ["0", "Hourly rate must be greater than 0"],
    ["0.00", "Hourly rate must be greater than 0"],
    ["10000.01", "Hourly rate can be at most 10,000"],
  ])("rejects %j with %j", (raw, message) => {
    expect(rateError(raw)?.message).toBe(message);
  });

  it.each(["60", "60.5", "60.50", ".5", "007", " 12 ", "0.01", "10000", "10000.00"])("accepts %j", (raw) => {
    expect(rateError(raw)).toBeNull();
  });

  it("runs the checks in the table's order: the first that applies sets the message", () => {
    expect(rateError("-1,5")?.message).toBe("Use a dot for decimals, e.g. 1.5"); // comma before minus
    expect(rateError("-1.234")?.message).toBe("Negative numbers aren't allowed"); // minus before decimals
    expect(rateError("0.001")?.message).toBe("Use at most 2 decimal places"); // decimals before zero
    expect(rateError("99999.999")?.message).toBe("Use at most 2 decimal places"); // decimals before limit
    expect(rateError("1.2345x")?.message).toBe("Enter a number, e.g. 60"); // not "digits, dot, 3+ decimals"
  });

  it("marks only the empty case as a required message", () => {
    expect(rateError("")?.isRequired).toBe(true);
    expect(rateError("abc")?.isRequired).toBe(false);
    expect(rateError("0")?.isRequired).toBe(false);
  });

  it("shows no Labour Cost and no Quote Total over the limit (reference case: Over the limit)", () => {
    const result = evaluateQuote(quoteWith("10000.01", [["Design", "1"]]));
    expect(result.hourlyRateError?.message).toBe("Hourly rate can be at most 10,000");
    expect(result.labourCost).toBeNull();
    expect(result.quoteTotal).toBeNull();
  });
});

describe("Estimated Hours number input rules", () => {
  const hoursResult = (raw: string) => evaluateQuote(quoteWith("60", [["Design", raw]])).tasks[0];

  it.each([
    ["", "Enter the estimated hours"],
    ["   ", "Enter the estimated hours"],
    ["1,5", "Use a dot for decimals, e.g. 1.5"],
    ["1,000", "Use a dot for decimals, e.g. 1.5"],
    ["-5", "Negative numbers aren't allowed"],
    ["1.234", "Use at most 2 decimal places"],
    ["abc", "Enter a number, e.g. 1.5"],
    ["1e3", "Enter a number, e.g. 1.5"],
    ["$60", "Enter a number, e.g. 1.5"],
    ["60h", "Enter a number, e.g. 1.5"],
    ["5.", "Enter a number, e.g. 1.5"],
    ["1.2.3", "Enter a number, e.g. 1.5"],
    ["Infinity", "Enter a number, e.g. 1.5"],
    ["0", "Hours must be greater than 0"],
    ["0.00", "Hours must be greater than 0"],
    ["10000.01", "Hours can be at most 10,000"],
  ])("rejects %j with %j and shows the Task's hours as not calculable", (raw, message) => {
    const task = hoursResult(raw);
    expect(task.hoursError?.message).toBe(message);
    expect(task.hours).toBeNull();
  });

  it.each([
    ["0.01", "0.01 h"],
    ["0.5", "0.5 h"],
    [".5", "0.5 h"],
    [" 12 ", "12 h"],
    ["60.5", "60.5 h"],
    ["60.50", "60.5 h"],
    ["007", "7 h"],
    ["10000", "10000 h"],
    ["10000.00", "10000 h"],
  ])("accepts %j as %j", (raw, shown) => {
    const task = hoursResult(raw);
    expect(task.hoursError).toBeNull();
    expect(task.hours).toBe(shown);
  });

  it("runs the checks in the table's order: the first that applies sets the message", () => {
    expect(hoursResult("-1,5").hoursError?.message).toBe("Use a dot for decimals, e.g. 1.5");
    expect(hoursResult("-1.234").hoursError?.message).toBe("Negative numbers aren't allowed");
    expect(hoursResult("0.001").hoursError?.message).toBe("Use at most 2 decimal places");
    expect(hoursResult("99999.999").hoursError?.message).toBe("Use at most 2 decimal places");
  });

  it("marks only empty hours as a required message", () => {
    expect(hoursResult("")?.hoursError?.isRequired).toBe(true);
    expect(hoursResult("0")?.hoursError?.isRequired).toBe(false);
  });
});

describe("Task name rules", () => {
  it.each(["", "   "])("treats %j as an empty name", (name) => {
    const result = evaluateQuote(quoteWith("60", [[name, "2"]]));
    expect(result.tasks[0].nameError).toEqual({ message: "Enter a name for this Task", isRequired: true });
  });

  it("accepts any non-blank name, including one that duplicates another Task", () => {
    const result = evaluateQuote(
      quoteWith("60", [
        ["Revisions", "2"],
        ["Revisions", "3"],
      ]),
    );
    expect(result.tasks.map((t) => t.nameError)).toEqual([null, null]);
  });

  it("shows a missing name as \"Unnamed Task\" while the number lines still show values", () => {
    const result = evaluateQuote(quoteWith("60", [["  ", "2"]]));
    expect(result.tasks[0]).toMatchObject({ name: "Unnamed Task", isUnnamed: true, hours: "2 h" });
    expect(result.totalEstimatedHours).toBe("2 h");
    expect(result.labourCost).toBe("$120.00");
    expect(result.quoteTotal).toBeNull();
  });
});

describe("completeness and the summary area", () => {
  it("shows the neutral Add Task prompt, and nothing needing attention, when there are no Tasks and the rate is valid", () => {
    const result = evaluateQuote(setHourlyRate(createQuote(), "60"));
    expect(result.isComplete).toBe(false);
    expect(result.attentionCount).toBe(0);
    expect(result.summary).toEqual({
      state: "incomplete",
      addTaskPrompt: "Add at least one Task to see your Quote Total",
      attentionMessage: null,
    });
  });

  it("shows the Add Task prompt and the attention line for a blank Quote (no Tasks, empty Hourly Rate)", () => {
    const result = evaluateQuote(createQuote());
    expect(result.attentionCount).toBe(1);
    expect(result.summary).toEqual({
      state: "incomplete",
      addTaskPrompt: "Add at least one Task to see your Quote Total",
      attentionMessage: "Quote incomplete: 1 entry needs attention",
    });
  });

  it("counts an empty Hourly Rate and two Tasks that each have a problem as 3 entries", () => {
    const result = evaluateQuote(
      quoteWith("", [
        ["", "2"],
        ["Build", "1,5"],
        ["Test", "4"],
      ]),
    );
    expect(result.attentionCount).toBe(3);
    expect(result.summary).toEqual({
      state: "incomplete",
      addTaskPrompt: null,
      attentionMessage: "Quote incomplete: 3 entries need attention",
    });
  });

  it("counts a whitespace-only Hourly Rate as an entry needing attention", () => {
    const result = evaluateQuote(quoteWith("   ", [["Design", "2"]]));
    expect(result.attentionCount).toBe(1);
    expect(result.hourlyRateError?.message).toBe("Enter your hourly rate");
  });

  it("counts a Task with both a bad name and bad hours as one entry", () => {
    const result = evaluateQuote(quoteWith("60", [["", ""]]));
    expect(result.attentionCount).toBe(1);
    expect(result.summary).toMatchObject({ attentionMessage: "Quote incomplete: 1 entry needs attention" });
  });

  it("counts a problem whether or not its message would be shown yet (an untouched new Task)", () => {
    const result = evaluateQuote(addTask(setHourlyRate(createQuote(), "60"), "t1"));
    expect(result.attentionCount).toBe(1);
  });

  it("blocks the Quote Total for a Task name made only of spaces", () => {
    const result = evaluateQuote(quoteWith("60", [["   ", "2"]]));
    expect(result.isComplete).toBe(false);
    expect(result.quoteTotal).toBeNull();
    expect(result.attentionCount).toBe(1);
  });

  it("is complete, with the Quote Total in the summary, when every entry is valid", () => {
    const result = evaluateQuote(
      quoteWith("60", [
        ["Discovery call", "2"],
        ["Homepage design", "38"],
      ]),
    );
    expect(result.isComplete).toBe(true);
    expect(result.attentionCount).toBe(0);
    expect(result.summary).toEqual({ state: "complete", quoteTotal: "$2,640.00" });
  });

  it("brings the Add Task prompt back when the last Task is removed", () => {
    let quote = quoteWith("60", [["Design", "2"]]);
    quote = removeTask(quote, "t1");
    expect(evaluateQuote(quote).summary).toEqual({
      state: "incomplete",
      addTaskPrompt: "Add at least one Task to see your Quote Total",
      attentionMessage: null,
    });
  });
});

describe("no stale totals", () => {
  it("drops the Quote Total as soon as a Task's hours are cleared, and restores the correct one when re-entered", () => {
    let quote = quoteWith("60", [
      ["Discovery call", "2"],
      ["Homepage design", "38"],
    ]);
    expect(evaluateQuote(quote).summary).toEqual({ state: "complete", quoteTotal: "$2,640.00" });

    quote = updateTask(quote, "t2", { hours: "" });
    const cleared = evaluateQuote(quote);
    expect(cleared.quoteTotal).toBeNull();
    expect(cleared.totalEstimatedHours).toBeNull();
    expect(cleared.labourCost).toBeNull();
    expect(cleared.summary).toEqual({
      state: "incomplete",
      addTaskPrompt: null,
      attentionMessage: "Quote incomplete: 1 entry needs attention",
    });

    quote = updateTask(quote, "t2", { hours: "40" });
    expect(evaluateQuote(quote).summary).toEqual({ state: "complete", quoteTotal: "$2,772.00" }); // $2,520.00 + $252.00
  });
});

describe("not calculable lines", () => {
  it("shows Labour Cost and everything after it as not calculable when the Hourly Rate is empty, never a partial value", () => {
    const result = evaluateQuote(quoteWith("", [["Design", "2"]]));
    expect(result.totalEstimatedHours).toBe("2 h");
    expect(result.labourCost).toBeNull();
    expect(result.quoteTotal).toBeNull();
  });

  it("shows Total Estimated Hours and Labour Cost as not calculable when any Task's hours are invalid, while valid Tasks keep their hours", () => {
    const result = evaluateQuote(
      quoteWith("60", [
        ["Design", "2"],
        ["Build", "0"],
      ]),
    );
    expect(result.tasks.map((t) => t.hours)).toEqual(["2 h", null]);
    expect(result.totalEstimatedHours).toBeNull();
    expect(result.labourCost).toBeNull();
    expect(result.quoteTotal).toBeNull();
  });
});

describe("Contingency", () => {
  /** 40 h at 60: Labour Cost $2,400.00. */
  const fortyHoursAt60 = (contingency?: string) => {
    const quote = quoteWith("60", [["Design", "40"]]);
    return evaluateQuote(contingency === undefined ? quote : setContingency(quote, contingency));
  };

  it("starts a new Quote at 10 (S-3.1)", () => {
    expect(createQuote().contingency).toBe("10");
  });

  it("shows Contingency (10%): $240.00 on a $2,400.00 Labour Cost, and a Quote Total of $2,640.00 (reference case: No expenses)", () => {
    const result = fortyHoursAt60();
    expect(result.contingency).toEqual({ label: "Contingency (10%)", amount: "$240.00" });
    expect(result.quoteTotal).toBe("$2,640.00");
  });

  it("follows a change to 12.5: Contingency (12.5%): $300.00 (S-3.2)", () => {
    expect(fortyHoursAt60("12.5").contingency).toEqual({ label: "Contingency (12.5%)", amount: "$300.00" });
  });

  it("allows 0: Contingency (0%): $0.00, the Quote is complete and the Quote Total is $2,400.00 (reference case: Zero contingency)", () => {
    const result = fortyHoursAt60("0");
    expect(result.contingencyError).toBeNull();
    expect(result.contingency).toEqual({ label: "Contingency (0%)", amount: "$0.00" });
    expect(result.isComplete).toBe(true);
    expect(result.quoteTotal).toBe("$2,400.00");
  });

  it("at 100 gives an amount equal to Labour Cost (S-3.4)", () => {
    const result = fortyHoursAt60("100");
    expect(result.contingency).toEqual({ label: "Contingency (100%)", amount: "$2,400.00" });
    expect(result.quoteTotal).toBe("$4,800.00");
  });

  it("rounds half-up from the already-rounded Labour Cost: 1.25 h at 33.33 at 12.5% (reference case: Half-up rounding)", () => {
    const result = evaluateQuote(setContingency(quoteWith("33.33", [["Audit", "1.25"]]), "12.5"));
    expect(result.labourCost).toBe("$41.66"); // 41.6625
    expect(result.contingency.amount).toBe("$5.21"); // 41.66 × 12.5% = 5.2075
    expect(result.quoteTotal).toBe("$46.87");
  });

  it("rounds a tiny amount to a valid $0.00: 0.01 h at 0.01 at 10% (reference case: Very small)", () => {
    const result = evaluateQuote(quoteWith("0.01", [["Tiny", "0.01"]]));
    expect(result.contingency.amount).toBe("$0.00");
    expect(result.quoteTotal).toBe("$0.00");
  });

  it("calculates the maximum values exactly: 10,000 h at 10,000 at 100%", () => {
    const result = evaluateQuote(setContingency(quoteWith("10000", [["Huge", "10000"]]), "100"));
    expect(result.contingency.amount).toBe("$100,000,000.00");
    expect(result.quoteTotal).toBe("$200,000,000.00");
  });

  it("stays exact to the cent on a very long list: 2,663 Tasks of 5,883.82 h at 5,735.05 at 77.26%", () => {
    // Expected values checked with Python's decimal module (ROUND_HALF_UP). The intermediate
    // products exceed 2^53, where plain floating-point arithmetic gets this cent wrong.
    const tasks = Array.from({ length: 2663 }, (): [string, string] => ["Build", "5883.82"]);
    const result = evaluateQuote(setContingency(quoteWith("5735.05", tasks), "77.26"));
    expect(result.labourCost).toBe("$89,860,277,035.73");
    expect(result.contingency.amount).toBe("$69,426,050,037.80");
    expect(result.quoteTotal).toBe("$159,286,327,073.53");
  });

  it.each([
    ["10", "Contingency (10%)"],
    ["12.5", "Contingency (12.5%)"],
    ["12.50", "Contingency (12.5%)"],
    ["0.01", "Contingency (0.01%)"],
    ["007", "Contingency (7%)"],
    [" 15 ", "Contingency (15%)"],
    [".5", "Contingency (0.5%)"],
    ["100.00", "Contingency (100%)"],
  ])("shows %j as %j: up to two decimals, trailing zeros removed", (raw, label) => {
    expect(fortyHoursAt60(raw).contingency.label).toBe(label);
  });

  it("shows \"—\" (not calculable) for the amount, and no Quote Total, when cleared (S-3.5)", () => {
    const result = fortyHoursAt60("");
    expect(result.contingencyError).toEqual({ message: "Enter a percentage (0 is allowed)", isRequired: true });
    expect(result.contingency).toEqual({ label: "Contingency", amount: null });
    expect(result.labourCost).toBe("$2,400.00");
    expect(result.isComplete).toBe(false);
    expect(result.quoteTotal).toBeNull();
  });

  it("shows the percentage but no amount while Labour Cost isn't calculable", () => {
    const result = evaluateQuote(quoteWith("", [["Design", "40"]]));
    expect(result.contingency).toEqual({ label: "Contingency (10%)", amount: null });
  });

  it("applies to Labour Cost only: Labour Cost itself is unchanged by the Contingency", () => {
    expect(fortyHoursAt60("50").labourCost).toBe("$2,400.00");
  });
});

describe("Contingency number input rules", () => {
  const contingencyResult = (raw: string) => evaluateQuote(setContingency(quoteWith("60", [["Design", "40"]]), raw));

  it.each([
    ["", "Enter a percentage (0 is allowed)"],
    ["   ", "Enter a percentage (0 is allowed)"],
    ["1,5", "Use a dot for decimals, e.g. 1.5"],
    ["-5", "Negative numbers aren't allowed"],
    ["1.234", "Use at most 2 decimal places"],
    ["abc", "Enter a number, e.g. 10"],
    ["1e3", "Enter a number, e.g. 10"],
    ["5.", "Enter a number, e.g. 10"],
    ["10%", "Enter a number, e.g. 10"],
    ["100.01", "Contingency can be at most 100%"],
    ["101", "Contingency can be at most 100%"],
  ])("rejects %j with %j, shows no amount and counts 1 entry needing attention", (raw, message) => {
    const result = contingencyResult(raw);
    expect(result.contingencyError?.message).toBe(message);
    expect(result.contingency.amount).toBeNull();
    expect(result.quoteTotal).toBeNull();
    expect(result.attentionCount).toBe(1);
    expect(result.summary).toEqual({
      state: "incomplete",
      addTaskPrompt: null,
      attentionMessage: "Quote incomplete: 1 entry needs attention",
    });
  });

  it.each([
    ["0", "$0.00"],
    ["0.00", "$0.00"],
    ["0.01", "$0.24"],
    ["100", "$2,400.00"],
  ])("accepts the boundary %j (amount %j)", (raw, amount) => {
    const result = contingencyResult(raw);
    expect(result.contingencyError).toBeNull();
    expect(result.contingency.amount).toBe(amount);
    expect(result.isComplete).toBe(true);
  });

  it("marks only the empty case as a required message", () => {
    expect(contingencyResult("")?.contingencyError?.isRequired).toBe(true);
    expect(contingencyResult("abc")?.contingencyError?.isRequired).toBe(false);
  });

  it("adds to the other entries needing attention: empty rate + bad Contingency + a bad Task is 3", () => {
    const result = evaluateQuote(setContingency(quoteWith("", [["", "2"]]), "-1"));
    expect(result.attentionCount).toBe(3);
  });

  it("counts an empty Contingency even when there are no Tasks", () => {
    const result = evaluateQuote(setContingency(setHourlyRate(createQuote(), "60"), ""));
    expect(result.summary).toEqual({
      state: "incomplete",
      addTaskPrompt: "Add at least one Task to see your Quote Total",
      attentionMessage: "Quote incomplete: 1 entry needs attention",
    });
  });

  it("keeps the value exactly as typed", () => {
    expect(setContingency(createQuote(), " 1,5 ").contingency).toBe(" 1,5 ");
  });
});

describe("Expenses", () => {
  it("prices the worked example: each Expense at exactly its amount, Contingency still $240.00, Quote Total $3,090.00 (reference case: Worked example)", () => {
    const result = evaluateQuote(workedExample());
    expect(result.expenses.map(({ id, name, amount }) => ({ id, name, amount }))).toEqual([
      { id: "e1", name: "Travel", amount: "$150.00" },
      { id: "e2", name: "Software licences", amount: "$300.00" },
    ]);
    expect(result.totalExpenses).toBe("$450.00");
    expect(result.labourCost).toBe("$2,400.00");
    expect(result.contingency.amount).toBe("$240.00");
    expect(result.quoteTotal).toBe("$3,090.00");
  });

  it("shows an Expense of 0 as $0.00 and leaves the Quote Total at $3,090.00 (reference case: Zero expense)", () => {
    const result = evaluateQuote(withExpenses(workedExample(), [["Fonts", "0"]]));
    expect(result.expenses[2].amount).toBe("$0.00");
    expect(result.totalExpenses).toBe("$450.00");
    expect(result.quoteTotal).toBe("$3,090.00");
  });

  it("with no Expenses, shows Total Expenses $0.00 and the Quote can still be complete (reference case: No expenses)", () => {
    const result = evaluateQuote(quoteWith("60", [["Design", "40"]]));
    expect(result.expenses).toEqual([]);
    expect(result.totalExpenses).toBe("$0.00");
    expect(result.isComplete).toBe(true);
    expect(result.quoteTotal).toBe("$2,640.00");
  });

  it("drops the Quote Total as soon as an Expense amount is cleared, and restores it when re-entered (S-5.1)", () => {
    let quote = workedExample();
    quote = updateExpense(quote, "e1", { amount: "" });
    const cleared = evaluateQuote(quote);
    expect(cleared.expenses[0].amount).toBeNull();
    expect(cleared.totalExpenses).toBeNull();
    expect(cleared.quoteTotal).toBeNull();
    expect(cleared.summary).toEqual({
      state: "incomplete",
      addTaskPrompt: null,
      attentionMessage: "Quote incomplete: 1 entry needs attention",
    });

    quote = updateExpense(quote, "e1", { amount: "150" });
    expect(evaluateQuote(quote).summary).toEqual({ state: "complete", quoteTotal: "$3,090.00" });
  });

  it("never treats an empty amount as 0 (S-5.2)", () => {
    let quote = addExpense(quoteWith("60", [["Design", "40"]]), "e1");
    quote = updateExpense(quote, "e1", { name: "Software Licences" });
    const result = evaluateQuote(quote);
    expect(result.totalExpenses).toBeNull();
    expect(result.quoteTotal).toBeNull();
  });

  it("counts each Expense row with any problem as 1 entry, alongside the other entries", () => {
    const quote = withExpenses(quoteWith("", [["Design", "2"]]), [
      ["", ""],
      ["Travel", "abc"],
      ["Hosting", "20"],
    ]);
    expect(evaluateQuote(quote).attentionCount).toBe(3);
  });

  it("shows a missing name as \"Unnamed Expense\" and blocks the Quote Total, while the amount lines still show values (S-5.7)", () => {
    const result = evaluateQuote(withExpenses(quoteWith("60", [["Design", "40"]]), [["   ", "150"]]));
    expect(result.expenses[0]).toMatchObject({
      name: "Unnamed Expense",
      isUnnamed: true,
      amount: "$150.00",
      nameError: { message: "Enter a name for this Expense", isRequired: true },
    });
    expect(result.totalExpenses).toBe("$150.00");
    expect(result.isComplete).toBe(false);
    expect(result.quoteTotal).toBeNull();
  });

  it("shows Expense names trimmed, and accepts names that duplicate another Expense", () => {
    const result = evaluateQuote(
      withExpenses(quoteWith("60", [["Design", "40"]]), [
        ["  Travel  ", "10"],
        ["Travel", "20"],
      ]),
    );
    expect(result.expenses.map((e) => e.name)).toEqual(["Travel", "Travel"]);
    expect(result.expenses.map((e) => e.nameError)).toEqual([null, null]);
    expect(result.quoteTotal).toBe("$2,670.00");
  });
});

describe("Expense transitions", () => {
  it("adds an empty Expense at the end of the list", () => {
    const quote = addExpense(withExpenses(createQuote(), [["Travel", "150"]]), "new");
    expect(quote.expenses).toEqual([
      { id: "e1", name: "Travel", amount: "150" },
      { id: "new", name: "", amount: "" },
    ]);
  });

  it("keeps typed values exactly as typed, and updates only the named Expense", () => {
    let quote = withExpenses(createQuote(), [
      ["Travel", "150"],
      ["Hosting", "20"],
    ]);
    quote = updateExpense(quote, "e1", { name: "  Train ", amount: "1,5" });
    expect(quote.expenses).toEqual([
      { id: "e1", name: "  Train ", amount: "1,5" },
      { id: "e2", name: "Hosting", amount: "20" },
    ]);
  });

  it("removes an Expense, which then no longer needs attention (S-2.7)", () => {
    let quote = withExpenses(quoteWith("60", [["Design", "40"]]), [
      ["Travel", "150"],
      ["Stock Assets", ""],
    ]);
    expect(evaluateQuote(quote).attentionCount).toBe(1);

    quote = removeExpense(quote, "e2");
    const result = evaluateQuote(quote);
    expect(result.expenses.map((e) => e.name)).toEqual(["Travel"]);
    expect(result.attentionCount).toBe(0);
    expect(result.quoteTotal).toBe("$2,790.00");
  });

  it("does not change the Quote it was given", () => {
    const original = withExpenses(createQuote(), [["Travel", "150"]]);
    const snapshot = structuredClone(original);
    addExpense(original, "x");
    updateExpense(original, "e1", { amount: "9" });
    removeExpense(original, "e1");
    expect(original).toEqual(snapshot);
  });
});

describe("Expense amount number input rules", () => {
  const amountResult = (raw: string) =>
    evaluateQuote(withExpenses(quoteWith("60", [["Design", "40"]]), [["Travel", raw]]));

  it.each([
    ["", "Enter an amount (0 is allowed)"],
    ["   ", "Enter an amount (0 is allowed)"],
    ["1,5", "Use a dot for decimals, e.g. 1.5"],
    ["1,000", "Use a dot for decimals, e.g. 1.5"],
    ["-5", "Negative numbers aren't allowed"],
    ["1.234", "Use at most 2 decimal places"],
    ["abc", "Enter a number, e.g. 150"],
    ["1e3", "Enter a number, e.g. 150"],
    ["$60", "Enter a number, e.g. 150"],
    ["5.", "Enter a number, e.g. 150"],
    ["Infinity", "Enter a number, e.g. 150"],
    ["1000000.01", "Amount can be at most 1,000,000"],
  ])("rejects %j with %j and shows the amount as not calculable", (raw, message) => {
    const result = amountResult(raw);
    expect(result.expenses[0].amountError?.message).toBe(message);
    expect(result.expenses[0].amount).toBeNull();
    expect(result.totalExpenses).toBeNull();
    expect(result.quoteTotal).toBeNull();
  });

  it.each([
    ["0", "$0.00"],
    ["0.00", "$0.00"],
    ["0.01", "$0.01"],
    [".5", "$0.50"],
    [" 12 ", "$12.00"],
    ["1000000", "$1,000,000.00"],
    ["1000000.00", "$1,000,000.00"],
  ])("accepts %j as %j", (raw, shown) => {
    const result = amountResult(raw);
    expect(result.expenses[0].amountError).toBeNull();
    expect(result.expenses[0].amount).toBe(shown);
    expect(result.isComplete).toBe(true);
  });

  it("marks only the empty amount as a required message", () => {
    expect(amountResult("").expenses[0].amountError?.isRequired).toBe(true);
    expect(amountResult("abc").expenses[0].amountError?.isRequired).toBe(false);
  });

  it("calculates the maximum values exactly: 10,000 h at 10,000, Contingency 100, one Expense of 1,000,000 (reference case: Maximum values)", () => {
    const quote = withExpenses(setContingency(quoteWith("10000", [["Huge", "10000"]]), "100"), [["Kit", "1000000"]]);
    expect(evaluateQuote(quote).quoteTotal).toBe("$201,000,000.00");
  });
});

describe("Reminders", () => {
  const available = (reminders: Array<{ label: string; isAvailable: boolean }>, label: string) =>
    reminders.find((r) => r.label === label)?.isAvailable;

  it("lists the six Task Reminders and six Expense Reminders in the spec's order, all available on a blank Quote", () => {
    const result = evaluateQuote(createQuote());
    expect(result.taskReminders).toEqual(
      ["Client Meetings", "Communication", "Research", "Revisions", "Project Administration", "Handover"].map(
        (label) => ({ label, isAvailable: true }),
      ),
    );
    expect(result.expenseReminders).toEqual(
      [
        "Software Licences",
        "Stock Assets",
        "Hosting & Domains",
        "Subcontractors",
        "Travel",
        "Payment & Platform Fees",
      ].map((label) => ({ label, isAvailable: true })),
    );
  });

  it("adds a Task named after the Reminder, with empty hours, at the end of the list (S-1.5)", () => {
    const quote = addTaskFromReminder(quoteWith("60", [["Design", "2"]]), "r1", "Revisions");
    expect(quote.tasks).toEqual([
      { id: "t1", name: "Design", hours: "2" },
      { id: "r1", name: "Revisions", hours: "" },
    ]);
  });

  it("adds an Expense named after the Reminder, with an empty amount, at the end of the list (S-2.6)", () => {
    const quote = addExpenseFromReminder(withExpenses(createQuote(), [["Fonts", "20"]]), "r1", "Travel");
    expect(quote.expenses).toEqual([
      { id: "e1", name: "Fonts", amount: "20" },
      { id: "r1", name: "Travel", amount: "" },
    ]);
  });

  it.each(["Revisions", " revisions ", "REVISIONS", "  reViSions\t"])(
    "is unavailable while a Task named %j exists (S-1.6)",
    (name) => {
      const result = evaluateQuote(quoteWith("60", [[name, "2"]]));
      expect(available(result.taskReminders, "Revisions")).toBe(false);
      expect(available(result.taskReminders, "Research")).toBe(true);
    },
  );

  it("collapses internal runs of spaces when matching: \"  client   meetings \" matches Client Meetings", () => {
    const result = evaluateQuote(quoteWith("60", [["  client   meetings ", "2"]]));
    expect(available(result.taskReminders, "Client Meetings")).toBe(false);
  });

  it.each(["Revision", "Revisions round", "Re visions"])("stays available for a non-matching name %j", (name) => {
    const result = evaluateQuote(quoteWith("60", [[name, "2"]]));
    expect(available(result.taskReminders, "Revisions")).toBe(true);
  });

  it("matches Expense names with symbols: \" hosting  &  DOMAINS\" matches Hosting & Domains", () => {
    const result = evaluateQuote(withExpenses(createQuote(), [[" hosting  &  DOMAINS", "20"]]));
    expect(available(result.expenseReminders, "Hosting & Domains")).toBe(false);
  });

  it("checks each list only against its own Reminders", () => {
    const quote = withExpenses(quoteWith("60", [["Travel", "2"]]), [["Research", "20"]]);
    const result = evaluateQuote(quote);
    expect(available(result.expenseReminders, "Travel")).toBe(true);
    expect(available(result.taskReminders, "Research")).toBe(true);
  });

  it("becomes available again when the matching Task is renamed or removed (S-1.6)", () => {
    const added = addTaskFromReminder(quoteWith("60", []), "r1", "Revisions");
    expect(available(evaluateQuote(added).taskReminders, "Revisions")).toBe(false);

    const renamed = updateTask(added, "r1", { name: "Second revision round" });
    expect(available(evaluateQuote(renamed).taskReminders, "Revisions")).toBe(true);

    const removed = removeTask(added, "r1");
    expect(available(evaluateQuote(removed).taskReminders, "Revisions")).toBe(true);
  });

  it("becomes available again when the matching Expense is removed", () => {
    const added = addExpenseFromReminder(createQuote(), "r1", "Stock Assets");
    expect(available(evaluateQuote(added).expenseReminders, "Stock Assets")).toBe(false);
    expect(available(evaluateQuote(removeExpense(added, "r1")).expenseReminders, "Stock Assets")).toBe(true);
  });

  it("does nothing when an unavailable Reminder is used", () => {
    const quote = quoteWith("60", [[" revisions ", "2"]]);
    expect(addTaskFromReminder(quote, "r1", "Revisions")).toBe(quote);

    const withTravel = addExpenseFromReminder(createQuote(), "r1", "Travel");
    expect(addExpenseFromReminder(withTravel, "r2", "Travel")).toBe(withTravel);
  });

  it("still accepts a typed name that matches a Reminder or another entry (S-1.7, S-2.6)", () => {
    let quote = addTaskFromReminder(quoteWith("60", [["Design", "2"]]), "r1", "Revisions");
    quote = updateTask(quote, "r1", { hours: "3" });
    quote = updateTask(quote, "t1", { name: "Revisions" });
    quote = addExpenseFromReminder(quote, "x1", "Travel");
    quote = updateExpense(quote, "x1", { amount: "150" });
    quote = withExpenses(quote, [["Travel", "20"]]);

    const result = evaluateQuote(quote);
    expect(result.tasks.map((t) => [t.name, t.nameError])).toEqual([
      ["Revisions", null],
      ["Revisions", null],
    ]);
    expect(result.expenses.map((e) => [e.name, e.nameError])).toEqual([
      ["Travel", null],
      ["Travel", null],
    ]);
    expect(result.isComplete).toBe(true);
  });

  it("a Reminder-added entry with an empty value blocks the Quote Total (S-5.2)", () => {
    const quote = addExpenseFromReminder(quoteWith("60", [["Design", "40"]]), "r1", "Software Licences");
    const result = evaluateQuote(quote);
    expect(result.expenses[0].amountError).toEqual({ message: "Enter an amount (0 is allowed)", isRequired: true });
    expect(result.quoteTotal).toBeNull();
    expect(result.attentionCount).toBe(1);
  });
});

describe("Currency, Project Name and the full breakdown (S-4)", () => {
  it("shows the full worked-example breakdown, including the Hourly Rate line (S-4.1)", () => {
    const result = evaluateQuote(workedExample());
    expect(result.tasks.map((t) => [t.name, t.hours])).toEqual([
      ["Discovery call", "2 h"],
      ["Homepage design", "38 h"],
    ]);
    expect(result.totalEstimatedHours).toBe("40 h");
    expect(result.hourlyRate).toBe("$60.00/h");
    expect(result.labourCost).toBe("$2,400.00");
    expect(result.contingency).toEqual({ label: "Contingency (10%)", amount: "$240.00" });
    expect(result.expenses.map((e) => [e.name, e.amount])).toEqual([
      ["Travel", "$150.00"],
      ["Software licences", "$300.00"],
    ]);
    expect(result.totalExpenses).toBe("$450.00");
    expect(result.quoteTotal).toBe("$3,090.00");
  });

  it("updates every dependent line when the Hourly Rate changes (S-4.2)", () => {
    const result = evaluateQuote(setHourlyRate(workedExample(), "65"));
    expect(result.hourlyRate).toBe("$65.00/h");
    expect(result.labourCost).toBe("$2,600.00");
    expect(result.contingency.amount).toBe("$260.00");
    expect(result.quoteTotal).toBe("$3,310.00");
  });

  it("shows the Hourly Rate line as not calculable when the rate isn't valid", () => {
    expect(evaluateQuote(setHourlyRate(workedExample(), "")).hourlyRate).toBeNull();
    expect(evaluateQuote(setHourlyRate(workedExample(), "1,5")).hourlyRate).toBeNull();
  });

  it("starts in USD and offers the five currencies as \"CODE (symbol)\" (S-4.4)", () => {
    expect(createQuote().currency).toBe("USD");
    expect(CURRENCIES.map((c) => c.label)).toEqual(["USD ($)", "EUR (€)", "GBP (£)", "AUD (A$)", "CAD (CA$)"]);
  });

  it.each([
    ["EUR", "€"],
    ["GBP", "£"],
    ["AUD", "A$"],
    ["CAD", "CA$"],
    ["USD", "$"],
  ] as const)("shows every amount in %s with %s and changes no number (S-4.4)", (code, symbol) => {
    const result = evaluateQuote(setCurrency(workedExample(), code));
    expect(result.currencySymbol).toBe(symbol);
    expect(result.hourlyRate).toBe(`${symbol}60.00/h`);
    expect(result.labourCost).toBe(`${symbol}2,400.00`);
    expect(result.contingency.amount).toBe(`${symbol}240.00`);
    expect(result.expenses.map((e) => e.amount)).toEqual([`${symbol}150.00`, `${symbol}300.00`]);
    expect(result.totalExpenses).toBe(`${symbol}450.00`);
    expect(result.quoteTotal).toBe(`${symbol}3,090.00`);
    expect(result.summary).toEqual({ state: "complete", quoteTotal: `${symbol}3,090.00` });
  });

  it("shows Total Expenses of zero in the chosen currency", () => {
    const quote = setCurrency(quoteWith("60", [["Design", "40"]]), "CAD");
    expect(evaluateQuote(quote).totalExpenses).toBe("CA$0.00");
  });

  it("formats money the same way in every currency (*Formatting*)", () => {
    const quote = withExpenses(quoteWith("60", [["Design", "40"]]), [["Licence", "1234.56"]]);
    expect(evaluateQuote(setCurrency(quote, "EUR")).expenses[0].amount).toBe("€1,234.56");
    expect(evaluateQuote(setCurrency(workedExample(), "CAD")).quoteTotal).toBe("CA$3,090.00");
  });

  it("formats hours with up to two decimals and no trailing zeros", () => {
    const result = evaluateQuote(quoteWith("60", [["A", "40"], ["B", "1.50"], ["C", "0.25"], ["D", ".1"]]));
    expect(result.tasks.map((t) => t.hours)).toEqual(["40 h", "1.5 h", "0.25 h", "0.1 h"]);
    expect(result.totalEstimatedHours).toBe("41.85 h");
  });

  it("formats the Contingency percentage with up to two decimals and no trailing zeros", () => {
    const labels = ["10", "12.50", "0.05", "100.00", "0"].map(
      (c) => evaluateQuote(setContingency(workedExample(), c)).contingency.label,
    );
    expect(labels).toEqual([
      "Contingency (10%)",
      "Contingency (12.5%)",
      "Contingency (0.05%)",
      "Contingency (100%)",
      "Contingency (0%)",
    ]);
  });

  it("describes the Hourly Rate unit in the chosen currency", () => {
    const helps = CURRENCIES.map((c) => evaluateQuote(setCurrency(createQuote(), c.code)).hourlyRateDescription);
    expect(helps).toEqual([
      "In US dollars per hour",
      "In euros per hour",
      "In British pounds per hour",
      "In Australian dollars per hour",
      "In Canadian dollars per hour",
    ]);
  });

  it("shows the Project Name, trimmed, as the breakdown heading (S-4.8)", () => {
    expect(createQuote().projectName).toBe("");
    expect(evaluateQuote(createQuote()).projectName).toBeNull();
    expect(evaluateQuote(setProjectName(createQuote(), "Website redesign")).projectName).toBe("Website redesign");
    expect(evaluateQuote(setProjectName(createQuote(), "  Website redesign  ")).projectName).toBe(
      "Website redesign",
    );
  });

  it("headings the breakdown \"Untitled Project\" for an empty or spaces-only name, never an error (S-4.8)", () => {
    const quote = setProjectName(workedExample(), "   ");
    const result = evaluateQuote(quote);
    expect(result.projectName).toBeNull();
    expect(result.projectHeading).toBe("Untitled Project");
    expect(evaluateQuote(setProjectName(createQuote(), " Website redesign ")).projectHeading).toBe("Website redesign");
    expect(result.isComplete).toBe(true);
    expect(result.attentionCount).toBe(0);
    expect(quote.projectName).toBe("   ");
  });

  it("shows trimmed Task and Expense names in the breakdown", () => {
    const quote = withExpenses(quoteWith("60", [["  Design  ", "40"]]), [["  Travel ", "10"]]);
    const result = evaluateQuote(quote);
    expect(result.tasks[0].name).toBe("Design");
    expect(result.expenses[0].name).toBe("Travel");
  });

  it("the lines shown always add up exactly to the Quote Total shown (S-4.5)", () => {
    const cents = (money: string) => Number(money.replace(/[^0-9]/g, ""));
    // A deterministic spread of awkward values that each need rounding.
    let seed = 7;
    const next = (max: number) => {
      seed = (seed * 48271) % 2147483647;
      return seed % max;
    };
    const decimal = (hundredths: number) => `${Math.floor(hundredths / 100)}.${String(hundredths % 100).padStart(2, "0")}`;
    for (let run = 0; run < 200; run++) {
      const tasks = Array.from({ length: 1 + next(4) }, (_, i): [string, string] => [
        `T${i}`,
        decimal(1 + next(1_000_000)),
      ]);
      const expenses = Array.from({ length: next(3) }, (_, i): [string, string] => [
        `E${i}`,
        decimal(next(100_000_000)),
      ]);
      let quote = withExpenses(quoteWith(decimal(1 + next(1_000_000)), tasks), expenses);
      quote = setCurrency(setContingency(quote, decimal(next(10_001))), "GBP");
      const result = evaluateQuote(quote);
      expect(result.quoteTotal).not.toBeNull();
      expect(cents(result.labourCost!) + cents(result.contingency.amount!) + cents(result.totalExpenses!)).toBe(
        cents(result.quoteTotal!),
      );
    }
  });

  it("keeps the 1.25 h at 33.33 case adding up exactly (S-4.5)", () => {
    const result = evaluateQuote(setContingency(quoteWith("33.33", [["Design", "1.25"]]), "12.5"));
    expect([result.labourCost, result.contingency.amount, result.quoteTotal]).toEqual(["$41.66", "$5.21", "$46.87"]);
  });

  it("shows $0.00 as a valid result for 0.01 h at 0.01 (S-4.6)", () => {
    const result = evaluateQuote(quoteWith("0.01", [["Tiny", "0.01"]]));
    expect(result.labourCost).toBe("$0.00");
    expect(result.quoteTotal).toBe("$0.00");
    expect(result.isComplete).toBe(true);
  });

  it("keeps the currency and Project Name when other fields change", () => {
    let quote = setProjectName(setCurrency(createQuote(), "GBP"), "Brand");
    quote = setContingency(setHourlyRate(addTask(quote, "t1"), "50"), "5");
    expect(quote.currency).toBe("GBP");
    expect(quote.projectName).toBe("Brand");
  });
});

describe("Copy Quote text (S-6)", () => {
  it("is the reference text for the worked example with a Project Name (S-6.1)", () => {
    const quote = setProjectName(workedExample(), "Website redesign");
    expect(evaluateQuote(quote).copyText).toBe(
      [
        "Quote: Website redesign",
        "",
        "Tasks",
        "  Discovery call: 2 h",
        "  Homepage design: 38 h",
        "Total Estimated Hours: 40 h",
        "",
        "Hourly Rate: $60.00/h",
        "Labour Cost: $2,400.00",
        "Contingency (10%): $240.00",
        "",
        "Expenses",
        "  Travel: $150.00",
        "  Software licences: $300.00",
        "Total Expenses: $450.00",
        "",
        "Quote Total: $3,090.00 (USD, excluding tax)",
      ].join("\n"),
    );
  });

  it("starts with the line \"Quote\" without a Project Name (S-6.2)", () => {
    const text = evaluateQuote(setProjectName(workedExample(), "   ")).copyText!;
    expect(text.split("\n").slice(0, 3)).toEqual(["Quote", "", "Tasks"]);
  });

  it("reads \"Expenses\" then \"  None\" and a zero total with no Expenses (S-6.3)", () => {
    const quote = setCurrency(quoteWith("60", [["Design", "40"]]), "GBP");
    expect(evaluateQuote(quote).copyText).toBe(
      [
        "Quote",
        "",
        "Tasks",
        "  Design: 40 h",
        "Total Estimated Hours: 40 h",
        "",
        "Hourly Rate: £60.00/h",
        "Labour Cost: £2,400.00",
        "Contingency (10%): £240.00",
        "",
        "Expenses",
        "  None",
        "Total Expenses: £0.00",
        "",
        "Quote Total: £2,640.00 (GBP, excluding tax)",
      ].join("\n"),
    );
  });

  it("uses the chosen currency's symbol and code (S-6.4)", () => {
    const text = evaluateQuote(setCurrency(workedExample(), "EUR")).copyText!;
    expect(text).toContain("Hourly Rate: €60.00/h");
    expect(text).toContain("  Travel: €150.00");
    expect(text.split("\n").at(-1)).toBe("Quote Total: €3,090.00 (EUR, excluding tax)");
    expect(evaluateQuote(setCurrency(workedExample(), "CAD")).copyText!.split("\n").at(-1)).toBe(
      "Quote Total: CA$3,090.00 (CAD, excluding tax)",
    );
  });

  it("is not available while the Quote is incomplete, and returns once fixed (S-6.5, S-5.1)", () => {
    expect(evaluateQuote(createQuote()).copyText).toBeNull();
    const broken = updateExpense(workedExample(), "e1", { amount: "" });
    expect(evaluateQuote(broken).copyText).toBeNull();
    expect(evaluateQuote(updateExpense(broken, "e1", { amount: "150" })).copyText).toContain("$3,090.00");
    expect(evaluateQuote(updateTask(workedExample(), "t1", { name: "  " })).copyText).toBeNull();
  });

  it("shows names trimmed, in on-screen order, with the Contingency percentage (S-6.7)", () => {
    let quote = withExpenses(quoteWith("33.33", [["  Zeta  ", "1"], [" Alpha", "0.25"]]), [["  Hosting ", "12.5"]]);
    quote = setProjectName(setContingency(quote, "12.5"), "  Site  ");
    const lines = evaluateQuote(quote).copyText!.split("\n");
    expect(lines[0]).toBe("Quote: Site");
    expect(lines).toContain("  Zeta: 1 h");
    expect(lines.indexOf("  Zeta: 1 h")).toBeLessThan(lines.indexOf("  Alpha: 0.25 h"));
    expect(lines).toContain("  Hosting: $12.50");
    expect(lines).toContain("Contingency (12.5%): $5.21");
  });
});

describe("New Quote (S-7)", () => {
  it("clears the project entries, resets Contingency and keeps the rate and currency (S-7.6)", () => {
    const before = setContingency(setCurrency(setProjectName(workedExample(), "Website redesign"), "EUR"), "15");
    const after = startNewQuote(before);
    expect(after).toEqual({ ...createQuote(), hourlyRate: "60", currency: "EUR" });
    expect(after.projectName).toBe("");
    expect(after.tasks).toEqual([]);
    expect(after.expenses).toEqual([]);
    expect(after.contingency).toBe("10");
  });

  it("keeps an invalid Hourly Rate exactly as typed (*New Quote*)", () => {
    const after = startNewQuote(setHourlyRate(workedExample(), " 1,5 "));
    expect(after.hourlyRate).toBe(" 1,5 ");
    expect(evaluateQuote(after).hourlyRateError?.message).toBe("Use a dot for decimals, e.g. 1.5");
  });

  it("leaves the Quote it started from unchanged", () => {
    const before = workedExample();
    startNewQuote(before);
    expect(before).toEqual(workedExample());
  });
});

describe("Sample Quote", () => {
  it("is a complete, realistic project a first visit can explore: 8 Tasks, 3 Expenses, $8,057.50", () => {
    const quote = createSampleQuote();
    const result = evaluateQuote(quote);
    expect(quote.tasks).toHaveLength(8);
    expect(quote.expenses).toHaveLength(3);
    expect(result.isComplete).toBe(true);
    expect(result.attentionCount).toBe(0);
    expect(result.projectHeading).toBe("Bakery website redesign");
    expect(result.totalEstimatedHours).toBe("93 h");
    expect(result.hourlyRate).toBe("$75.00/h");
    expect(result.labourCost).toBe("$6,975.00");
    expect(result.contingency).toEqual({ label: "Contingency (10%)", amount: "$697.50" });
    expect(result.totalExpenses).toBe("$385.00");
    expect(result.quoteTotal).toBe("$8,057.50");
  });

  it("marks the Reminders it already contains as unavailable", () => {
    const result = evaluateQuote(createSampleQuote());
    const unavailable = (reminders: { label: string; isAvailable: boolean }[]) =>
      reminders.filter((reminder) => !reminder.isAvailable).map((reminder) => reminder.label);
    expect(unavailable(result.taskReminders)).toEqual(["Client Meetings"]);
    expect(unavailable(result.expenseReminders)).toEqual(["Stock Assets"]);
  });
});
