import type { VocabCard } from "../types";
import { newCard, schedule, type SrsCard } from "./srs";
import { deleteItem, sanitizeItems, type Item, type Items } from "./todo";

/** A saved English word (the word itself is the id). */
export interface EnCard extends SrsCard {
  id: string;
}

export interface AppState {
  v: 1;
  /** Liked & saved story ids, newest first */
  saved: string[];
  skipped: string[];
  vocab: Record<string, VocabCard>;
  /** Local dates (YYYY-MM-DD) on which the learner did something */
  days: string[];
  quiz: Record<string, { score: number; total: number }>;
  pillsSeen: string[];
  /** Stories finished: the comprehension check completed, or liked after reading */
  read: string[];
  /** Grammar pills starred as favorites */
  favPills: string[];
  /** The level the reader chose to start from (see lib/deck.ts rankOf); 0 = from the very first story */
  startRank: number;
  /** Saved stories that are back in the reading deck, because the reader rolled back to their level */
  again: string[];
  /** English words: saved words, and the words already shown (saved or passed with Next) */
  en: { vocab: Record<string, EnCard>; passed: string[] };
  /** To-do & Notes (see lib/todo.ts) */
  items: Items;
}

export const initialState: AppState = {
  v: 1,
  saved: [],
  skipped: [],
  vocab: {},
  days: [],
  quiz: {},
  pillsSeen: [],
  read: [],
  favPills: [],
  startRank: 0,
  again: [],
  en: { vocab: {}, passed: [] },
  items: {},
};

export type WordInput = Parameters<typeof newCard>[0];

export type Action =
  | { type: "like"; id: string; now: number }
  | { type: "skip"; id: string; now: number }
  | { type: "unsave"; id: string }
  | { type: "resetSkipped" }
  | { type: "addWord"; word: WordInput; now: number }
  | { type: "removeWord"; id: string }
  | { type: "review"; id: string; correct: boolean; now: number }
  | { type: "quiz"; id: string; score: number; total: number; now: number }
  | { type: "pillSeen"; id: string }
  | { type: "markRead"; id: string; now: number }
  | { type: "toggleFavPill"; id: string }
  /** Choose the level to read at. `unskip`: skipped stories that come back into the deck; `again`: saved stories that do */
  | { type: "setStartRank"; rank: number; unskip?: string[]; again?: string[] }
  | { type: "enSave"; id: string; now: number }
  | { type: "enUnsave"; id: string }
  | { type: "enPass"; id: string; now: number }
  | { type: "enRestart" }
  | { type: "enReview"; id: string; correct: boolean; now: number }
  /** Add or change a to-do topic, step or note (the caller sets `t` to now) */
  | { type: "itemPut"; item: Item }
  | { type: "itemDelete"; id: string; now: number }
  | { type: "replace"; state: AppState }
  | { type: "reset" };

export function dayKey(ms: number): string {
  const d = new Date(ms);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function withDay(days: string[], now: number): string[] {
  const k = dayKey(now);
  return days.includes(k) ? days : [...days, k];
}

const without = (list: string[], id: string) => list.filter((x) => x !== id);

export function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "like":
      return {
        ...state,
        // a story that is read again keeps its place in Saved
        saved: state.saved.includes(action.id) ? state.saved : [action.id, ...state.saved],
        skipped: without(state.skipped, action.id),
        again: without(state.again, action.id),
        read: state.read.includes(action.id) ? state.read : [...state.read, action.id],
        days: withDay(state.days, action.now),
      };
    case "skip":
      return {
        ...state,
        skipped: state.saved.includes(action.id) ? state.skipped : [...without(state.skipped, action.id), action.id],
        again: without(state.again, action.id), // passing over a saved story leaves it saved
        days: withDay(state.days, action.now),
      };
    case "unsave":
      return { ...state, saved: without(state.saved, action.id), again: without(state.again, action.id) };
    case "resetSkipped":
      return { ...state, skipped: [] };
    case "addWord": {
      if (state.vocab[action.word.id]) return state;
      return {
        ...state,
        vocab: { ...state.vocab, [action.word.id]: newCard(action.word, action.now) },
        days: withDay(state.days, action.now),
      };
    }
    case "removeWord": {
      const { [action.id]: _removed, ...rest } = state.vocab;
      return { ...state, vocab: rest };
    }
    case "review": {
      const card = state.vocab[action.id];
      if (!card) return state;
      return {
        ...state,
        vocab: { ...state.vocab, [card.id]: schedule(card, action.correct, action.now) },
        days: withDay(state.days, action.now),
      };
    }
    case "quiz": {
      const prev = state.quiz[action.id];
      // Keep the best score
      const best = !prev || action.score >= prev.score ? { score: action.score, total: action.total } : prev;
      return { ...state, quiz: { ...state.quiz, [action.id]: best }, days: withDay(state.days, action.now) };
    }
    case "markRead":
      return {
        ...state,
        read: state.read.includes(action.id) ? state.read : [...state.read, action.id],
        days: withDay(state.days, action.now),
      };
    case "toggleFavPill":
      return {
        ...state,
        favPills: state.favPills.includes(action.id) ? without(state.favPills, action.id) : [...state.favPills, action.id],
      };
    case "pillSeen":
      return state.pillsSeen.includes(action.id) ? state : { ...state, pillsSeen: [...state.pillsSeen, action.id] };
    case "setStartRank": {
      const back = action.unskip ?? [];
      const again = (action.again ?? []).filter((id) => state.saved.includes(id));
      const skipped = state.skipped.filter((id) => !back.includes(id));
      const same = state.startRank === action.rank && skipped.length === state.skipped.length && again.join() === state.again.join();
      return same ? state : { ...state, startRank: action.rank, skipped, again };
    }
    case "enSave": {
      if (state.en.vocab[action.id]) return state;
      const card: EnCard = { id: action.id, addedAt: action.now, box: 0, due: action.now, seen: 0, correct: 0 };
      return {
        ...state,
        en: { ...state.en, vocab: { ...state.en.vocab, [action.id]: card } },
        days: withDay(state.days, action.now),
      };
    }
    case "enUnsave": {
      const { [action.id]: _removed, ...rest } = state.en.vocab;
      return { ...state, en: { ...state.en, vocab: rest } };
    }
    case "enPass":
      return state.en.passed.includes(action.id)
        ? state
        : { ...state, en: { ...state.en, passed: [...state.en.passed, action.id] }, days: withDay(state.days, action.now) };
    case "enRestart":
      return { ...state, en: { ...state.en, passed: [] } };
    case "enReview": {
      const card = state.en.vocab[action.id];
      if (!card) return state;
      return {
        ...state,
        en: { ...state.en, vocab: { ...state.en.vocab, [card.id]: schedule(card, action.correct, action.now) } },
        days: withDay(state.days, action.now),
      };
    }
    case "itemPut":
      return { ...state, items: { ...state.items, [action.item.id]: action.item } };
    case "itemDelete":
      return { ...state, items: deleteItem(state.items, action.id, action.now) };
    case "replace":
      return action.state;
    case "reset":
      // "Reset progress" in the Dutch class resets the Dutch class only: English words, to-dos and notes stay
      return { ...initialState, en: state.en, items: state.items };
  }
}

/** Consecutive days of activity ending today (or yesterday, so the streak survives until tonight). */
export function streak(days: string[], now: number): number {
  const set = new Set(days);
  const d = new Date(now);
  d.setHours(12, 0, 0, 0);
  if (!set.has(dayKey(d.getTime()))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(dayKey(d.getTime()))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

const KEY = "learnly:v1";

type KV = Pick<Storage, "getItem" | "setItem">;

function defaultStorage(): KV | null {
  try {
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    return null; // blocked (private mode, sandboxed iframe, …)
  }
}

/** Turn untrusted data (browser storage, the sync server) into a valid state, or null if it is not ours. */
export function sanitize(raw: unknown): AppState | null {
  if (!raw || typeof raw !== "object") return null;
  const p = raw as Partial<AppState>;
  if (p.v !== 1) return null;
  const list = (x: unknown): string[] => (Array.isArray(x) ? x.filter((i): i is string => typeof i === "string") : []);
  const saved = list(p.saved);
  return {
    ...initialState,
    saved,
    skipped: list(p.skipped),
    vocab: p.vocab && typeof p.vocab === "object" ? p.vocab : {},
    days: list(p.days),
    quiz: p.quiz && typeof p.quiz === "object" ? p.quiz : {},
    pillsSeen: list(p.pillsSeen),
    // every saved story counts as read, including ones saved before `read` existed
    read: [...new Set([...list(p.read), ...saved])],
    favPills: list(p.favPills),
    again: list(p.again).filter((id) => saved.includes(id)),
    startRank: typeof p.startRank === "number" && Number.isFinite(p.startRank) && p.startRank >= 0 && p.startRank <= 20 ? p.startRank : 0,
    en: sanitizeEn(p.en),
    items: sanitizeItems(p.items),
  };
}

function sanitizeEn(raw: unknown): AppState["en"] {
  const e = (raw && typeof raw === "object" ? raw : {}) as Partial<AppState["en"]>;
  const vocab: Record<string, EnCard> = {};
  if (e.vocab && typeof e.vocab === "object") {
    for (const [id, c] of Object.entries(e.vocab)) {
      const k = c as Partial<EnCard> | null;
      if (k && k.id === id && [k.addedAt, k.box, k.due, k.seen, k.correct].every((n) => typeof n === "number")) vocab[id] = k as EnCard;
    }
  }
  const passed = Array.isArray(e.passed) ? e.passed.filter((x): x is string => typeof x === "string") : [];
  return { vocab, passed };
}

export function loadState(storage: KV | null = defaultStorage()): AppState {
  try {
    const raw = storage?.getItem(KEY);
    return (raw ? sanitize(JSON.parse(raw)) : null) ?? initialState;
  } catch {
    return initialState;
  }
}

export function saveState(state: AppState, storage: KV | null = defaultStorage()): void {
  try {
    storage?.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage full or unavailable: the app still works for this session */
  }
}
