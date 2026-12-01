/**
 * The Persistence module: keeps the current Quote, exactly as typed, in the browser's
 * local storage. The storage is passed in, so tests use a fake. Nothing here throws to
 * the caller: unreadable or wrong-shaped data starts a blank Quote, and blocked storage
 * is reported as "not saving".
 */

import { createQuote, createSampleQuote, isCurrencyCode, type Expense, type Quote, type Task } from "./quote";

/** The part of the Web Storage API this module uses. */
export interface QuoteStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/** One versioned key; only the current Quote is kept, with no history. */
export const STORAGE_KEY = "freelance-quote-calculator:quote:v1";

export interface LoadResult {
  /** The saved Quote, or a blank one when nothing usable was saved. */
  quote: Quote;
  /** False when the storage is missing or can't be read, so progress won't be kept. */
  isSaving: boolean;
}

export function loadQuote(storage: QuoteStorage | null): LoadResult {
  // Nothing saved (a first visit, or storage blocked): start with the sample Quote.
  if (storage === null) return { quote: createSampleQuote(), isSaving: false };
  let raw: string | null;
  try {
    raw = storage.getItem(STORAGE_KEY);
  } catch {
    return { quote: createSampleQuote(), isSaving: false };
  }
  if (raw === null) return { quote: createSampleQuote(), isSaving: true };
  // Damaged or unreadable data starts a blank Quote (S-7.2).
  return { quote: parseSavedQuote(raw) ?? createQuote(), isSaving: true };
}

/** Saves the Quote. Returns false, without throwing, when it can't be saved. */
export function saveQuote(storage: QuoteStorage | null, quote: Quote): boolean {
  if (storage === null) return false;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(quote));
    return true;
  } catch {
    return false;
  }
}

/**
 * The browser's local storage, or null when the browser blocks even looking it up
 * (some privacy settings throw on access).
 */
export function browserStorage(): QuoteStorage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Internals: reading saved data defensively
// ---------------------------------------------------------------------------

/** The saved Quote, or null when the data is unreadable or not the expected shape. */
function parseSavedQuote(raw: string): Quote | null {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!isRecord(data)) return null;
  const { projectName, currency, hourlyRate, contingency, tasks, expenses } = data;
  if (typeof projectName !== "string" || typeof hourlyRate !== "string" || typeof contingency !== "string") {
    return null;
  }
  if (!Array.isArray(tasks) || !tasks.every(isTask)) return null;
  if (!Array.isArray(expenses) || !expenses.every(isExpense)) return null;
  const ids = [...tasks, ...expenses].map((entry) => entry.id);
  if (new Set(ids).size !== ids.length) return null;

  return {
    projectName,
    // A currency outside the five allowed falls back to USD; the rest is kept.
    currency: isCurrencyCode(currency) ? currency : "USD",
    hourlyRate,
    tasks: tasks.map(({ id, name, hours }) => ({ id, name, hours })),
    expenses: expenses.map(({ id, name, amount }) => ({ id, name, amount })),
    contingency,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isTask(value: unknown): value is Task {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.hours === "string"
  );
}

function isExpense(value: unknown): value is Expense {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.amount === "string"
  );
}
