import { useState } from "react";
import { useStore } from "../../lib/store";
import { live, newId, notesOf, shortDate, sortTopics, stepsOf, today, type Item } from "../../lib/todo";
import { Sheet } from "../Sheet";
import { AddBar, DatePicks, Rich } from "./parts";

const NAMES = { topic: "topic", step: "step", note: "note" } as const;

/**
 * The detail of a topic, step or note. Topics and steps: text, follow-up date and their notes (add one right here).
 * Notes: text, date, and what they are linked to.
 */
export function ItemSheet({ item, onClose, onOpen }: { item: Item; onClose: () => void; onOpen: (item: Item) => void }) {
  const { state, dispatch } = useStore();
  const [text, setText] = useState(item.text);
  const [date, setDate] = useState(item.date ?? "");
  const [parent, setParent] = useState(item.parent ?? "");
  const [sure, setSure] = useState(false);
  const name = NAMES[item.kind];
  const isNote = item.kind === "note";
  const notes = isNote ? [] : notesOf(state.items, item.id);
  const todayKey = today();

  const changed = text.trim() !== item.text || date !== (item.date ?? "") || (isNote && parent !== (item.parent ?? ""));
  const save = () => {
    const t = text.trim();
    if (!t || !changed) return;
    // a note always keeps a date; topics and steps may have none
    const d = date || (isNote ? item.date : "");
    const { date: _d, parent: _p, ...rest } = item;
    const link = isNote ? parent : item.parent;
    dispatch({ type: "itemPut", item: { ...rest, text: t, ...(d ? { date: d } : {}), ...(link ? { parent: link } : {}), t: Date.now() } });
  };

  // what a note can be linked to: open topics and their steps
  const targets = isNote
    ? sortTopics(live(state.items).filter((i) => i.kind === "topic")).flatMap((t) => [
        { id: t.id, label: t.text },
        ...stepsOf(state.items, t.id).map((s) => ({ id: s.id, label: `${t.text} › ${s.text}` })),
      ])
    : [];

  return (
    <Sheet
      label={`Edit ${name}`}
      onClose={() => {
        save(); // closing keeps what was typed
        onClose();
      }}
    >
      <form
        className="item-edit"
        onSubmit={(e) => {
          e.preventDefault();
          save();
          onClose();
        }}
      >
        <h2 className="section-title">{isNote ? "Note" : item.kind === "topic" ? "Topic" : "Step"}</h2>
        <textarea id="item-text" className="search item-text" rows={isNote ? 4 : 2} value={text} onChange={(e) => setText(e.target.value)} />

        <div className="item-field">
          <span>{isNote ? "Date" : "Follow-up date"}</span>
          <DatePicks date={date} setDate={setDate} allowNone={!isNote} />
        </div>

        {isNote && (
          <label className="item-field">
            <span>Linked to</span>
            <select id="item-link" className="search" value={parent} onChange={(e) => setParent(e.target.value)}>
              <option value="">Not linked</option>
              {targets.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>
        )}

        <button className="btn btn-primary btn-block" type="submit" disabled={!text.trim()}>
          {changed ? "Save" : "Done"}
        </button>
      </form>

      {!isNote && (
        <div className="item-notes">
          <h3 className="section-title">Notes</h3>
          {notes.map((n) => (
            <div
              className="item-note"
              key={n.id}
              role="button"
              tabIndex={0}
              onClick={() => {
                save();
                onOpen(n);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  save();
                  onOpen(n);
                }
              }}
            >
              <span className="note-date">{n.date ? shortDate(n.date, todayKey) : ""}</span>
              <span className="note-text">
                <Rich text={n.text} onTag={() => undefined} />
              </span>
            </div>
          ))}
          <AddBar
            placeholder={notes.length ? "Add another note" : "Add a note: details, numbers, links"}
            label={`Note for ${item.text}`}
            tags={[]}
            multiline
            onAdd={(t) => {
              const now = Date.now();
              dispatch({ type: "itemPut", item: { id: newId(now), kind: "note", text: t, date: today(now), parent: item.id, created: now, t: now } });
            }}
          />
        </div>
      )}

      {isNote && (
        <button
          type="button"
          className="btn btn-ghost btn-block item-archive"
          onClick={() => {
            save();
            const { starred: _s, ...cur } = state.items[item.id] ?? item; // archiving removes the highlight
            dispatch({ type: "itemPut", item: { ...cur, archived: !item.archived, t: Date.now() + 1 } });
            onClose();
          }}
        >
          {item.archived ? "Bring back from archive" : "Move to archive"}
        </button>
      )}
      <div className="item-delete">
        {sure ? (
          <p>
            Delete this {name}
            {item.kind === "topic" ? " and its steps" : ""}?{notes.length > 0 ? " Its notes stay in Notes." : ""}{" "}
            <button
              type="button"
              className="link danger"
              onClick={() => {
                dispatch({ type: "itemDelete", id: item.id, now: Date.now() });
                onClose();
              }}
            >
              Yes, delete
            </button>{" "}
            ·{" "}
            <button type="button" className="link" onClick={() => setSure(false)}>
              Cancel
            </button>
          </p>
        ) : (
          <button type="button" className="btn btn-text" onClick={() => setSure(true)}>
            Delete {name}
          </button>
        )}
      </div>
    </Sheet>
  );
}
