import type { BeginnerLevelFilter, PracticeMode, SentenceCompletion } from '../../types/story';
import { BEGINNER_WORDS } from './words';
import { areTooSimilar } from './synonyms';
import { BEGINNER_SENTENCES } from './sentences';

export { BEGINNER_WORDS, BEGINNER_SENTENCES };

const WORD_ID_PREFIX = 'bw_';
const SENTENCE_ID_PREFIX = 'bs_';

export function beginnerIdPrefix(mode: PracticeMode): string | null {
  return mode === 'WORDS' ? WORD_ID_PREFIX : mode === 'SENTENCES' ? SENTENCE_ID_PREFIX : null;
}

/** Ids of the items in a track that belong to the chosen difficulty ('ALL' = every level). */
export function beginnerPoolIds(mode: PracticeMode, level: BeginnerLevelFilter = 'ALL'): string[] {
  const items: { id: string; lvl: number }[] =
    mode === 'WORDS' ? BEGINNER_WORDS : mode === 'SENTENCES' ? BEGINNER_SENTENCES : [];
  return items.filter((x) => level === 'ALL' || x.lvl === level).map((x) => x.id);
}

export function beginnerPoolSize(mode: PracticeMode, level: BeginnerLevelFilter = 'ALL'): number {
  return beginnerPoolIds(mode, level).length;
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
  const sameGroup = BEGINNER_WORDS.filter((x) => x.id !== word.id && x.group === word.group && x.he !== word.he && !areTooSimilar(word.en, x.en));
  const others = BEGINNER_WORDS.filter((x) => x.group !== word.group && x.he !== word.he && !areTooSimilar(word.en, x.en));
  // Wrong meanings of the same difficulty come first, so a basic word is not
  // surrounded by hard distractors (and the other way around).
  const closest = <T extends { lvl: number }>(list: T[]): T[] =>
    pickMany(list, list.length).sort((a, b) => Math.abs(a.lvl - word.lvl) - Math.abs(b.lvl - word.lvl));
  const wrong = closest(sameGroup).slice(0, 3);
  if (wrong.length < 3) wrong.push(...closest(others).slice(0, 3 - wrong.length));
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
  level: BeginnerLevelFilter = 'ALL',
): { exercise: SentenceCompletion; resetSeen: boolean; poolIds: string[] } | null {
  const poolIds = beginnerPoolIds(mode, level);
  if (poolIds.length === 0) return null;
  const all = mode === 'WORDS' ? BEGINNER_WORDS.map((x) => x.id) : BEGINNER_SENTENCES.map((x) => x.id);
  const seen = new Set(seenIds);
  let candidates = poolIds.filter((id) => !seen.has(id));
  const resetSeen = candidates.length === 0;
  if (resetSeen) candidates = poolIds;
  const id = candidates[Math.floor(Math.random() * candidates.length)];
  const index = all.indexOf(id);
  return {
    exercise: mode === 'WORDS' ? buildWordExercise(index) : buildSentenceExercise(index),
    resetSeen,
    poolIds,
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

/** Difficulty level (1..3) of a beginner word or sentence id. */
export function beginnerItemLevel(id: string): 1 | 2 | 3 | undefined {
  const w = BEGINNER_WORDS.find((x) => x.id === id);
  if (w) return w.lvl;
  const s = BEGINNER_SENTENCES.find((x) => x.id === id);
  return s?.lvl;
}
