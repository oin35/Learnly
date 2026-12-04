/**
 * Adding notes and to-dos from outside the app (the notes chat, see docs/NOTES-CHAT.md). The chat writes a small JSON
 * file of changes; scripts/notes.ts fetches the synced data, applies the changes with `applyChanges` and saves it back.
 * Nothing here deletes or rewrites existing items: it only adds topics, steps and notes.
 */
import { live, newId, stepsOf, today, type Item, type Items } from "./todo";

export interface Changes {
  /** New notes. `link`: the topic or step they belong to (its text, part of its text, or its id) */
  notes?: { text: string; date?: string; link?: string }[];
  /** New topics, each with optional steps */
  topics?: { text: string; date?: string; steps?: { text: string; date?: string }[] }[];
  /** New steps for an existing topic (`topic`: its text, part of its text, or its id) */
  steps?: { topic: string; text: string; date?: string }[];
}

const DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Find one open topic or step by id, exact text or (unique) part of its text. */
export function findTarget(items: Items, query: string, kinds: Item["kind"][] = ["topic", "step"]): Item {
  const pool = live(items).filter((i) => kinds.includes(i.kind));
  const byId = pool.find((i) => i.id === query);
  if (byId) return byId;
  const q = query.trim().toLowerCase();
  const exact = pool.filter((i) => i.text.trim().toLowerCase() === q);
  if (exact.length === 1) return exact[0];
  const part = exact.length ? exact : pool.filter((i) => i.text.toLowerCase().includes(q));
  if (part.length === 1) return part[0];
  if (part.length === 0) throw new Error(`No ${kinds.join(" or ")} matches “${query}”.`);
  throw new Error(`“${query}” matches more than one: ${part.map((i) => `“${i.text}” (${i.id})`).join(", ")}. Use the id.`);
}

/** Apply the changes; returns the new items and a readable list of what was added. Throws (changing nothing) on a problem. */
export function applyChanges(items: Items, changes: Changes, now: number = Date.now()): { items: Items; added: string[] } {
  const out: Items = { ...items };
  const added: string[] = [];
  let n = 0;
  const make = (kind: Item["kind"], text: string, date?: string, parent?: string): Item => {
    const t = text.trim();
    if (!t) throw new Error(`An empty ${kind} cannot be added.`);
    if (date !== undefined && date !== "" && !DATE.test(date)) throw new Error(`“${date}” is not a date (YYYY-MM-DD).`);
    const at = now + n++; // keeps the order they were given in
    const it: Item = { id: newId(at), kind, text: t, created: at, t: at, ...(date ? { date } : {}), ...(parent ? { parent } : {}) };
    out[it.id] = it;
    return it;
  };

  for (const tp of changes.topics ?? []) {
    const topic = make("topic", tp.text, tp.date);
    added.push(`topic “${topic.text}”${topic.date ? ` (${topic.date})` : ""}`);
    for (const s of tp.steps ?? []) {
      const step = make("step", s.text, s.date, topic.id);
      added.push(`  step “${step.text}”${step.date ? ` (${step.date})` : ""}`);
    }
  }
  for (const s of changes.steps ?? []) {
    const topic = findTarget(out, s.topic, ["topic"]);
    const step = make("step", s.text, s.date, topic.id);
    added.push(`step “${step.text}”${step.date ? ` (${step.date})` : ""} in “${topic.text}”`);
  }
  for (const nt of changes.notes ?? []) {
    const to = nt.link ? findTarget(out, nt.link) : undefined;
    const note = make("note", nt.text, nt.date || today(now), to?.id);
    added.push(`note “${note.text}” (${note.date})${to ? ` → “${to.text}”` : ""}`);
  }
  return { items: out, added };
}

/** A readable overview of what is open, for choosing links and avoiding duplicates. */
export function overview(items: Items, recentNotes = 15): string {
  const lines: string[] = [];
  const topics = live(items).filter((i) => i.kind === "topic").sort((a, b) => a.created - b.created);
  lines.push(topics.length ? "Topics:" : "No topics yet.");
  for (const t of topics) {
    lines.push(`- ${t.text}${t.date ? ` [${t.date}]` : ""}${t.done ? " (done)" : ""}  (${t.id})`);
    for (const s of stepsOf(items, t.id)) lines.push(`    - ${s.done ? "[x]" : "[ ]"} ${s.text}${s.date ? ` [${s.date}]` : ""}  (${s.id})`);
  }
  const notes = live(items)
    .filter((i) => i.kind === "note")
    .sort((a, b) => b.created - a.created)
    .slice(0, recentNotes);
  lines.push(notes.length ? `Latest ${notes.length} notes:` : "No notes yet.");
  for (const nt of notes) lines.push(`- ${nt.date ?? ""} ${nt.text}${nt.parent && items[nt.parent] && !items[nt.parent].del ? `  → ${items[nt.parent].text}` : ""}`);
  return lines.join("\n");
}
