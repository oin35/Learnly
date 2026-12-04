import { useState } from "react";
import { useStore } from "../../lib/store";
import { allTags, linkLabel, live, matches, newId, shortDate, sortNotes, today, type Item } from "../../lib/todo";
import { Icon } from "../Icon";
import { ItemSheet } from "./ItemSheet";
import { AddBar, Rich } from "./parts";

export function NotesTab({ q, setQ }: { q: string; setQ: (q: string) => void }) {
  const { state, dispatch } = useStore();
  const [edit, setEdit] = useState<Item | null>(null);
  const [archive, setArchive] = useState(false);
  const todayKey = today();
  const all = live(state.items).filter((i) => i.kind === "note");
  const archivedCount = all.filter((n) => n.archived).length;
  const notes = sortNotes(all.filter((n) => Boolean(n.archived) === archive)).filter(
    (n) => matches(n.text, q) || matches(linkLabel(state.items, n) ?? "", q),
  );
  const toggleArchived = (n: Item) => dispatch({ type: "itemPut", item: { ...n, archived: !n.archived, t: Date.now() } });

  return (
    <div className="scroll">
      <div className="page">
        <div className="todo-tools">
          <input className="search" type="search" placeholder="Search…" aria-label="Search notes" value={q} onChange={(e) => setQ(e.target.value)} />
          <button className={`archive-btn${archive ? " on" : ""}`} aria-pressed={archive} onClick={() => setArchive((a) => !a)}>
            <Icon name="archive" size={16} />
            Archive{archivedCount > 0 ? ` (${archivedCount})` : ""}
          </button>
        </div>
        {archive ? (
          <p className="muted archive-head">Archived notes. Tap the box on a note to bring it back.</p>
        ) : (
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
        )}

        {notes.length === 0 && (
          <p className="muted empty-note">
            {q.trim() ? `No notes match “${q}”.` : archive ? "The archive is empty. The box button on a note moves it here." : "No notes yet. A fact, a price, a number: write it above and it gets today’s date. Notes for a to-do: tap the to-do and add them there."}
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
                <button
                  className="icon-btn small note-archive"
                  aria-label={n.archived ? `Bring back: ${n.text}` : `Archive: ${n.text}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleArchived(n);
                  }}
                >
                  <Icon name={n.archived ? "back" : "archive"} size={16} />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      {edit && <ItemSheet key={edit.id} item={edit} onClose={() => setEdit(null)} onOpen={setEdit} />}
    </div>
  );
}
