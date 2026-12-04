import { addToCalendar } from "../../lib/calendar";
import { isOverdue, pieces, shortDate } from "../../lib/todo";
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
