import { useMemo, useState } from "react";
import { englishById } from "../../data/english";
import { useStore } from "../../lib/store";
import { KNOWN_AFTER, dueCards, level } from "../../lib/srs";
import { Icon } from "../Icon";
import { EnglishQuiz } from "./EnglishQuiz";

export function EnglishVocabTab({ goWords }: { goWords: () => void }) {
  const { state, dispatch } = useStore();
  const [session, setSession] = useState<string[] | null>(null);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | "learning" | "known">("all");

  // only words that still exist in the word list
  const cards = useMemo(
    () => Object.values(state.en.vocab).filter((c) => englishById[c.id]).sort((a, b) => b.addedAt - a.addedAt),
    [state.en.vocab],
  );
  const due = dueCards(Object.fromEntries(cards.map((c) => [c.id, c])), Date.now());

  if (session) return <EnglishQuiz ids={session} onExit={() => setSession(null)} />;

  const counts = { all: cards.length, learning: 0, known: 0 };
  for (const c of cards) counts[level(c)]++;
  const needle = q.trim().toLowerCase();
  const filtered = cards
    .filter((c) => filter === "all" || level(c) === filter)
    .filter((c) => {
      const w = englishById[c.id];
      return !needle || `${w.word} ${w.en} ${w.tr}`.toLowerCase().includes(needle);
    });

  return (
    <div className="scroll">
      <div className="page">
        <h1 className="page-title">Vocabulary</h1>

        {cards.length === 0 ? (
          <div className="empty">
            <div className="empty-emoji" aria-hidden="true">🔤</div>
            <h2>Your word list is empty</h2>
            <p>On a word card, tap “Save to vocabulary”. Your saved words become a quiz here.</p>
            <button className="btn btn-primary" onClick={goWords}>
              See the words
            </button>
          </div>
        ) : (
          <>
            <div className="review-box">
              <div>
                <strong className="review-count">{due.length}</strong>
                <span className="muted"> {due.length === 1 ? "word" : "words"} due today</span>
                <div className="levels muted">
                  {counts.learning} learning · {counts.known} known
                </div>
              </div>
              <div className="review-actions">
                <button className="btn btn-primary" disabled={due.length === 0} onClick={() => setSession(due.map((c) => c.id))}>
                  <Icon name="cards" size={18} /> Quiz me
                </button>
                <button className="btn btn-ghost" onClick={() => setSession(shuffle(cards.map((c) => c.id)))}>
                  Practice all
                </button>
              </div>
            </div>

            <div className="seg" role="group" aria-label="Show words">
              {(["all", "learning", "known"] as const).map((f) => (
                <button key={f} className={`seg-btn${filter === f ? " on" : ""}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>
                  {f === "all" ? "All" : f === "learning" ? "Learning" : "Known"} <span className="seg-n">{counts[f]}</span>
                </button>
              ))}
            </div>

            <input
              className="search"
              type="search"
              placeholder="Search your words…"
              aria-label="Search your words"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />

            <ul className="words">
              {filtered.map((c) => {
                const w = englishById[c.id];
                return (
                  <li className="word-row" key={c.id}>
                    <div className="word-row-main">
                      <span className="word-row-nl" lang="en">{w.word}</span>
                      <span className="word-row-en">
                        {w.en} · <span lang="tr">{w.tr}</span>
                      </span>
                    </div>
                    {level(c) === "known" ? (
                      <span className="chip lvl-known">Known</span>
                    ) : (
                      <span className="dots" role="img" aria-label={`${Math.min(c.box, KNOWN_AFTER)} of ${KNOWN_AFTER} correct in a row`}>
                        {Array.from({ length: KNOWN_AFTER }, (_, i) => (
                          <span key={i} className={`dot${i < c.box ? " on" : ""}`} />
                        ))}
                      </span>
                    )}
                    <button className="icon-btn small" aria-label={`Remove ${w.word}`} onClick={() => dispatch({ type: "enUnsave", id: c.id })}>
                      <Icon name="trash" size={16} />
                    </button>
                  </li>
                );
              })}
              {filtered.length === 0 && (
                <li className="muted">
                  {q.trim() ? `No words match “${q}”.` : filter === "known" ? "No known words yet. Answer a word correctly 3 times in a row." : "Nothing here."}
                </li>
              )}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
