import { useState } from "react";
import { useStore } from "../../lib/store";
import { addTag, allTags, live, matches, newId, sortNotes, sortTopics, stepsOf, tagsOf, today, topicDone, type Item } from "../../lib/todo";
import { Icon } from "../Icon";
import { ItemSheet } from "./ItemSheet";
import { DateChip, Rich, TagChips } from "./parts";

function Box({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) {
  return (
    <button className={`todo-box${on ? " on" : ""}`} role="checkbox" aria-checked={on} aria-label={label} onClick={onClick}>
      {on && <Icon name="check" size={14} />}
    </button>
  );
}

export function TodoTab({ q, setQ }: { q: string; setQ: (q: string) => void }) {
  const { state, dispatch } = useStore();
  const [showDone, setShowDone] = useState(false);
  const [edit, setEdit] = useState<Item | null>(null);
  const [topicText, setTopicText] = useState("");
  const [adding, setAdding] = useState<string | null>(null);
  const [stepText, setStepText] = useState("");
  const todayKey = today();
  const items = state.items;
  const tags = allTags(items);

  const put = (item: Item) => dispatch({ type: "itemPut", item: { ...item, t: Date.now() } });
  const create = (kind: Item["kind"], text: string, parent?: string) => {
    const now = Date.now();
    put({ id: newId(now), kind, text: text.trim(), created: now, t: now, ...(parent ? { parent } : {}) });
  };

  const notes = sortNotes(live(items).filter((i) => i.kind === "note"));
  const topics = sortTopics(live(items).filter((i) => i.kind === "topic")).filter((t) => {
    if (!showDone && topicDone(items, t)) return false;
    return !q.trim() || matches(t.text, q) || stepsOf(items, t.id).some((s) => matches(s.text, q));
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
            {q.trim() ? `Nothing matches “${q}”.` : "Nothing to do. Add a topic below, then give it steps and a follow-up date."}
          </p>
        )}

        {topics.map((t) => {
          const steps = stepsOf(items, t.id);
          const shown = steps.filter((s) => showDone || !s.done);
          const doneSteps = steps.filter((s) => s.done).length;
          const tTags = tagsOf(t.text);
          const linked = tTags.length ? notes.filter((n) => tagsOf(n.text).some((g) => tTags.includes(g))) : [];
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
              {shown.map((s) => (
                <div className={`todo-step${s.done ? " done" : ""}`} key={s.id}>
                  <Box on={Boolean(s.done)} label={`Done: ${s.text}`} onClick={() => put({ ...s, done: !s.done })} />
                  <div className="todo-text" role="button" tabIndex={0} onClick={() => setEdit(s)} onKeyDown={(e) => e.key === "Enter" && setEdit(s)}>
                    <Rich text={s.text} onTag={setQ} />
                  </div>
                  {s.date && <DateChip date={s.date} title={s.text} todayKey={todayKey} done={s.done} />}
                </div>
              ))}
              {adding === t.id ? (
                <form
                  className="todo-new-step"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (stepText.trim()) create("step", stepText, t.id);
                    setStepText("");
                  }}
                >
                  <input
                    autoFocus
                    className="search"
                    placeholder="New step, then Enter"
                    aria-label={`New step for ${t.text}`}
                    value={stepText}
                    onChange={(e) => setStepText(e.target.value)}
                    onBlur={() => {
                      if (stepText.trim()) create("step", stepText, t.id);
                      setStepText("");
                      setAdding(null);
                    }}
                  />
                </form>
              ) : (
                <button className="todo-add" onClick={() => setAdding(t.id)}>
                  + Add a step
                </button>
              )}
              {linked.length > 0 && (
                <div className="todo-notes">
                  {linked.map((n) => (
                    <div className="todo-note" key={n.id} role="button" tabIndex={0} onClick={() => setEdit(n)} onKeyDown={(e) => e.key === "Enter" && setEdit(n)}>
                      <Icon name="note" size={14} />
                      <span>
                        <Rich text={n.text} onTag={setQ} />
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}

        <form
          className="todo-new"
          onSubmit={(e) => {
            e.preventDefault();
            if (!topicText.trim()) return;
            create("topic", topicText);
            setTopicText("");
          }}
        >
          <input className="search" placeholder="+ New topic…" aria-label="New topic" value={topicText} onChange={(e) => setTopicText(e.target.value)} />
          <TagChips tags={tags} onPick={(g) => setTopicText((x) => addTag(x, g))} />
        </form>
      </div>
      {edit && <ItemSheet item={edit} onClose={() => setEdit(null)} />}
    </div>
  );
}
