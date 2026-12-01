import { describe, expect, it } from "vitest";
import { loadQuote, saveQuote, STORAGE_KEY, type QuoteStorage } from "./persistence";
import {
  addExpense,
  addTask,
  createQuote,
  createSampleQuote,
  setContingency,
  setCurrency,
  setHourlyRate,
  setProjectName,
  updateExpense,
  updateTask,
  type Quote,
} from "./quote";

/** An in-memory stand-in for the browser's local storage. */
function fakeStorage(initial: Record<string, string> = {}): QuoteStorage & { data: Record<string, string> } {
  const data = { ...initial };
  return {
    data,
    getItem: (key) => (key in data ? data[key] : null),
    setItem: (key, value) => {
      data[key] = value;
    },
  };
}

const throwing: QuoteStorage = {
  getItem: () => {
    throw new Error("SecurityError: access denied");
  },
  setItem: () => {
    throw new Error("SecurityError: access denied");
  },
};

function completeQuote(): Quote {
  let quote = setProjectName(setCurrency(createQuote(), "EUR"), "Website redesign");
  quote = setContingency(setHourlyRate(quote, "60"), "12.5");
  quote = updateTask(addTask(quote, "t1"), "t1", { name: "Discovery call", hours: "2" });
  quote = updateTask(addTask(quote, "t2"), "t2", { name: "Homepage design", hours: "38" });
  quote = updateExpense(addExpense(quote, "e1"), "e1", { name: "Travel", amount: "150" });
  return quote;
}

describe("Persistence", () => {
  it("starts with the sample Quote when nothing is saved (a first visit)", () => {
    expect(loadQuote(fakeStorage())).toEqual({ quote: createSampleQuote(), isSaving: true });
  });

  it("round-trips a complete Quote", () => {
    const storage = fakeStorage();
    expect(saveQuote(storage, completeQuote())).toBe(true);
    expect(loadQuote(storage)).toEqual({ quote: completeQuote(), isSaving: true });
  });

  it("round-trips an incomplete Quote with empty and invalid values kept exactly (S-7.1)", () => {
    let quote = setHourlyRate(createQuote(), " 10000.01 ");
    quote = setContingency(quote, "");
    quote = setProjectName(quote, "  ");
    quote = updateTask(addTask(quote, "t1"), "t1", { name: "", hours: "1,5" });
    quote = addExpense(quote, "e1");
    quote = updateExpense(addExpense(quote, "e2"), "e2", { name: "  Travel ", amount: "-3" });
    const storage = fakeStorage();
    saveQuote(storage, quote);
    expect(loadQuote(storage).quote).toEqual(quote);
  });

  it("saves under one versioned key, replacing the previous Quote", () => {
    const storage = fakeStorage();
    saveQuote(storage, completeQuote());
    saveQuote(storage, createQuote());
    expect(Object.keys(storage.data)).toEqual([STORAGE_KEY]);
    expect(STORAGE_KEY).toMatch(/v1/);
    expect(loadQuote(storage).quote).toEqual(createQuote());
  });

  it.each([
    ["not JSON", "{not json"],
    ["JSON null", "null"],
    ["an array", "[]"],
    ["a number", "42"],
  ])("starts blank without crashing when the data is unreadable: %s (S-7.2)", (_, raw) => {
    expect(loadQuote(fakeStorage({ [STORAGE_KEY]: raw }))).toEqual({ quote: createQuote(), isSaving: true });
  });

  it.each([
    ["a missing field", { ...completeQuote(), hourlyRate: undefined }],
    ["a number instead of a string", { ...completeQuote(), contingency: 10 }],
    ["tasks that aren't a list", { ...completeQuote(), tasks: "none" }],
    ["a Task missing its hours", { ...completeQuote(), tasks: [{ id: "t1", name: "Design" }] }],
    ["an Expense with a numeric amount", { ...completeQuote(), expenses: [{ id: "e1", name: "Travel", amount: 150 }] }],
    ["duplicate entry ids", { ...completeQuote(), tasks: [completeQuote().tasks[0], completeQuote().tasks[0]] }],
  ])("starts blank when the data isn't the expected shape: %s (S-7.2)", (_, saved) => {
    const storage = fakeStorage({ [STORAGE_KEY]: JSON.stringify(saved) });
    expect(loadQuote(storage)).toEqual({ quote: createQuote(), isSaving: true });
  });

  it("falls back to USD for a saved currency outside the five allowed, keeping the rest", () => {
    const storage = fakeStorage({ [STORAGE_KEY]: JSON.stringify({ ...completeQuote(), currency: "JPY" }) });
    expect(loadQuote(storage).quote).toEqual(setCurrency(completeQuote(), "USD"));
  });

  it("starts with the sample Quote and reports not saving when storage throws on read (S-7.3)", () => {
    expect(loadQuote(throwing)).toEqual({ quote: createSampleQuote(), isSaving: false });
  });

  it("starts with the sample Quote and reports not saving when there is no storage at all (S-7.3)", () => {
    expect(loadQuote(null)).toEqual({ quote: createSampleQuote(), isSaving: false });
    expect(saveQuote(null, completeQuote())).toBe(false);
  });

  it("reports not saving, without throwing, when storage throws on write (S-7.3)", () => {
    const readOnly: QuoteStorage = { getItem: () => null, setItem: throwing.setItem };
    expect(() => saveQuote(readOnly, completeQuote())).not.toThrow();
    expect(saveQuote(readOnly, completeQuote())).toBe(false);
  });
});
