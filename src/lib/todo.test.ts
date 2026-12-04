import { describe, expect, it } from "vitest";
import { initialState, reducer, sanitize } from "./state";
import { mergeStates } from "./sync";
import {
  addDays, addTag, allTags, icsFor, linkLabel, notesOf, isOverdue, matches, mergeItems, pieces, sanitizeItems, shortDate, sortNotes, sortTopics, stepsOf, tagsOf, topicDone,
  type Item, type Items,
} from "./todo";
import { buildEnQuiz } from "./enquiz";
import { englishWords } from "../data/english";

const item = (id: string, kind: Item["kind"], t: number, extra: Partial<Item> = {}): Item => ({ id, kind, text: id, created: t, t, ...extra });
const put = (s = initialState, i: Item) => reducer(s, { type: "itemPut", item: i });

describe("to-do & notes: syncing two devices", () => {
  it("keeps both devices' new items", () => {
    const a = put(undefined, item("a", "note", 1));
    const b = put(undefined, item("b", "note", 2));
    expect(Object.keys(mergeStates(a, b).items).sort()).toEqual(["a", "b"]);
  });

  it("takes the most recent change of the same item, from either side", () => {
    const old = item("x", "step", 1, { text: "old" });
    const ticked = { ...old, done: true, t: 5 };
    const renamed = { ...old, text: "new", t: 3 };
    expect(mergeItems({ x: ticked }, { x: renamed }).x).toEqual(ticked);
    expect(mergeItems({ x: renamed }, { x: ticked }).x).toEqual(ticked);
  });

  it("does not bring a deleted item back from the other device", () => {
    let a = put(undefined, item("topic", "topic", 1));
    a = put(a, item("step", "step", 1, { parent: "topic" }));
    const b = a; // the other device still has both
    a = reducer(a, { type: "itemDelete", id: "topic", now: 9 });
    const m = mergeStates(b, a);
    expect(m.items.topic.del).toBe(true);
    expect(m.items.step.del).toBe(true); // a topic takes its steps with it
    expect(stepsOf(m.items, "topic")).toEqual([]);
  });

  it("deleting a to-do keeps its notes, unlinked", () => {
    let s = put(undefined, item("t", "topic", 1, { text: "Closing Germany" }));
    s = put(s, item("s", "step", 2, { parent: "t", text: "Vodafone cancel" }));
    s = put(s, item("n", "note", 3, { parent: "s", text: "contract 12345" }));
    expect(notesOf(s.items, "s").map((n) => n.id)).toEqual(["n"]);
    expect(linkLabel(s.items, s.items.n)).toBe("Closing Germany › Vodafone cancel");
    s = reducer(s, { type: "itemDelete", id: "t", now: 9 });
    expect(s.items.s.del).toBe(true);
    expect(s.items.n.del).toBeUndefined();
    expect(s.items.n.parent).toBeUndefined();
    expect(linkLabel(s.items, s.items.n)).toBeNull();
  });

  it("survives a round trip through storage, and drops malformed items", () => {
    const s = put(undefined, item("n1", "note", 1, { date: "2026-12-04" }));
    const back = sanitize(JSON.parse(JSON.stringify(s)));
    expect(back?.items.n1).toEqual(s.items.n1);
    const bad = sanitizeItems({ a: { id: "b", kind: "note", text: "x", created: 1, t: 1 }, c: { id: "c", kind: "song", text: "x", created: 1, t: 1 }, d: null });
    expect(bad).toEqual({});
  });

  it("older saved progress without to-dos or English words still loads", () => {
    const s = sanitize({ v: 1, saved: ["s1"] });
    expect(s?.items).toEqual({});
    expect(s?.en).toEqual({ vocab: {}, passed: [] });
  });

  it("resetting the Dutch class keeps to-dos, notes and English words", () => {
    let s = put(undefined, item("n", "note", 1));
    s = reducer(s, { type: "enSave", id: "remedy", now: 1 });
    s = reducer(s, { type: "reset" });
    expect(s.items.n).toBeDefined();
    expect(s.en.vocab.remedy).toBeDefined();
  });
});

describe("to-do & notes: rules", () => {
  it("a topic with steps is done when every step is done; without steps when it is ticked", () => {
    let items: Items = { t: item("t", "topic", 1), s1: item("s1", "step", 2, { parent: "t", done: true }), s2: item("s2", "step", 3, { parent: "t" }) };
    expect(topicDone(items, items.t)).toBe(false);
    items = { ...items, s2: { ...items.s2, done: true } };
    expect(topicDone(items, items.t)).toBe(true);
    expect(topicDone({}, item("u", "topic", 1, { done: true }))).toBe(true);
  });

  it("sorts topics by date first, notes newest first", () => {
    const ts = sortTopics([item("none", "topic", 1), item("late", "topic", 2, { date: "2026-12-20" }), item("soon", "topic", 3, { date: "2026-12-05" })]);
    expect(ts.map((t) => t.id)).toEqual(["soon", "late", "none"]);
    const ns = sortNotes([item("a", "note", 1, { date: "2026-11-01" }), item("b", "note", 2, { date: "2026-12-01" }), item("c", "note", 3, { date: "2026-12-01" })]);
    expect(ns.map((n) => n.id)).toEqual(["c", "b", "a"]);
  });

  it("finds tags, adds them once, and searches by word or #tag", () => {
    expect(tagsOf("Move #move and #Tax, not mail@x#y")).toEqual(["move", "tax"]);
    expect(addTag("Pack boxes", "move")).toBe("Pack boxes #move ");
    expect(addTag("Pack #move", "move")).toBe("Pack #move");
    expect(matches("ASML closed at €612 #stock", "asml #stock")).toBe(true);
    expect(matches("ASML closed at €612 #stock", "#travel")).toBe(false);
    const items: Items = { a: item("a", "note", 1, { text: "x #stock" }), b: item("b", "note", 1, { text: "y #stock #nl" }), c: item("c", "note", 1, { text: "#nl", del: true }) };
    expect(allTags(items)).toEqual(["stock", "nl"]);
  });

  it("shows values with a unit or currency in bold, but not plain years", () => {
    const p = pieces("Mont Blanc: 4,806 m (2023), ASML €612.40 #stock");
    expect(p.filter((x) => x.kind === "value").map((x) => x.text)).toEqual(["4,806 m", "€612.40"]);
    expect(p.filter((x) => x.kind === "tag").map((x) => x.text)).toEqual(["#stock"]);
    expect(p.map((x) => x.text).join("")).toBe("Mont Blanc: 4,806 m (2023), ASML €612.40 #stock");
  });

  it("dates: overdue, short labels and a calendar file", () => {
    expect(addDays("2026-12-28", 7)).toBe("2027-01-04");
    expect(isOverdue("2026-12-03", "2026-12-04")).toBe(true);
    expect(isOverdue("2026-12-04", "2026-12-04")).toBe(false);
    expect(shortDate("2026-12-12", "2026-12-04")).toBe("12 Dec");
    expect(shortDate("2027-01-03", "2026-12-04")).toBe("3 Jan 2027");
    const ics = icsFor("Pack, the kitchen", "2026-12-31");
    expect(ics).toContain("DTSTART;VALUE=DATE:20261231");
    expect(ics).toContain("DTEND;VALUE=DATE:20270101");
    expect(ics).toContain("SUMMARY:Pack\\, the kitchen");
  });
});

describe("English words", () => {
  it("every word has a meaning, a Turkish meaning and two examples that use the word", () => {
    const ids = englishWords.map((w) => w.word);
    expect(new Set(ids).size).toBe(ids.length);
    for (const w of englishWords) {
      expect(w.word, w.word).toBe(w.word.toLowerCase().trim());
      expect(w.en.length, w.word).toBeGreaterThan(5);
      expect(w.tr.trim().length, w.word).toBeGreaterThan(1);
      expect(w.examples, w.word).toHaveLength(2);
      for (const e of w.examples) expect(e.toLowerCase(), `${w.word}: ${e}`).toContain(w.word);
      expect(new Set(w.examples).size, w.word).toBe(2);
    }
  });

  it("the quiz has three different options with the right one among them", () => {
    for (const w of englishWords) {
      for (const dir of ["word-meaning", "meaning-word"] as const) {
        const q = buildEnQuiz(w, dir);
        expect(new Set(q.options).size).toBe(3);
        expect(q.options[q.answer]).toBe(dir === "word-meaning" ? w.en : w.word);
      }
    }
  });

  it("saving, passing and reviewing English words; merging two devices keeps both", () => {
    let a = reducer(initialState, { type: "enSave", id: "remedy", now: 1 });
    a = reducer(a, { type: "enPass", id: "remedy", now: 1 });
    a = reducer(a, { type: "enReview", id: "remedy", correct: true, now: 2 });
    expect(a.en.vocab.remedy.box).toBe(1);
    const b = reducer(initialState, { type: "enSave", id: "candid", now: 1 });
    const m = mergeStates(a, b);
    expect(Object.keys(m.en.vocab).sort()).toEqual(["candid", "remedy"]);
    expect(m.en.vocab.remedy.box).toBe(1);
    expect(m.en.passed).toEqual(["remedy"]);
  });
});
