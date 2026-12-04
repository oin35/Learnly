import { useState } from "react";
import { useStore } from "../../lib/store";
import { addTag, allTags, type Item } from "../../lib/todo";
import { Sheet } from "../Sheet";
import { TagChips } from "./parts";

const NAMES = { topic: "topic", step: "step", note: "note" } as const;

/** Edit a topic, step or note: its text, its date, or delete it. */
export function ItemSheet({ item, onClose }: { item: Item; onClose: () => void }) {
  const { state, dispatch } = useStore();
  const [text, setText] = useState(item.text);
  const [date, setDate] = useState(item.date ?? "");
  const [sure, setSure] = useState(false);
  const name = NAMES[item.kind];

  const save = () => {
    const t = text.trim();
    if (!t) return;
    // a note always keeps a date; topics and steps may have none
    const d = date || (item.kind === "note" ? item.date : "");
    const { date: _old, ...rest } = item;
    dispatch({ type: "itemPut", item: { ...rest, text: t, ...(d ? { date: d } : {}), t: Date.now() } });
    onClose();
  };

  return (
    <Sheet label={`Edit ${name}`} onClose={onClose}>
      <form
        className="item-edit"
        onSubmit={(e) => {
          e.preventDefault();
          save();
        }}
      >
        <h2 className="section-title">Edit {name}</h2>
        <textarea id="item-text" className="search item-text" rows={item.kind === "note" ? 4 : 2} value={text} onChange={(e) => setText(e.target.value)} />
        <TagChips tags={allTags(state.items)} onPick={(t) => setText((x) => addTag(x, t))} />
        <label className="item-date">
          <span>{item.kind === "note" ? "Date" : "Follow-up date"}</span>
          <span className="item-date-row">
            <input id="item-date" className="search" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            {date && item.kind !== "note" && (
              <button type="button" className="btn btn-text" onClick={() => setDate("")}>
                Clear
              </button>
            )}
          </span>
        </label>
        <button className="btn btn-primary btn-block" type="submit" disabled={!text.trim()}>
          Save
        </button>
        {sure ? (
          <p className="item-delete">
            Delete this {name}
            {item.kind === "topic" ? " and its steps" : ""}?{" "}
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
          <button type="button" className="btn btn-text item-delete" onClick={() => setSure(true)}>
            Delete {name}
          </button>
        )}
      </form>
    </Sheet>
  );
}
