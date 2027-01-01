import {
  BeginnerLevel,
  BeginnerLevelFilter,
  BeginnerMistake,
  BeginnerTrack,
  BucketStats,
  DailyProgress,
  ExamResult,
  LessonProgress,
  LevelProgress,
  MistakeRecord,
  ModeProgress,
  PracticeMode,
  SavedWord,
  StoryLevel,
  UserSettings,
  UserStats,
} from '../types/story';
import { readLegacyOpenedLessons } from './lessonsStorage';

export const STORAGE_KEY = 'meimad_english_reader_state_v1';

export interface PersistedState {
  stats: UserStats;
  settings: UserSettings;
  seenStoryIds: string[];
  seenCompletionIds: string[];
  mistakes: MistakeRecord[];
  daily: DailyProgress;
  levelProgress: LevelProgress;
  /** Last 20 answers per practice mode (words / sentences / stories). */
  modeProgress: Record<PracticeMode, ModeProgress>;
  examResults: ExamResult[];
  /** Open word/sentence mistakes by item id. */
  beginnerMistakes: Record<string, BeginnerMistake>;
  /** Number of word/sentence mistakes that graduated (2 correct in a row). */
  beginnerMastered: number;
  hasCompletedTutorial: boolean;
  /** Id of the last 'what's new' note the user saw (null = never). */
  lastSeenNewsId: string | null;
  /** The one-time offer to turn the daily reminder on has been answered. */
  reminderPromptSeen: boolean;
  /** Answers per local day (about 14 days kept). One shared counter for all tracks. */
  activity: Record<string, number>;
  /** Total answer time and count per practice mode. */
  answerTime: Record<PracticeMode, { ms: number; n: number }>;
  /** Personal bests for stories. */
  bests: { storyScore: number; fastAvgMs: number | null };
  /** Words bookmarked from stories or practice for Flashcards review. */
  savedWords: SavedWord[];
  /** Pronunciation lessons opened and quiz-passed flags. */
  lessons: LessonProgress;
  /** Accuracy breakdown by story level. */
  statsByStoryLevel: Partial<Record<StoryLevel, BucketStats>>;
  /** Accuracy breakdown by beginner track and level (1..3). */
  statsByBeginnerLevel: Record<BeginnerTrack, Partial<Record<BeginnerLevel, BucketStats>>>;
  /** Accuracy breakdown by story category (categoryHe). */
  statsByCategory: Record<string, BucketStats>;
}

export const DEFAULT_STATS: UserStats = {
  score: 0,
  totalAnswered: 0,
  correctAnswered: 0,
  currentStreak: 0,
  bestStreak: 0,
};

export const DEFAULT_SETTINGS: UserSettings = {
  timerSeconds: 180,
  fontScale: 1.0,
  challengeMode: false,
  hideHebrewTitles: false,
  darkMode: false,
  themeMode: 'system',
  betaChannel: false,
  mode: 'STORIES',
  ttsRate: 0.95,
  soundAndHapticsEnabled: true,
  allowRepeatsAfterCycle: false,
  selectedLevel: 'ALL',
  storyCategoryFilter: 'ALL',
  beginnerLevels: { WORDS: 'ALL', SENTENCES: 'ALL' },
  timeoutBehavior: 'mistake',
  dailyGoal: 10,
  reminderEnabled: false,
  reminderHour: 20,
  reminderMinute: 0,
  contentType: 'MIXED',
  userName: null,
};

export const DEFAULT_DAILY: DailyProgress = {
  date: '',
  answered: 0,
  dayStreak: 0,
  bestDayStreak: 0,
  lastGoalDate: null,
};

const EMPTY_MODE: ModeProgress = { results: [], total: 0, dismissedAtTotal: null };
export const DEFAULT_MODE_PROGRESS: Record<PracticeMode, ModeProgress> = {
  WORDS: EMPTY_MODE,
  SENTENCES: EMPTY_MODE,
  STORIES: EMPTY_MODE,
};

export const DEFAULT_LESSONS: LessonProgress = {
  opened: {},
  quizPassed: {},
};

const STORY_LEVELS: StoryLevel[] = ['STARTER', 'BASIC', 'INTERMEDIATE', 'ADVANCED'];

function loadActivity(raw: unknown): Record<string, number> {
  const out: Record<string, number> = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(k) && typeof v === 'number' && v > 0) out[k] = v;
  }
  return out;
}

function loadAnswerTime(raw: unknown): PersistedState['answerTime'] {
  const out: PersistedState['answerTime'] = {
    WORDS: { ms: 0, n: 0 },
    SENTENCES: { ms: 0, n: 0 },
    STORIES: { ms: 0, n: 0 },
  };
  if (!raw || typeof raw !== 'object') return out;
  for (const m of ['WORDS', 'SENTENCES', 'STORIES'] as const) {
    const v = (raw as Record<string, { ms?: unknown; n?: unknown }>)[m];
    if (v && typeof v.ms === 'number' && typeof v.n === 'number') out[m] = { ms: v.ms, n: v.n };
  }
  return out;
}

function loadBests(raw: unknown): PersistedState['bests'] {
  const r = (raw && typeof raw === 'object' ? raw : {}) as { storyScore?: unknown; fastAvgMs?: unknown };
  return {
    storyScore: typeof r.storyScore === 'number' ? r.storyScore : 0,
    fastAvgMs: typeof r.fastAvgMs === 'number' ? r.fastAvgMs : null,
  };
}

function loadModeProgress(raw: unknown): Record<PracticeMode, ModeProgress> {
  const out = { ...DEFAULT_MODE_PROGRESS };
  if (!raw || typeof raw !== 'object') return out;
  for (const m of ['WORDS', 'SENTENCES', 'STORIES'] as const) {
    const v = (raw as Record<string, Partial<ModeProgress>>)[m];
    if (v && Array.isArray(v.results)) {
      out[m] = {
        results: v.results.filter((x) => typeof x === 'boolean').slice(-20),
        total: typeof v.total === 'number' ? v.total : v.results.length,
        dismissedAtTotal: typeof v.dismissedAtTotal === 'number' ? v.dismissedAtTotal : null,
      };
    }
  }
  return out;
}

function loadSavedWords(raw: unknown): SavedWord[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: SavedWord[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const w = item as Partial<SavedWord>;
    if (typeof w.en !== 'string' || typeof w.he !== 'string') continue;
    const en = w.en.trim();
    const he = w.he.trim();
    if (!en || !he) continue;
    const key = en.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({
      en,
      he,
      storyId: typeof w.storyId === 'string' ? w.storyId : undefined,
      addedAt: typeof w.addedAt === 'number' ? w.addedAt : Date.now(),
    });
  }
  return out;
}

function loadBooleanMap(raw: unknown): Record<string, boolean> {
  const out: Record<string, boolean> = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (v === true) out[k] = true;
  }
  return out;
}

function loadLessons(raw: unknown, mergeLegacy: boolean): LessonProgress {
  const legacy = mergeLegacy ? readLegacyOpenedLessons() : {};
  if (!raw || typeof raw !== 'object') {
    return { opened: legacy, quizPassed: {} };
  }
  const r = raw as Partial<LessonProgress>;
  return {
    opened: { ...legacy, ...loadBooleanMap(r.opened) },
    quizPassed: loadBooleanMap(r.quizPassed),
  };
}

function loadBucket(raw: unknown): BucketStats | null {
  if (!raw || typeof raw !== 'object') return null;
  const b = raw as Partial<BucketStats>;
  if (typeof b.answered !== 'number' || typeof b.correct !== 'number') return null;
  if (b.answered < 0 || b.correct < 0) return null;
  return { answered: b.answered, correct: Math.min(b.correct, b.answered) };
}

function loadStoryLevelStats(raw: unknown): Partial<Record<StoryLevel, BucketStats>> {
  const out: Partial<Record<StoryLevel, BucketStats>> = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const lvl of STORY_LEVELS) {
    const b = loadBucket((raw as Record<string, unknown>)[lvl]);
    if (b) out[lvl] = b;
  }
  return out;
}

function loadBeginnerLevelStats(
  raw: unknown
): Record<BeginnerTrack, Partial<Record<BeginnerLevel, BucketStats>>> {
  const out: Record<BeginnerTrack, Partial<Record<BeginnerLevel, BucketStats>>> = {
    WORDS: {},
    SENTENCES: {},
  };
  if (!raw || typeof raw !== 'object') return out;
  for (const track of ['WORDS', 'SENTENCES'] as const) {
    const t = (raw as Record<string, unknown>)[track];
    if (!t || typeof t !== 'object') continue;
    for (const lvl of [1, 2, 3] as const) {
      const b = loadBucket((t as Record<string, unknown>)[String(lvl)]);
      if (b) out[track][lvl] = b;
    }
  }
  return out;
}

function loadCategoryStats(raw: unknown): Record<string, BucketStats> {
  const out: Record<string, BucketStats> = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const b = loadBucket(v);
    if (b) out[k] = b;
  }
  return out;
}

export const DEFAULT_PERSISTED_STATE: PersistedState = {
  stats: DEFAULT_STATS,
  settings: DEFAULT_SETTINGS,
  seenStoryIds: [],
  seenCompletionIds: [],
  mistakes: [],
  daily: DEFAULT_DAILY,
  levelProgress: { level: 'ALL', results: [] },
  modeProgress: DEFAULT_MODE_PROGRESS,
  examResults: [],
  beginnerMistakes: {},
  beginnerMastered: 0,
  hasCompletedTutorial: false,
  lastSeenNewsId: null,
  reminderPromptSeen: false,
  activity: {},
  answerTime: {
    WORDS: { ms: 0, n: 0 },
    SENTENCES: { ms: 0, n: 0 },
    STORIES: { ms: 0, n: 0 },
  },
  bests: { storyScore: 0, fastAvgMs: null },
  savedWords: [],
  lessons: DEFAULT_LESSONS,
  statsByStoryLevel: {},
  statsByBeginnerLevel: { WORDS: {}, SENTENCES: {} },
  statsByCategory: {},
};

/** Older saves have only darkMode: keep a chosen dark theme, otherwise follow the phone. */
function cleanBeginnerLevel(v: unknown): BeginnerLevelFilter {
  return v === 1 || v === 2 || v === 3 ? v : 'ALL';
}

function clampInt(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  const n = Math.round(value);
  return n < min ? min : n > max ? max : n;
}

function migrateSettings(merged: UserSettings, saved: Partial<UserSettings> | undefined): UserSettings {
  const savedLevels = (saved?.beginnerLevels ?? {}) as Partial<Record<BeginnerTrack, unknown>>;
  const withLevels: UserSettings = {
    ...merged,
    storyCategoryFilter:
      typeof saved?.storyCategoryFilter === 'string' && saved.storyCategoryFilter.trim()
        ? saved.storyCategoryFilter
        : 'ALL',
    beginnerLevels: {
      WORDS: cleanBeginnerLevel(savedLevels.WORDS),
      SENTENCES: cleanBeginnerLevel(savedLevels.SENTENCES),
    },
    reminderEnabled: saved?.reminderEnabled === true,
    reminderHour: clampInt(saved?.reminderHour, 0, 23, DEFAULT_SETTINGS.reminderHour),
    reminderMinute: clampInt(saved?.reminderMinute, 0, 59, DEFAULT_SETTINGS.reminderMinute),
  };
  if (saved && saved.themeMode === undefined) {
    return { ...withLevels, themeMode: saved.darkMode ? 'dark' : 'system' };
  }
  return withLevels;
}

function loadBeginnerMistakes(raw: unknown): Record<string, BeginnerMistake> {
  const out: Record<string, BeginnerMistake> = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const [id, v] of Object.entries(raw as Record<string, Partial<BeginnerMistake>>)) {
    if (!v || (v.kind !== 'word' && v.kind !== 'sentence')) continue;
    out[id] = {
      id,
      kind: v.kind,
      wrongCount: typeof v.wrongCount === 'number' ? v.wrongCount : 1,
      consecutiveCorrect: typeof v.consecutiveCorrect === 'number' ? v.consecutiveCorrect : 0,
      lastWrongAt: typeof v.lastWrongAt === 'number' ? v.lastWrongAt : 0,
    };
  }
  return out;
}

/** Sanitizes and migrates an arbitrary parsed object into a safe PersistedState. */
export function normalizePersistedState(
  raw: unknown,
  opts?: { mergeLegacyLessons?: boolean }
): PersistedState {
  if (!raw || typeof raw !== 'object') return DEFAULT_PERSISTED_STATE;
  const parsed = raw as Partial<PersistedState>;
  return {
    stats: { ...DEFAULT_STATS, ...(parsed.stats || {}) },
    settings: migrateSettings({ ...DEFAULT_SETTINGS, ...(parsed.settings || {}) }, parsed.settings),
    seenStoryIds: Array.isArray(parsed.seenStoryIds)
      ? parsed.seenStoryIds.filter((x): x is string => typeof x === 'string')
      : [],
    seenCompletionIds: Array.isArray(parsed.seenCompletionIds)
      ? parsed.seenCompletionIds.filter((x): x is string => typeof x === 'string')
      : [],
    mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
    daily: { ...DEFAULT_DAILY, ...(parsed.daily || {}) },
    levelProgress:
      parsed.levelProgress && Array.isArray(parsed.levelProgress.results)
        ? parsed.levelProgress
        : { level: 'ALL', results: [] },
    modeProgress: loadModeProgress((parsed as { modeProgress?: unknown }).modeProgress),
    examResults: Array.isArray(parsed.examResults) ? parsed.examResults : [],
    beginnerMistakes: loadBeginnerMistakes((parsed as { beginnerMistakes?: unknown }).beginnerMistakes),
    beginnerMastered:
      typeof (parsed as { beginnerMastered?: unknown }).beginnerMastered === 'number'
        ? (parsed as { beginnerMastered: number }).beginnerMastered
        : 0,
    hasCompletedTutorial: Boolean(parsed.hasCompletedTutorial),
    reminderPromptSeen: (parsed as { reminderPromptSeen?: unknown }).reminderPromptSeen === true,
    lastSeenNewsId:
      typeof (parsed as { lastSeenNewsId?: unknown }).lastSeenNewsId === 'string'
        ? (parsed as { lastSeenNewsId: string }).lastSeenNewsId
        : null,
    activity: loadActivity((parsed as { activity?: unknown }).activity),
    answerTime: loadAnswerTime((parsed as { answerTime?: unknown }).answerTime),
    bests: loadBests((parsed as { bests?: unknown }).bests),
    savedWords: loadSavedWords((parsed as { savedWords?: unknown }).savedWords),
    lessons: loadLessons((parsed as { lessons?: unknown }).lessons, Boolean(opts?.mergeLegacyLessons)),
    statsByStoryLevel: loadStoryLevelStats((parsed as { statsByStoryLevel?: unknown }).statsByStoryLevel),
    statsByBeginnerLevel: loadBeginnerLevelStats(
      (parsed as { statsByBeginnerLevel?: unknown }).statsByBeginnerLevel
    ),
    statsByCategory: loadCategoryStats((parsed as { statsByCategory?: unknown }).statsByCategory),
  };
}

export function loadPersistedState(): PersistedState {
  if (typeof window === 'undefined') return DEFAULT_PERSISTED_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        ...DEFAULT_PERSISTED_STATE,
        lessons: loadLessons(undefined, true),
      };
    }
    return normalizePersistedState(JSON.parse(raw), { mergeLegacyLessons: true });
  } catch {
    return DEFAULT_PERSISTED_STATE;
  }
}

export function savePersistedState(state: PersistedState) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}
