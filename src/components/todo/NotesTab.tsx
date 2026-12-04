import { useEffect, useState } from "react";
import { useStore } from "../../lib/store";
import { allTags, linkLabel, live, matches, newId, shortDate, sortNotes, today, type Item } from "../../lib/todo";
import { Icon } from "../Icon";
import { ItemSheet } from "./ItemSheet";
import { AddBar, Rich } from "./parts";

export function NotesTab({ q, setQ }: { q: string; setQ: (q: string) => void }) {
  const { state, dispatch } = useStore();
  const [edit, setEdit] = useState<Item | null>(null);
  const [archive, setArchive] = useState(false);
  // delete takes two taps: the bin turns red, tap again within a few seconds to delete
  const [sure, setSure] = useState<string | null>(null);
  useEffect(() => {
    if (!sure) return;
    const t = window.setTimeout(() => setSure(null), 3000);
    return () => window.clearTimeout(t);
  }, [sure]);
  const [starOnly, setStarOnly] = useState(false);
  const todayKey = today();
  const all = live(state.items).filter((i) => i.kind === "note");
  const archivedCount = all.filter((n) => n.archived).length;
  const notes = sortNotes(all.filter((n) => Boolean(n.archived) === archive && (archive || !starOnly || n.starred))).filter(
    (n) => matches(n.text, q) || matches(linkLabel(state.items, n) ?? "", q),
  );
  // archiving a note takes its star away: an archived note cannot be highlighted
  const toggleArchived = (n: Item) => {
    const { starred: _s, ...rest } = n;
    dispatch({ type: "itemPut", item: { ...rest, archived: !n.archived, t: Date.now() } });
  };
  const toggleStar = (n: Item) => {
    const { starred: _s, ...rest } = n;
    dispatch({ type: "itemPut", item: { ...rest, ...(n.starred ? {} : { starred: true }), t: Date.now() } });
  };

  return (
    <div className="scroll">
      <div className="page">
        <div className="todo-tools">
          <input className="search" type="search" placeholder="Search…" aria-label="Search notes" value={q} onChange={(e) => setQ(e.target.value)} />
          {!archive && (
            <button
              className={`fav-filter note-star-filter${starOnly ? " on" : ""}`}
              aria-pressed={starOnly}
              aria-label={starOnly ? "Show all notes" : "Show only highlighted notes"}
              onClick={() => setStarOnly((v) => !v)}
            >
              <Icon name="star" size={20} fill={starOnly} />
            </button>
          )}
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
            {q.trim() ? `No notes match “${q}”.` : !archive && starOnly ? "No highlighted notes. Tap the star on a note to highlight it." : archive ? "The archive is empty. The box button on a note moves it here." : "No notes yet. A fact, a price, a number: write it above and it gets today’s date. Notes for a to-do: tap the to-do and add them there."}
          </p>
        )}

        <ul className="notes">
          {notes.map((n) => {
            const link = linkLabel(state.items, n);
            return (
              <li className="note-row" key={n.id} role="button" tabIndex={0} onClick={() => setEdit(n)} onKeyDown={(e) => e.key === "Enter" && setEdit(n)}>
                <span className="note-side">
                  <span className="note-date">{n.date ? shortDate(n.date, todayKey) : ""}</span>
                  {!n.archived && (
                    <button
                      className={`star small${n.starred ? " on" : ""}`}
                      aria-pressed={Boolean(n.starred)}
                      aria-label={n.starred ? `Remove highlight: ${n.text}` : `Highlight: ${n.text}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleStar(n);
                      }}
                    >
                      <Icon name="star" size={18} fill={Boolean(n.starred)} />
                    </button>
                  )}
                </span>
                <span className="note-text">
                  {link && <span className="note-link">↳ {link}</span>}
                  <Rich text={n.text} onTag={setQ} />
                </span>
                <span className="note-actions">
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
                  <button
                    className={`icon-btn small note-delete${sure === n.id ? " sure" : ""}`}
                    aria-label={sure === n.id ? `Tap again to delete: ${n.text}` : `Delete: ${n.text}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (sure === n.id) {
                        dispatch({ type: "itemDelete", id: n.id, now: Date.now() });
                        setSure(null);
                      } else setSure(n.id);
                    }}
                  >
                    <Icon name={sure === n.id ? "check" : "trash"} size={16} />
                  </button>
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
