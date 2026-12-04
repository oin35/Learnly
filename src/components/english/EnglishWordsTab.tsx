import { englishWords } from "../../data/english";
import { useStore } from "../../lib/store";
import { streak } from "../../lib/state";
import { Icon } from "../Icon";

/** Show the word in bold wherever it appears in an example sentence. */
function Highlight({ text, word }: { text: string; word: string }) {
  const parts = text.split(new RegExp(`(${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "i"));
  return <>{parts.map((p, i) => (i % 2 ? <strong key={i}>{p}</strong> : p))}</>;
}

export function EnglishWordsTab({ goVocab }: { goVocab: () => void }) {
  const { state, dispatch } = useStore();
  const passed = new Set(state.en.passed);
  const left = englishWords.filter((w) => !passed.has(w.word));
  const next = left[0];
  const savedCount = Object.keys(state.en.vocab).length;

  const strip = (
    <div className="today" aria-label="Your progress">
      <div className="stat">
        <strong>{streak(state.days, Date.now())}</strong>
        <span>day streak</span>
      </div>
      <button className="stat stat-btn" onClick={goVocab}>
        <strong>{savedCount}</strong>
        <span>words saved</span>
      </button>
      <div className="stat">
        <strong>{passed.size}</strong>
        <span>words seen</span>
      </div>
      <div className="stat">
        <strong>{left.length}</strong>
        <span>new words</span>
      </div>
    </div>
  );

  if (!next) {
    return (
      <div className="scroll">
        {strip}
        <div className="empty">
          <div className="empty-emoji" aria-hidden="true">🎉</div>
          <h2>You’ve seen every word!</h2>
          <p>Three new words arrive every day. Meanwhile, practise the words you saved.</p>
          <div className="empty-actions">
            <button className="btn btn-primary" onClick={goVocab}>
              Practise saved words
            </button>
            <button className="btn btn-ghost" onClick={() => dispatch({ type: "enRestart" })}>
              Start over from the first word
            </button>
          </div>
        </div>
      </div>
    );
  }

  const saved = Boolean(state.en.vocab[next.word]);
  return (
    <div className="scroll">
      {strip}
      <div className="page">
        <article className="en-card" lang="en">
          <div className="en-head">
            <h1 className="en-word">{next.word}</h1>
            <span className="chip">{next.pos}</span>
          </div>
          <p className="en-meaning">{next.en}</p>
          <p className="en-tr" lang="tr">
            <span className="en-tr-label">TR</span> {next.tr}
          </p>
          <div className="en-examples">
            {next.examples.map((e) => (
              <p className="en-ex" key={e}>
                <Highlight text={e} word={next.word} />
              </p>
            ))}
          </div>
        </article>
        <div className="en-actions">
          <button
            className={`btn ${saved ? "btn-ghost" : "btn-primary"}`}
            aria-label={saved ? "Saved to vocabulary. Tap to remove" : "Save to vocabulary"}
            onClick={() => dispatch(saved ? { type: "enUnsave", id: next.word } : { type: "enSave", id: next.word, now: Date.now() })}
          >
            <Icon name={saved ? "check" : "plus"} size={18} />
            {saved ? "Saved" : "Save to vocabulary"}
          </button>
          <button className="btn btn-ghost" onClick={() => dispatch({ type: "enPass", id: next.word, now: Date.now() })}>
            Next <Icon name="arrow" size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
