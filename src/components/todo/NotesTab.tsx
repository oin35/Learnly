import { useState } from "react";
import { useStore } from "../../lib/store";
import { addTag, allTags, live, matches, newId, shortDate, sortNotes, today, type Item } from "../../lib/todo";
import { ItemSheet } from "./ItemSheet";
import { Rich, TagChips } from "./parts";

export function NotesTab({ q, setQ }: { q: string; setQ: (q: string) => void }) {
  const { state, dispatch } = useStore();
  const [text, setText] = useState("");
  const [edit, setEdit] = useState<Item | null>(null);
  const todayKey = today();
  const notes = sortNotes(live(state.items).filter((i) => i.kind === "note")).filter((n) => matches(n.text, q));

  return (
    <div className="scroll">
      <div className="page">
        <input className="search" type="search" placeholder="Search…" aria-label="Search notes" value={q} onChange={(e) => setQ(e.target.value)} />
        <form
          className="note-new"
          onSubmit={(e) => {
            e.preventDefault();
            if (!text.trim()) return;
            const now = Date.now();
            dispatch({ type: "itemPut", item: { id: newId(now), kind: "note", text: text.trim(), date: today(now), created: now, t: now } });
            setText("");
          }}
        >
          <input className="search" placeholder="Write a note, then Enter" aria-label="New note" value={text} onChange={(e) => setText(e.target.value)} />
          <TagChips tags={allTags(state.items)} onPick={(g) => setText((x) => addTag(x, g))} />
        </form>

        {notes.length === 0 && <p className="muted empty-note">{q.trim() ? `No notes match “${q}”.` : "No notes yet. A fact, a price, a number: write it above and it gets today’s date."}</p>}

        <ul className="notes">
          {notes.map((n) => (
            <li className="note-row" key={n.id} role="button" tabIndex={0} onClick={() => setEdit(n)} onKeyDown={(e) => e.key === "Enter" && setEdit(n)}>
              <span className="note-date">{n.date ? shortDate(n.date, todayKey) : ""}</span>
              <span className="note-text">
                <Rich text={n.text} onTag={setQ} />
              </span>
            </li>
          ))}
        </ul>
      </div>
      {edit && <ItemSheet item={edit} onClose={() => setEdit(null)} />}
    </div>
  );
}
