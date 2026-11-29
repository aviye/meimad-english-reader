import type { PracticeMode, SentenceCompletion } from '../../types/story';
import { BEGINNER_WORDS } from './words';
import { BEGINNER_SENTENCES } from './sentences';

export { BEGINNER_WORDS, BEGINNER_SENTENCES };

const WORD_ID_PREFIX = 'bw_';
const SENTENCE_ID_PREFIX = 'bs_';

export function beginnerIdPrefix(mode: PracticeMode): string | null {
  return mode === 'WORDS' ? WORD_ID_PREFIX : mode === 'SENTENCES' ? SENTENCE_ID_PREFIX : null;
}

export function beginnerPoolSize(mode: PracticeMode): number {
  return mode === 'WORDS' ? BEGINNER_WORDS.length : mode === 'SENTENCES' ? BEGINNER_SENTENCES.length : 0;
}

function pickMany<T>(arr: T[], n: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

/** Wrong meanings: same group first, then any other word. Never a duplicate of the right one. */
export function buildWordExercise(index: number): SentenceCompletion {
  const word = BEGINNER_WORDS[index];
  const sameGroup = BEGINNER_WORDS.filter((x) => x.id !== word.id && x.group === word.group && x.he !== word.he);
  const others = BEGINNER_WORDS.filter((x) => x.group !== word.group && x.he !== word.he);
  const wrong = pickMany(sameGroup, 3);
  if (wrong.length < 3) wrong.push(...pickMany(others, 3 - wrong.length));
  return {
    id: word.id,
    level: 'STARTER',
    kind: 'word',
    sentence: word.en,
    promptHe: 'מה הפירוש של המילה?',
    options: [word.he, ...wrong.map((x) => x.he)],
    correctIndex: 0,
    sentenceHe: word.he,
    explanationHe: `המילה ${word.en} פירושה ${word.he}.`,
  };
}

export function buildSentenceExercise(index: number): SentenceCompletion {
  const item = BEGINNER_SENTENCES[index];
  return {
    id: item.id,
    level: 'STARTER',
    kind: 'sentence',
    sentence: item.en,
    promptHe: item.questionHe,
    options: [item.answerHe, ...item.wrongHe],
    correctIndex: 0,
    sentenceHe: item.he,
    explanationHe: `התשובה נמצאת במילה ${item.clue}.`,
    clue: item.clue,
  };
}

/** Picks a random unseen item for the mode. When everything was seen, starts over. */
export function pickBeginnerExercise(
  mode: PracticeMode,
  seenIds: string[],
): { exercise: SentenceCompletion; resetSeen: boolean } | null {
  const size = beginnerPoolSize(mode);
  if (size === 0) return null;
  const ids = mode === 'WORDS' ? BEGINNER_WORDS.map((x) => x.id) : BEGINNER_SENTENCES.map((x) => x.id);
  const seen = new Set(seenIds);
  let candidates = ids.map((_, i) => i).filter((i) => !seen.has(ids[i]));
  const resetSeen = candidates.length === 0;
  if (resetSeen) candidates = ids.map((_, i) => i);
  const index = candidates[Math.floor(Math.random() * candidates.length)];
  return {
    exercise: mode === 'WORDS' ? buildWordExercise(index) : buildSentenceExercise(index),
    resetSeen,
  };
}

/** Builds a fresh exercise for a stored item id, or null if the id no longer exists. */
export function buildBeginnerExerciseById(id: string): SentenceCompletion | null {
  const w = BEGINNER_WORDS.findIndex((x) => x.id === id);
  if (w >= 0) return buildWordExercise(w);
  const s = BEGINNER_SENTENCES.findIndex((x) => x.id === id);
  if (s >= 0) return buildSentenceExercise(s);
  return null;
}

/** Display text for the mistakes list: the English text and its Hebrew meaning. */
export function beginnerItemLabel(id: string): { en: string; he: string } | null {
  const w = BEGINNER_WORDS.find((x) => x.id === id);
  if (w) return { en: w.en, he: w.he };
  const s = BEGINNER_SENTENCES.find((x) => x.id === id);
  return s ? { en: s.en, he: s.he } : null;
}
