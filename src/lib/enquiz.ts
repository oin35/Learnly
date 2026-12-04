import { englishWords, type EnWord } from "../data/english";

export type EnDirection = "word-meaning" | "meaning-word";

export interface EnQuestion {
  prompt: string;
  /** Exactly three distinct options, one of them correct */
  options: string[];
  answer: number;
}

function shuffle<T>(arr: T[], rng: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const label = (w: EnWord, dir: EnDirection) => (dir === "word-meaning" ? w.en : w.word);

/** A 3-choice question for a saved English word; wrong options come from the other words, same kind of word first. */
export function buildEnQuiz(word: EnWord, dir: EnDirection, rng: () => number = Math.random, pool: EnWord[] = englishWords): EnQuestion {
  const correct = label(word, dir);
  const others = pool.filter((w) => w.word !== word.word && label(w, dir) !== correct);
  const ordered = [...shuffle(others.filter((w) => w.pos === word.pos), rng), ...shuffle(others.filter((w) => w.pos !== word.pos), rng)];
  const wrong: string[] = [];
  for (const w of ordered) {
    const l = label(w, dir);
    if (!wrong.includes(l)) wrong.push(l);
    if (wrong.length === 2) break;
  }
  const options = shuffle([correct, ...wrong], rng);
  return { prompt: dir === "word-meaning" ? word.word : word.en, options, answer: options.indexOf(correct) };
}
