import {
  BeginnerLevel,
  BucketStats,
  LevelFilter,
  MistakeRecord,
  PracticeMode,
  SavedWord,
  StoryLevel,
} from '../types/story';
import { PersistedState } from './storage';

const DAY_MS = 24 * 60 * 60 * 1000;

/** Sentinel storyId used for story-track sentence completions stored in mistakes[]. */
export const COMPLETION_STORY_ID = '__completion__';

/** Days until the next review after the 1st, 2nd and 3rd correct review. */
export const REVIEW_INTERVAL_DAYS = [1, 3, 7];

/** Number of recent answers looked at for the level-up suggestion. */
export const LEVEL_UP_WINDOW = 10;
/** Correct answers needed inside that window. */
export const LEVEL_UP_MIN_CORRECT = 9;

/** Rolling window of answers kept per practice mode. */
export const MODE_WINDOW = 20;
/** Level-up banner: at least this many answers in the window... */
export const MODE_READY_MIN_ANSWERS = 10;
/** ...and at least this share correct. */
export const MODE_READY_MIN_ACCURACY = 0.8;
const MODE_ORDER: PracticeMode[] = ['WORDS', 'SENTENCES', 'STORIES'];

export function modeAccuracy(p: { results: boolean[] }): number {
  return p.results.length === 0 ? 0 : p.results.filter(Boolean).length / p.results.length;
}

export function isModeReady(p: { results: boolean[] }): boolean {
  return p.results.length >= MODE_READY_MIN_ANSWERS && modeAccuracy(p) >= MODE_READY_MIN_ACCURACY;
}

export function nextMode(mode: PracticeMode): PracticeMode | null {
  const i = MODE_ORDER.indexOf(mode);
  return i >= 0 && i < MODE_ORDER.length - 1 ? MODE_ORDER[i + 1] : null;
}

const LEVEL_ORDER: StoryLevel[] = ['STARTER', 'BASIC', 'INTERMEDIATE', 'ADVANCED'];

export function localDateKey(ms: number): string {
  const d = new Date(ms);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}

/** Day streak to display: only valid if the goal was reached today or yesterday. */
export function activeDayStreak(daily: PersistedState['daily'], now: number): number {
  if (!daily.lastGoalDate) return 0;
  const today = localDateKey(now);
  const yesterday = localDateKey(now - DAY_MS);
  return daily.lastGoalDate === today || daily.lastGoalDate === yesterday
    ? daily.dayStreak
    : 0;
}

export interface TrackAnswerMeta {
  storyLevel?: StoryLevel;
  category?: string;
  beginnerLevel?: BeginnerLevel;
}

function bumpBucket(b: BucketStats | undefined, correct: boolean): BucketStats {
  return {
    answered: (b?.answered ?? 0) + 1,
    correct: (b?.correct ?? 0) + (correct ? 1 : 0),
  };
}

/**
 * Updates the daily goal / day streak, level-up window, and optional accuracy
 * breakdown buckets after one answered question. Pure: returns a new state.
 */
export function trackAnswer(
  prev: PersistedState,
  correct: boolean,
  now: number = Date.now(),
  mode: PracticeMode = 'STORIES',
  timeMs?: number,
  meta?: TrackAnswerMeta
): PersistedState {
  const today = localDateKey(now);
  const yesterday = localDateKey(now - DAY_MS);
  let daily = prev.daily;
  if (daily.date !== today) {
    daily = { ...daily, date: today, answered: 0 };
  }
  daily = { ...daily, answered: daily.answered + 1 };

  const goal = prev.settings.dailyGoal;
  if (goal > 0 && daily.answered >= goal && daily.lastGoalDate !== today) {
    const continues = daily.lastGoalDate === yesterday;
    const streak = (continues ? daily.dayStreak : 0) + 1;
    daily = {
      ...daily,
      dayStreak: streak,
      bestDayStreak: Math.max(daily.bestDayStreak, streak),
      lastGoalDate: today,
    };
  }

  const old = prev.modeProgress[mode];
  const modeProgress = {
    ...prev.modeProgress,
    [mode]: {
      ...old,
      results: [...old.results, correct].slice(-MODE_WINDOW),
      total: old.total + 1,
    },
  };

  let levelProgress = prev.levelProgress;
  const level = prev.settings.selectedLevel;
  if (mode !== 'STORIES') {
    // Beginner answers do not count toward the story sub-level suggestion.
  } else if (level === 'ALL') {
    levelProgress = { level, results: [] };
  } else {
    const base = levelProgress.level === level ? levelProgress.results : [];
    levelProgress = {
      level,
      results: [...base, correct].slice(-LEVEL_UP_WINDOW),
    };
  }
  const activity: Record<string, number> = { ...prev.activity, [today]: (prev.activity[today] ?? 0) + 1 };
  const cutoff = localDateKey(now - 14 * DAY_MS);
  for (const k of Object.keys(activity)) if (k < cutoff) delete activity[k];

  let answerTime = prev.answerTime;
  if (typeof timeMs === 'number' && timeMs > 0) {
    const t = prev.answerTime[mode];
    answerTime = { ...prev.answerTime, [mode]: { ms: t.ms + timeMs, n: t.n + 1 } };
  }

  let statsByStoryLevel = prev.statsByStoryLevel;
  if (meta?.storyLevel) {
    statsByStoryLevel = {
      ...statsByStoryLevel,
      [meta.storyLevel]: bumpBucket(statsByStoryLevel[meta.storyLevel], correct),
    };
  }

  let statsByCategory = prev.statsByCategory;
  if (meta?.category?.trim()) {
    const key = meta.category.trim();
    statsByCategory = {
      ...statsByCategory,
      [key]: bumpBucket(statsByCategory[key], correct),
    };
  }

  let statsByBeginnerLevel = prev.statsByBeginnerLevel;
  if ((mode === 'WORDS' || mode === 'SENTENCES') && meta?.beginnerLevel) {
    statsByBeginnerLevel = {
      ...statsByBeginnerLevel,
      [mode]: {
        ...statsByBeginnerLevel[mode],
        [meta.beginnerLevel]: bumpBucket(statsByBeginnerLevel[mode][meta.beginnerLevel], correct),
      },
    };
  }

  return {
    ...prev,
    daily,
    levelProgress,
    modeProgress,
    activity,
    answerTime,
    statsByStoryLevel,
    statsByBeginnerLevel,
    statsByCategory,
  };
}

/** Answers per day for the last 7 days, oldest first. */
export function lastSevenDays(
  activity: Record<string, number>,
  now: number
): { label: string; count: number; today: boolean }[] {
  const names = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'];
  const out: { label: string; count: number; today: boolean }[] = [];
  for (let i = 6; i >= 0; i--) {
    const t = now - i * DAY_MS;
    out.push({ label: names[new Date(t).getDay()], count: activity[localDateKey(t)] ?? 0, today: i === 0 });
  }
  return out;
}

export function formatSeconds(ms: number): string {
  const s = ms / 1000;
  return s < 10 ? `${s.toFixed(1)} שנ׳` : `${Math.round(s)} שנ׳`;
}

export function nextLevel(level: LevelFilter): StoryLevel | null {
  if (level === 'ALL') return null;
  const idx = LEVEL_ORDER.indexOf(level);
  return idx >= 0 && idx < LEVEL_ORDER.length - 1 ? LEVEL_ORDER[idx + 1] : null;
}

export function shouldSuggestLevelUp(state: PersistedState): StoryLevel | null {
  const lp = state.levelProgress;
  if (lp.level !== state.settings.selectedLevel) return null;
  if (lp.results.length < LEVEL_UP_WINDOW) return null;
  const correct = lp.results.filter(Boolean).length;
  if (correct < LEVEL_UP_MIN_CORRECT) return null;
  return nextLevel(lp.level);
}

export function isDue(m: MistakeRecord, now: number): boolean {
  return (m.dueAt ?? 0) <= now;
}

export function newMistakeFields(now: number): Pick<MistakeRecord, 'box' | 'dueAt'> {
  return { box: 0, dueAt: now };
}

/**
 * Spaced repetition after a correct answer to a question on the mistakes list:
 * moves it to the next box (longer interval) or removes it once mastered.
 */
export function advanceMistakes(
  mistakes: MistakeRecord[],
  storyId: string,
  questionId: string,
  now: number
): MistakeRecord[] {
  const out: MistakeRecord[] = [];
  for (const m of mistakes) {
    if (m.storyId !== storyId || m.questionId !== questionId) {
      out.push(m);
      continue;
    }
    const box = (m.box ?? 0) + 1;
    if (box > REVIEW_INTERVAL_DAYS.length) continue; // mastered, drop it
    out.push({ ...m, box, dueAt: now + REVIEW_INTERVAL_DAYS[box - 1] * DAY_MS });
  }
  return out;
}

/** Records a wrong or correct answer on a story-track sentence completion mistake entry. */
export function recordCompletionMistake(
  mistakes: MistakeRecord[],
  exercise: { id: string; sentence: string; options: string[]; correctIndex: number; explanationHe: string },
  selectedOptionText: string,
  correct: boolean,
  now: number = Date.now()
): MistakeRecord[] {
  if (correct) {
    return advanceMistakes(mistakes, COMPLETION_STORY_ID, exercise.id, now);
  }
  const entry: MistakeRecord = {
    storyId: COMPLETION_STORY_ID,
    storyTitleHe: 'השלמת משפט',
    questionId: exercise.id,
    kind: 'completion',
    completionId: exercise.id,
    promptEn: exercise.sentence,
    wrongOptionText: selectedOptionText,
    correctOptionText: exercise.options[exercise.correctIndex] ?? '',
    explanationHe: exercise.explanationHe,
    timestamp: now,
    ...newMistakeFields(now),
  };
  return [
    entry,
    ...mistakes.filter((m) => !(m.storyId === COMPLETION_STORY_ID && m.questionId === exercise.id)),
  ];
}

export function daysUntil(dueAt: number, now: number): number {
  return Math.max(1, Math.ceil((dueAt - now) / DAY_MS));
}

/** Correct answers in a row that remove a word/sentence from the mistakes list. */
export const BEGINNER_MASTERY_CORRECT = 2;

/**
 * Word/sentence mistakes. A wrong answer adds the item (or raises its wrongCount and
 * resets its streak). A correct answer on a listed item adds 1 to its streak, and at
 * BEGINNER_MASTERY_CORRECT it leaves the list. Pure.
 */
export function recordBeginnerResult(
  prev: PersistedState,
  exercise: { id: string; kind?: 'word' | 'sentence' },
  correct: boolean,
  now: number = Date.now()
): PersistedState {
  if (exercise.kind !== 'word' && exercise.kind !== 'sentence') return prev;
  const existing = prev.beginnerMistakes[exercise.id];
  if (!correct) {
    return {
      ...prev,
      beginnerMistakes: {
        ...prev.beginnerMistakes,
        [exercise.id]: {
          id: exercise.id,
          kind: exercise.kind,
          wrongCount: (existing?.wrongCount ?? 0) + 1,
          consecutiveCorrect: 0,
          lastWrongAt: now,
        },
      },
    };
  }
  if (!existing) return prev;
  const streak = existing.consecutiveCorrect + 1;
  if (streak >= BEGINNER_MASTERY_CORRECT) {
    const rest = { ...prev.beginnerMistakes };
    delete rest[exercise.id];
    return { ...prev, beginnerMistakes: rest, beginnerMastered: prev.beginnerMastered + 1 };
  }
  return {
    ...prev,
    beginnerMistakes: { ...prev.beginnerMistakes, [exercise.id]: { ...existing, consecutiveCorrect: streak } },
  };
}

/** Open mistakes of one beginner mode, most wrong first. */
export function openBeginnerMistakes(
  state: PersistedState,
  mode: PracticeMode
): import('../types/story').BeginnerMistake[] {
  const kind = mode === 'WORDS' ? 'word' : mode === 'SENTENCES' ? 'sentence' : null;
  if (!kind) return [];
  return Object.values(state.beginnerMistakes)
    .filter((m) => m.kind === kind)
    .sort((a, b) => b.wrongCount - a.wrongCount || b.lastWrongAt - a.lastWrongAt);
}

/** Adds or removes a word from the user's saved vocabulary list (case-insensitive by English word). */
export function toggleSavedWord(
  savedWords: SavedWord[],
  word: { en: string; he: string; storyId?: string },
  now: number = Date.now()
): SavedWord[] {
  const en = word.en.trim();
  const he = word.he.trim();
  if (!en || !he) return savedWords;
  const key = en.toLowerCase();
  if (savedWords.some((w) => w.en.toLowerCase() === key)) {
    return savedWords.filter((w) => w.en.toLowerCase() !== key);
  }
  return [{ en, he, storyId: word.storyId, addedAt: now }, ...savedWords];
}

export function isWordSaved(savedWords: SavedWord[], en: string): boolean {
  const key = en.trim().toLowerCase();
  return savedWords.some((w) => w.en.toLowerCase() === key);
}

/** Removes items from `seenIds` that belong to `poolIds`, leaving all other tracks intact. */
export function resetSeenForPool(seenIds: string[], poolIds: Iterable<string>): string[] {
  const pool = new Set(poolIds);
  return seenIds.filter((id) => !pool.has(id));
}

export function bucketAccuracy(b: BucketStats | undefined): number | null {
  if (!b || b.answered === 0) return null;
  return Math.round((b.correct / b.answered) * 100);
}
