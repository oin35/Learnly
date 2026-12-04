/**
 * To-do & Notes: topics with steps, and short dated notes. Everything is one flat list of items so that two devices can
 * be merged item by item: for each id the most recent change wins, and a deleted item stays as a "deleted" marker so it
 * cannot come back from another device.
 */
export type ItemKind = "topic" | "step" | "note";

export interface Item {
  id: string;
  kind: ItemKind;
  /** The topic a step belongs to */
  parent?: string;
  text: string;
  /** Local date YYYY-MM-DD: a follow-up date (topic, step) or the note's date */
  date?: string;
  done?: boolean;
  /** A note moved to the archive: out of the way, but kept and searchable there */
  archived?: boolean;
  /** A highlighted (starred) note; archiving removes the star */
  starred?: boolean;
  /** When it was made (ms) */
  created: number;
  /** When it last changed (ms): the newest change wins when devices sync */
  t: number;
  del?: boolean;
}

export type Items = Record<string, Item>;

export function newId(now: number): string {
  return now.toString(36) + Math.random().toString(36).slice(2, 8);
}

const DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Turn untrusted data (storage, the sync server) into valid items; anything malformed is dropped. */
export function sanitizeItems(raw: unknown): Items {
  const out: Items = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [id, v] of Object.entries(raw as Record<string, unknown>)) {
    if (!v || typeof v !== "object") continue;
    const i = v as Partial<Item>;
    if (i.id !== id || !["topic", "step", "note"].includes(i.kind as string) || typeof i.text !== "string") continue;
    if (typeof i.created !== "number" || typeof i.t !== "number") continue;
    out[id] = {
      id,
      kind: i.kind as ItemKind,
      text: i.text.slice(0, 2000),
      created: i.created,
      t: i.t,
      ...(typeof i.parent === "string" ? { parent: i.parent } : {}),
      ...(typeof i.date === "string" && DATE.test(i.date) ? { date: i.date } : {}),
      ...(i.done === true ? { done: true } : {}),
      ...(i.archived === true ? { archived: true } : {}),
      ...(i.starred === true && i.archived !== true ? { starred: true } : {}),
      ...(i.del === true ? { del: true } : {}),
    };
  }
  return out;
}

/** For every item keep the most recent version; on a tie a deletion wins. */
export function mergeItems(a: Items, b: Items): Items {
  const out: Items = { ...b };
  for (const [id, x] of Object.entries(a)) {
    const y = out[id];
    if (!y || x.t > y.t || (x.t === y.t && x.del && !y.del)) out[id] = x;
  }
  return out;
}

/** Delete an item: a topic takes its steps with it. Notes linked to what is deleted stay, unlinked. */
export function deleteItem(items: Items, id: string, now: number): Items {
  const out = { ...items };
  const gone = new Set([id]);
  for (const it of Object.values(items)) if (it.kind === "step" && it.parent === id) gone.add(it.id);
  for (const it of Object.values(items)) {
    if (gone.has(it.id)) out[it.id] = { ...it, del: true, t: now };
    else if (it.kind === "note" && it.parent && gone.has(it.parent)) {
      const { parent: _p, ...rest } = it;
      out[it.id] = { ...rest, t: now };
    }
  }
  return out;
}

/** Notes linked to a topic or step, oldest first (the order they were written). */
export function notesOf(items: Items, id: string): Item[] {
  return live(items)
    .filter((i) => i.kind === "note" && i.parent === id && !i.archived)
    .sort((a, b) => a.created - b.created);
}

/** What a note is linked to, as text: "Closing Germany › Vodafone cancel", or null. */
export function linkLabel(items: Items, note: Item): string | null {
  const to = note.parent ? items[note.parent] : undefined;
  if (!to || to.del) return null;
  const topic = to.kind === "step" && to.parent ? items[to.parent] : undefined;
  return topic && !topic.del ? `${topic.text} › ${to.text}` : to.text;
}

/** A local date `days` after `from` (YYYY-MM-DD). */
export function addDays(from: string, days: number): string {
  const [y, m, d] = from.split("-").map(Number);
  return today(new Date(y, m - 1, d + days, 12).getTime());
}

export const live = (items: Items) => Object.values(items).filter((i) => !i.del);

export function stepsOf(items: Items, topicId: string): Item[] {
  return live(items)
    .filter((i) => i.kind === "step" && i.parent === topicId)
    .sort((a, b) => a.created - b.created);
}

/** A topic is done when it is ticked, or when it has steps and every one of them is ticked. */
export function topicDone(items: Items, topic: Item): boolean {
  if (topic.done) return true;
  const steps = stepsOf(items, topic.id);
  return steps.length > 0 && steps.every((s) => s.done);
}

/** Topics with a date first (soonest first), then the rest in the order they were made. */
export function sortTopics(topics: Item[]): Item[] {
  return [...topics].sort((a, b) => {
    if (a.date && b.date) return a.date < b.date ? -1 : a.date > b.date ? 1 : a.created - b.created;
    if (a.date) return -1;
    if (b.date) return 1;
    return a.created - b.created;
  });
}

/** Newest date first; on the same date the newest note first. */
export function sortNotes(notes: Item[]): Item[] {
  return [...notes].sort((a, b) => ((b.date ?? "") < (a.date ?? "") ? -1 : (b.date ?? "") > (a.date ?? "") ? 1 : b.created - a.created));
}

/** Tags in a text: #move, #stock, #ev-2026 (lowercase, without the #). */
export function tagsOf(text: string): string[] {
  return [...new Set([...text.matchAll(/(?:^|\s)#([\p{L}\p{N}_-]+)/gu)].map((m) => m[1].toLowerCase()))];
}

/** Every tag used anywhere, most used first. */
export function allTags(items: Items): string[] {
  const count = new Map<string, number>();
  for (const it of live(items)) for (const t of tagsOf(it.text)) count.set(t, (count.get(t) ?? 0) + 1);
  return [...count.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t]) => t);
}

/** Add a tag to a text being typed (once, separated by a space). */
export function addTag(text: string, tag: string): string {
  if (tagsOf(text).includes(tag)) return text;
  const t = text.replace(/\s+$/, "");
  return (t ? t + " " : "") + "#" + tag + " ";
}

/** Does an item match a search? Words must all appear; "#tag" must be one of its tags. */
export function matches(text: string, query: string): boolean {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const lower = text.toLowerCase();
  const tags = tagsOf(text);
  return words.every((w) => (w.startsWith("#") && w.length > 1 ? tags.includes(w.slice(1)) : lower.includes(w)));
}

/** Pieces of a text to display: plain text, tags (tappable) and values with a unit or currency, such as 4,806 m or €612.40 (in bold). */
export type Piece = { kind: "text" | "tag" | "value"; text: string };

const PIECES =
  /(#[\p{L}\p{N}_-]+)|((?:[€$£¥₺]\s?\d[\d.,]*\d|[€$£¥₺]\s?\d)|(?:\d(?:[\d.,]*\d)?\s?(?:%|[€$£¥₺]|km|m|cm|mm|kg|g|l|ml|h|min|EUR|USD|TRY|TL)(?![\p{L}\p{N}])))/gu;

export function pieces(text: string): Piece[] {
  const out: Piece[] = [];
  let last = 0;
  for (const m of text.matchAll(PIECES)) {
    const at = m.index ?? 0;
    // a tag only counts at the start or after a space
    if (m[1] && at > 0 && !/\s/.test(text[at - 1])) continue;
    if (at > last) out.push({ kind: "text", text: text.slice(last, at) });
    out.push({ kind: m[1] ? "tag" : "value", text: m[0] });
    last = at + m[0].length;
  }
  if (last < text.length) out.push({ kind: "text", text: text.slice(last) });
  return out;
}

/** Today as YYYY-MM-DD in local time. */
export function today(now: number = Date.now()): string {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export const isOverdue = (date: string | undefined, todayKey: string) => Boolean(date && date < todayKey);

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "12 Dec", with the year only when it is not this year: "3 Jan 2027". */
export function shortDate(date: string, todayKey: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]}${String(y) === todayKey.slice(0, 4) ? "" : " " + y}`;
}

/** A calendar file (.ics) with one all-day event, which the iPhone offers to add to Calendar. */
export function icsFor(title: string, date: string, now: number = Date.now()): string {
  const d = date.replace(/-/g, "");
  const next = new Date(Number(date.slice(0, 4)), Number(date.slice(5, 7)) - 1, Number(date.slice(8, 10)) + 1);
  const end = `${next.getFullYear()}${String(next.getMonth() + 1).padStart(2, "0")}${String(next.getDate()).padStart(2, "0")}`;
  const stamp = new Date(now).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Learnly//To-do//EN",
    "BEGIN:VEVENT",
    `UID:${d}-${Math.abs(hash(title))}@learnly`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${d}`,
    `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${esc(title)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

function hash(s: string): number {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0;
  return h;
}
