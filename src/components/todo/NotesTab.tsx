import { useState } from "react";
import { useStore } from "../../lib/store";
import { allTags, linkLabel, live, matches, newId, shortDate, sortNotes, today, type Item } from "../../lib/todo";
import { ItemSheet } from "./ItemSheet";
import { AddBar, Rich } from "./parts";

export function NotesTab({ q, setQ }: { q: string; setQ: (q: string) => void }) {
  const { state, dispatch } = useStore();
  const [edit, setEdit] = useState<Item | null>(null);
  const todayKey = today();
  const notes = sortNotes(live(state.items).filter((i) => i.kind === "note")).filter(
    (n) => matches(n.text, q) || matches(linkLabel(state.items, n) ?? "", q),
  );

  return (
    <div className="scroll">
      <div className="page">
        <input className="search" type="search" placeholder="Search…" aria-label="Search notes" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="note-new">
          <AddBar
            multiline
            placeholder="Write a note"
            label="New note"
            tags={allTags(state.items)}
            onAdd={(text) => {
              const now = Date.now();
              dispatch({ type: "itemPut", item: { id: newId(now), kind: "note", text, date: today(now), created: now, t: now } });
            }}
          />
        </div>

        {notes.length === 0 && (
          <p className="muted empty-note">
            {q.trim() ? `No notes match “${q}”.` : "No notes yet. A fact, a price, a number: write it above and it gets today’s date. Notes for a to-do: tap the to-do and add them there."}
          </p>
        )}

        <ul className="notes">
          {notes.map((n) => {
            const link = linkLabel(state.items, n);
            return (
              <li className="note-row" key={n.id} role="button" tabIndex={0} onClick={() => setEdit(n)} onKeyDown={(e) => e.key === "Enter" && setEdit(n)}>
                <span className="note-date">{n.date ? shortDate(n.date, todayKey) : ""}</span>
                <span className="note-text">
                  {link && <span className="note-link">↳ {link}</span>}
                  <Rich text={n.text} onTag={setQ} />
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      {edit && <ItemSheet key={edit.id} item={edit} onClose={() => setEdit(null)} onOpen={setEdit} />}
    </div>
  );
}
