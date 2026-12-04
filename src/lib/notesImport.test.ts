import { describe, expect, it } from "vitest";
import { applyChanges, findTarget, overview } from "./notesImport";
import { notesOf, stepsOf, type Item, type Items } from "./todo";

const it_ = (id: string, kind: Item["kind"], text: string, extra: Partial<Item> = {}): Item => ({ id, kind, text, created: 1, t: 1, ...extra });
const base: Items = {
  t1: it_("t1", "topic", "Closing Germany"),
  s1: it_("s1", "step", "Vodafone cancel", { parent: "t1" }),
  s2: it_("s2", "step", "Örag cancel", { parent: "t1" }),
  old: it_("old", "topic", "Vodafone old", { del: true }),
};
const NOW = new Date(2026, 11, 4, 12).getTime();

describe("adding notes and to-dos from the notes chat", () => {
  it("adds a note linked to a step found by part of its text, dated today", () => {
    const { items, added } = applyChanges(base, { notes: [{ text: "Customer no. 88-1234", link: "vodafone" }] }, NOW);
    const [n] = notesOf(items, "s1");
    expect(n.text).toBe("Customer no. 88-1234");
    expect(n.date).toBe("2026-12-04");
    expect(added[0]).toContain("→ “Vodafone cancel”");
  });

  it("adds topics with steps, and steps to an existing topic, in the given order", () => {
    const { items } = applyChanges(
      base,
      { topics: [{ text: "Tax return", date: "2027-03-01", steps: [{ text: "Collect receipts" }, { text: "File online", date: "2027-02-20" }] }], steps: [{ topic: "closing", text: "Deregister address" }] },
      NOW,
    );
    const tax = Object.values(items).find((i) => i.text === "Tax return")!;
    expect(tax.date).toBe("2027-03-01");
    expect(stepsOf(items, tax.id).map((s) => s.text)).toEqual(["Collect receipts", "File online"]);
    expect(stepsOf(items, "t1").map((s) => s.text)).toContain("Deregister address");
  });

  it("refuses unclear links, unknown links and bad dates, and leaves the data alone", () => {
    expect(() => applyChanges(base, { notes: [{ text: "x", link: "cancel" }] })).toThrow(/more than one/);
    expect(() => applyChanges(base, { notes: [{ text: "x", link: "nothing like this" }] })).toThrow(/No topic or step/);
    expect(() => applyChanges(base, { notes: [{ text: "x", date: "4 Dec" }] })).toThrow(/not a date/);
    expect(() => applyChanges(base, { notes: [{ text: "  " }] })).toThrow(/empty/);
    expect(Object.keys(base)).toHaveLength(4);
  });

  it("never matches deleted items, and ids always work", () => {
    expect(findTarget(base, "s2").text).toBe("Örag cancel");
    expect(() => findTarget(base, "Vodafone old")).toThrow();
  });

  it("gives an overview of what is open", () => {
    const o = overview(base);
    expect(o).toContain("Closing Germany");
    expect(o).toContain("[ ] Vodafone cancel");
    expect(o).not.toContain("Vodafone old");
  });
});
