import { LevelFilter, MistakeRecord, StoryLevel } from '../types/story';
import { PersistedState } from './storage';

const DAY_MS = 24 * 60 * 60 * 1000;

/** Days until the next review after the 1st, 2nd and 3rd correct review. */
export const REVIEW_INTERVAL_DAYS = [1, 3, 7];

/** Number of recent answers looked at for the level-up suggestion. */
export const LEVEL_UP_WINDOW = 10;
/** Correct answers needed inside that window. */
export const LEVEL_UP_MIN_CORRECT = 9;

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

/**
 * Updates the daily goal / day streak and the level-up window after one
 * answered question. Pure: returns a new state.
 */
export function trackAnswer(
  prev: PersistedState,
  correct: boolean,
  now: number = Date.now()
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

  let levelProgress = prev.levelProgress;
  const level = prev.settings.selectedLevel;
  if (level === 'ALL') {
    levelProgress = { level, results: [] };
  } else {
    const base = levelProgress.level === level ? levelProgress.results : [];
    levelProgress = {
      level,
      results: [...base, correct].slice(-LEVEL_UP_WINDOW),
    };
  }
  return { ...prev, daily, levelProgress };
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

export function daysUntil(dueAt: number, now: number): number {
  return Math.max(1, Math.ceil((dueAt - now) / DAY_MS));
}
