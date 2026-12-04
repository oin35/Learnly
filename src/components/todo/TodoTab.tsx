import { useState } from "react";
import { useStore } from "../../lib/store";
import { allTags, live, matches, newId, notesOf, sortNotes, sortTopics, stepsOf, tagsOf, today, topicDone, type Item } from "../../lib/todo";
import { Icon } from "../Icon";
import { ItemSheet } from "./ItemSheet";
import { AddBar, DateChip, Rich } from "./parts";

function Box({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) {
  return (
    <button className={`todo-box${on ? " on" : ""}`} role="checkbox" aria-checked={on} aria-label={label} onClick={onClick}>
      {on && <Icon name="check" size={14} />}
    </button>
  );
}

/** Notes shown under a topic or step: tap one to open it. */
function InlineNotes({ notes, open, setQ }: { notes: Item[]; open: (n: Item) => void; setQ: (q: string) => void }) {
  if (notes.length === 0) return null;
  return (
    <div className="todo-notes">
      {notes.map((n) => (
        <div className="todo-note" key={n.id} role="button" tabIndex={0} onClick={() => open(n)} onKeyDown={(e) => e.key === "Enter" && open(n)}>
          <Icon name="note" size={14} />
          <span>
            <Rich text={n.text} onTag={setQ} />
          </span>
        </div>
      ))}
    </div>
  );
}

export function TodoTab({ q, setQ }: { q: string; setQ: (q: string) => void }) {
  const { state, dispatch } = useStore();
  const [showDone, setShowDone] = useState(false);
  const [edit, setEdit] = useState<Item | null>(null);
  const [adding, setAdding] = useState<string | null>(null);
  const todayKey = today();
  const items = state.items;
  const tags = allTags(items);

  const put = (item: Item) => dispatch({ type: "itemPut", item: { ...item, t: Date.now() } });
  const create = (kind: Item["kind"], text: string, date: string, parent?: string) => {
    const now = Date.now();
    put({ id: newId(now), kind, text, created: now, t: now, ...(date ? { date } : {}), ...(parent ? { parent } : {}) });
  };

  const allNotes = sortNotes(live(items).filter((i) => i.kind === "note"));
  const topics = sortTopics(live(items).filter((i) => i.kind === "topic")).filter((t) => {
    if (!showDone && topicDone(items, t)) return false;
    if (!q.trim()) return true;
    const steps = stepsOf(items, t.id);
    return [t, ...steps].some((x) => matches(x.text, q) || notesOf(items, x.id).some((n) => matches(n.text, q)));
  });
  const doneCount = live(items).filter((i) => i.kind === "topic" && topicDone(items, i)).length;

  return (
    <div className="scroll">
      <div className="page">
        <div className="todo-tools">
          <input className="search" type="search" placeholder="Search…" aria-label="Search to-dos" value={q} onChange={(e) => setQ(e.target.value)} />
          <label className="switch todo-switch">
            <input type="checkbox" checked={showDone} onChange={(e) => setShowDone(e.target.checked)} />
            Show done{doneCount > 0 ? ` (${doneCount})` : ""}
          </label>
        </div>

        {topics.length === 0 && (
          <p className="muted empty-note">
            {q.trim() ? `Nothing matches “${q}”.` : "Nothing to do. Add a topic below. Tap a topic or step to give it a date or notes."}
          </p>
        )}

        {topics.map((t) => {
          const steps = stepsOf(items, t.id);
          const shown = steps.filter((s) => showDone || !s.done);
          const doneSteps = steps.filter((s) => s.done).length;
          const tTags = tagsOf(t.text);
          // the topic's own notes, plus notes that share one of its tags
          const own = notesOf(items, t.id);
          const tagged = tTags.length ? allNotes.filter((n) => !n.parent && tagsOf(n.text).some((g) => tTags.includes(g))) : [];
          const isDone = topicDone(items, t);
          return (
            <section className={`todo-card${isDone ? " done" : ""}`} key={t.id}>
              <div className="todo-head">
                {steps.length === 0 && <Box on={Boolean(t.done)} label={`Done: ${t.text}`} onClick={() => put({ ...t, done: !t.done })} />}
                <div className="todo-title" role="button" tabIndex={0} onClick={() => setEdit(t)} onKeyDown={(e) => e.key === "Enter" && setEdit(t)}>
                  <Rich text={t.text} onTag={setQ} />
                </div>
                {t.date && <DateChip date={t.date} title={t.text} todayKey={todayKey} done={isDone} />}
              </div>
              {steps.length > 0 && (
                <div className="todo-count muted">
                  {doneSteps} of {steps.length} steps done
                </div>
              )}
              <InlineNotes notes={[...own, ...tagged]} open={setEdit} setQ={setQ} />
              {shown.map((s) => (
                <div className={`todo-step${s.done ? " done" : ""}`} key={s.id}>
                  <div className="todo-step-row">
                    <Box on={Boolean(s.done)} label={`Done: ${s.text}`} onClick={() => put({ ...s, done: !s.done })} />
                    <div className="todo-text" role="button" tabIndex={0} onClick={() => setEdit(s)} onKeyDown={(e) => e.key === "Enter" && setEdit(s)}>
                      <Rich text={s.text} onTag={setQ} />
                    </div>
                    {s.date && <DateChip date={s.date} title={s.text} todayKey={todayKey} done={s.done} />}
                  </div>
                  <InlineNotes notes={notesOf(items, s.id)} open={setEdit} setQ={setQ} />
                </div>
              ))}
              {adding === t.id ? (
                <div className="todo-new-step">
                  <AddBar
                    autoFocus
                    withDate
                    alwaysDates
                    placeholder="New step"
                    label={`New step for ${t.text}`}
                    tags={[]}
                    onAdd={(text, date) => create("step", text, date, t.id)}
                  />
                  <button className="btn btn-text" onClick={() => setAdding(null)}>
                    Close
                  </button>
                </div>
              ) : (
                <button className="todo-add" onClick={() => setAdding(t.id)}>
                  + Add a step
                </button>
              )}
            </section>
          );
        })}

        <div className="todo-new">
          <AddBar withDate placeholder="+ New topic…" label="New topic" tags={tags} onAdd={(text, date) => create("topic", text, date)} />
        </div>
      </div>
      {edit && <ItemSheet key={edit.id} item={edit} onClose={() => setEdit(null)} onOpen={setEdit} />}
    </div>
  );
}
