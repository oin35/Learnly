import { useEffect, useState, useSyncExternalStore } from "react";
import { StoreProvider, useStore } from "./lib/store";
import { streak } from "./lib/state";
import { dueCards } from "./lib/srs";
import { Sheet } from "./components/Sheet";
import { SoundCheck } from "./components/SoundCheck";
import { SyncSheet } from "./components/SyncSheet";
import { getSoundCheckOpen, setSoundCheckOpen, subscribeUi } from "./lib/ui";
import { stories } from "./data/stories";
import { allClipTexts, storyClipTexts } from "./lib/warm";
import { warmClips } from "./lib/speech";
import { dismissSpeechIssue, getSpeechIssue, subscribeSpeechIssue } from "./lib/speech";
import { Icon, type IconName } from "./components/Icon";
import { Logo } from "./components/Logo";
import { PhiMark } from "./components/PhiMark";
import { ReadTab } from "./components/ReadTab";
import { SavedTab } from "./components/SavedTab";
import { WordsTab } from "./components/WordsTab";
import { GrammarTab } from "./components/GrammarTab";
import { EnglishWordsTab } from "./components/english/EnglishWordsTab";
import { EnglishVocabTab } from "./components/english/EnglishVocabTab";
import { TodoTab } from "./components/todo/TodoTab";
import { NotesTab } from "./components/todo/NotesTab";
import { englishById } from "./data/english";

type Tab = "read" | "saved" | "words" | "grammar";
type EnTab = "en-words" | "en-vocab";
type TodoTabId = "todo" | "notes";

const TABS: { id: Tab; label: string; icon: IconName }[] = [
  { id: "read", label: "Read", icon: "book" },
  { id: "saved", label: "Saved", icon: "heart" },
  { id: "words", label: "Words", icon: "cards" },
  { id: "grammar", label: "Grammar", icon: "bulb" },
];
const EN_TABS: { id: EnTab; label: string; icon: IconName }[] = [
  { id: "en-words", label: "Words", icon: "book" },
  { id: "en-vocab", label: "Vocabulary", icon: "cards" },
];
const TODO_TABS: { id: TodoTabId; label: string; icon: IconName }[] = [
  { id: "todo", label: "To-do", icon: "checklist" },
  { id: "notes", label: "Notes", icon: "note" },
];

/** The sections behind the logo. The app always opens on the Dutch class. */
type Section = "nl" | "en" | "todo";
const SECTIONS: { id: Section; name: string; beta?: boolean }[] = [
  { id: "nl", name: "Dutch class" },
  { id: "en", name: "Becoming Shakespeare" },
  { id: "todo", name: "To-do & Notes", beta: true },
];
const TITLES: Record<Section, string> = { nl: "Don Pablo’s Dutch Class", en: "Becoming Shakespeare", todo: "To-do & Notes" };

function Shell() {
  const [section, setSection] = useState<Section>("nl");
  const [pickerOpen, setPickerOpen] = useState(false);
  const [tab, setTab] = useState<Tab>("read");
  const [enTab, setEnTab] = useState<EnTab>("en-words");
  const [todoTab, setTodoTab] = useState<TodoTabId>("todo");
  const [todoQ, setTodoQ] = useState("");
  const { state, sync } = useStore();
  const [syncOpen, setSyncOpen] = useState(false);
  const now = Date.now();
  const days = streak(state.days, now);
  const due = dueCards(state.vocab, now).length;
  const enDue = dueCards(state.en.vocab, now).filter((c) => englishById[c.id]).length;
  const soundIssue = useSyncExternalStore(subscribeSpeechIssue, getSpeechIssue);
  const checkOpen = useSyncExternalStore(subscribeUi, getSoundCheckOpen);

  // Download the audio in the background so taps play instantly: words first, then every story.
  useEffect(() => {
    const t = window.setTimeout(() => warmClips([...allClipTexts(), ...stories.slice(0, 3).flatMap(storyClipTexts)]), 1500);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="app" data-section={section}>
      <header className="topbar">
        <PhiMark />
        <button className="brand" aria-label={`${TITLES[section]}. Choose a section`} onClick={() => setPickerOpen(true)}>
          <Logo size={34} />
          <span className="brand-name">{TITLES[section]}</span>
          {section === "todo" && <span className="beta">BETA</span>}
        </button>
        <div className="top-actions">
          {sync.available && (
            <button
              className={`sync-btn sync-${sync.status}`}
              aria-label={sync.key ? (sync.status === "error" ? "Sync: not connected. Open sync settings." : "Sync is on. Open sync settings.") : "Sync is off. Turn on sync."}
              onClick={() => setSyncOpen(true)}
            >
              <Icon name="cloud" size={18} fill={Boolean(sync.key) && sync.status !== "error"} />
            </button>
          )}
          {section !== "todo" && (
            <div className="streak" title="Day streak" aria-label={`${days} day streak`}>
              🔥 {days}
            </div>
          )}
        </div>
      </header>

      {soundIssue && (
        <div className="notice" role="alert">
          <div>
            <strong>The sound didn’t start.</strong> The recorded audio couldn’t play and the phone’s own voice didn’t start either. Turn up the volume. On iPhone the
            phone’s voice also needs Silent mode off and a Dutch voice installed (Settings → Accessibility → Spoken Content → Voices → Dutch). Then tap a speaker again.{" "}
            <button className="link" onClick={() => setSoundCheckOpen(true)}>
              Run the sound check
            </button>
          </div>
          <button className="btn btn-text" onClick={dismissSpeechIssue}>
            Dismiss
          </button>
        </div>
      )}

      <main className="screen">
        {section === "nl" && (
          <>
            {tab === "read" && <ReadTab goTo={setTab} />}
            {tab === "saved" && <SavedTab goRead={() => setTab("read")} />}
            {tab === "words" && <WordsTab goRead={() => setTab("read")} />}
            {tab === "grammar" && <GrammarTab />}
          </>
        )}
        {section === "en" && (
          <>
            {enTab === "en-words" && <EnglishWordsTab goVocab={() => setEnTab("en-vocab")} />}
            {enTab === "en-vocab" && <EnglishVocabTab goWords={() => setEnTab("en-words")} />}
          </>
        )}
        {section === "todo" && (
          <>
            {todoTab === "todo" && <TodoTab q={todoQ} setQ={setTodoQ} />}
            {todoTab === "notes" && <NotesTab q={todoQ} setQ={setTodoQ} />}
          </>
        )}
      </main>

      {pickerOpen && (
        <Sheet label="Choose a section" onClose={() => setPickerOpen(false)}>
          <div className="sections">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                data-section={s.id}
                className={`section-row${s.id === section ? " on" : ""}`}
                aria-current={s.id === section ? "true" : undefined}
                onClick={() => {
                  setSection(s.id);
                  setPickerOpen(false);
                }}
              >
                <Logo size={40} />
                <span>{s.name}</span>
                {s.beta && <span className="beta">BETA</span>}
              </button>
            ))}
          </div>
        </Sheet>
      )}

      {syncOpen && <SyncSheet onClose={() => setSyncOpen(false)} />}
      {checkOpen && (
        <Sheet label="Sound check" onClose={() => setSoundCheckOpen(false)}>
          <SoundCheck />
        </Sheet>
      )}

      {section === "en" && (
        <nav className="tabs tabs-2" aria-label="Main">
          {EN_TABS.map((t) => (
            <button key={t.id} className={`tab${enTab === t.id ? " active" : ""}`} aria-current={enTab === t.id ? "page" : undefined} onClick={() => setEnTab(t.id)}>
              <span className="tab-icon">
                <Icon name={t.icon} size={22} />
                {t.id === "en-vocab" && enDue > 0 && <span className="badge">{enDue}</span>}
              </span>
              <span>{t.label}</span>
            </button>
          ))}
        </nav>
      )}
      {section === "todo" && (
        <nav className="tabs tabs-2" aria-label="Main">
          {TODO_TABS.map((t) => (
            <button key={t.id} className={`tab${todoTab === t.id ? " active" : ""}`} aria-current={todoTab === t.id ? "page" : undefined} onClick={() => setTodoTab(t.id)}>
              <span className="tab-icon">
                <Icon name={t.icon} size={22} />
              </span>
              <span>{t.label}</span>
            </button>
          ))}
        </nav>
      )}
      {section === "nl" && (
        <nav className="tabs" aria-label="Main">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={`tab${tab === t.id ? " active" : ""}`}
              aria-current={tab === t.id ? "page" : undefined}
              onClick={() => setTab(t.id)}
            >
              <span className="tab-icon">
                <Icon name={t.icon} size={22} fill={t.id === "saved" && tab === "saved"} />
                {t.id === "words" && due > 0 && <span className="badge">{due}</span>}
              </span>
              <span>{t.label}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  );
}
