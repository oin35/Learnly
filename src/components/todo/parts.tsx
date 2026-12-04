import { useState } from "react";
import { addToCalendar } from "../../lib/calendar";
import { addDays, addTag, isOverdue, pieces, shortDate, today } from "../../lib/todo";
import { Icon } from "../Icon";

/** Text with tappable #tags and bold values (4,806 m, €612.40). */
export function Rich({ text, onTag }: { text: string; onTag: (tag: string) => void }) {
  return (
    <>
      {pieces(text).map((p, i) =>
        p.kind === "tag" ? (
          <button
            key={i}
            className="tag-link"
            onClick={(e) => {
              e.stopPropagation();
              onTag(p.text.toLowerCase());
            }}
          >
            {p.text}
          </button>
        ) : p.kind === "value" ? (
          <strong key={i}>{p.text}</strong>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
    </>
  );
}

/** A follow-up date: grey, or filled when it has passed. Tapping it offers to add it to the calendar. */
export function DateChip({ date, title, todayKey, done }: { date: string; title: string; todayKey: string; done?: boolean }) {
  const late = !done && isOverdue(date, todayKey);
  return (
    <button
      className={`date-chip${late ? " late" : ""}`}
      aria-label={`${shortDate(date, todayKey)}${late ? ", overdue" : ""}. Add to calendar`}
      onClick={(e) => {
        e.stopPropagation();
        addToCalendar(title, date);
      }}
    >
      <Icon name="calendar" size={12} />
      {shortDate(date, todayKey)}
    </button>
  );
}

/** Existing tags as chips: tap one to add it to what you are typing. */
export function TagChips({ tags, onPick }: { tags: string[]; onPick: (tag: string) => void }) {
  if (tags.length === 0) return null;
  return (
    <div className="tag-chips" aria-label="Add a tag">
      {tags.slice(0, 12).map((t) => (
        <button key={t} type="button" className="tag-chip" onClick={() => onPick(t)}>
          #{t}
        </button>
      ))}
    </div>
  );
}

/** Quick follow-up dates: Today, Tomorrow, Next week, or any date from the phone's date picker. */
export function DatePicks({ date, setDate, allowNone = true }: { date: string; setDate: (d: string) => void; allowNone?: boolean }) {
  const t = today();
  const quick = [
    { label: "Today", value: t },
    { label: "Tomorrow", value: addDays(t, 1) },
    { label: "Next week", value: addDays(t, 7) },
  ];
  const custom = date && !quick.some((q) => q.value === date);
  return (
    <div className="date-picks" role="group" aria-label="Date">
      {allowNone && (
        <button type="button" className={`tag-chip${!date ? " on" : ""}`} aria-pressed={!date} onClick={() => setDate("")}>
          No date
        </button>
      )}
      {quick.map((q) => (
        <button key={q.label} type="button" className={`tag-chip${date === q.value ? " on" : ""}`} aria-pressed={date === q.value} onClick={() => setDate(q.value)}>
          {q.label}
        </button>
      ))}
      <label className={`tag-chip pick${custom ? " on" : ""}`}>
        <Icon name="calendar" size={13} />
        {custom ? shortDate(date, t) : "Pick date"}
        <input type="date" aria-label="Pick a date" value={date} onChange={(e) => setDate(e.target.value)} />
      </label>
    </div>
  );
}

/**
 * A field to add a topic, step or note: type, then tap the round button (or press Enter). With `withDate`, date
 * chips appear as soon as something is typed (or always, with `alwaysDates`).
 */
export function AddBar({
  placeholder,
  label,
  onAdd,
  tags,
  withDate,
  alwaysDates,
  autoFocus,
  multiline,
}: {
  placeholder: string;
  label: string;
  onAdd: (text: string, date: string) => void;
  tags: string[];
  withDate?: boolean;
  alwaysDates?: boolean;
  autoFocus?: boolean;
  multiline?: boolean;
}) {
  const [text, setText] = useState("");
  const [date, setDate] = useState("");
  const ready = text.trim().length > 0;
  const submit = () => {
    if (!ready) return;
    onAdd(text.trim(), date);
    setText("");
    setDate("");
  };
  const typing = ready || Boolean(date) || Boolean(alwaysDates);
  return (
    <form
      className="add-bar"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <div className="add-row">
        {multiline ? (
          <textarea
            className="search add-input"
            rows={1}
            placeholder={placeholder}
            aria-label={label}
            value={text}
            autoFocus={autoFocus}
            onChange={(e) => setText(e.target.value)}
          />
        ) : (
          <input className="search add-input" placeholder={placeholder} aria-label={label} value={text} autoFocus={autoFocus} onChange={(e) => setText(e.target.value)} />
        )}
        <button className="add-go" type="submit" disabled={!ready} aria-label={`Add: ${label}`}>
          <Icon name="check" size={20} />
        </button>
      </div>
      {withDate && typing && <DatePicks date={date} setDate={setDate} />}
      {typing && <TagChips tags={tags} onPick={(g) => setText((x) => addTag(x, g))} />}
    </form>
  );
}
