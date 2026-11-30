import {
  BeginnerLevelFilter,
  BeginnerMistake,
  BeginnerTrack,
  DailyProgress,
  ExamResult,
  LevelProgress,
  MistakeRecord,
  ModeProgress,
  PracticeMode,
  UserSettings,
  UserStats,
} from '../types/story';

const STORAGE_KEY = 'meimad_english_reader_state_v1';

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
  /** Answers per local day (about 14 days kept). One shared counter for all tracks. */
  activity: Record<string, number>;
  /** Total answer time and count per practice mode. */
  answerTime: Record<PracticeMode, { ms: number; n: number }>;
  /** Personal bests for stories. */
  bests: { storyScore: number; fastAvgMs: number | null };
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
  autoRead: true,
  soundAndHapticsEnabled: true,
  allowRepeatsAfterCycle: false,
  selectedLevel: 'ALL',
  beginnerLevels: { WORDS: 'ALL', SENTENCES: 'ALL' },
  timeoutBehavior: 'mistake',
  dailyGoal: 10,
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
  activity: {},
  answerTime: {
    WORDS: { ms: 0, n: 0 },
    SENTENCES: { ms: 0, n: 0 },
    STORIES: { ms: 0, n: 0 },
  },
  bests: { storyScore: 0, fastAvgMs: null },
};

/** Older saves have only darkMode: keep a chosen dark theme, otherwise follow the phone. */
function cleanBeginnerLevel(v: unknown): BeginnerLevelFilter {
  return v === 1 || v === 2 || v === 3 ? v : 'ALL';
}

function migrateSettings(merged: UserSettings, saved: Partial<UserSettings> | undefined): UserSettings {
  const savedLevels = (saved?.beginnerLevels ?? {}) as Partial<Record<BeginnerTrack, unknown>>;
  const withLevels: UserSettings = {
    ...merged,
    beginnerLevels: {
      WORDS: cleanBeginnerLevel(savedLevels.WORDS),
      SENTENCES: cleanBeginnerLevel(savedLevels.SENTENCES),
    },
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

export function loadPersistedState(): PersistedState {
  if (typeof window === 'undefined') return DEFAULT_PERSISTED_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      stats: { ...DEFAULT_STATS, ...(parsed.stats || {}) },
      settings: migrateSettings({ ...DEFAULT_SETTINGS, ...(parsed.settings || {}) }, parsed.settings),
      seenStoryIds: Array.isArray(parsed.seenStoryIds) ? parsed.seenStoryIds : [],
      seenCompletionIds: Array.isArray(parsed.seenCompletionIds) ? parsed.seenCompletionIds : [],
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
      lastSeenNewsId:
        typeof (parsed as { lastSeenNewsId?: unknown }).lastSeenNewsId === 'string'
          ? ((parsed as { lastSeenNewsId: string }).lastSeenNewsId)
          : null,
      activity: loadActivity((parsed as { activity?: unknown }).activity),
      answerTime: loadAnswerTime((parsed as { answerTime?: unknown }).answerTime),
      bests: loadBests((parsed as { bests?: unknown }).bests),
    };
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
