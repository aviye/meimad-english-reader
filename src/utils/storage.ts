import {
  DailyProgress,
  ExamResult,
  LevelProgress,
  MistakeRecord,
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
  examResults: ExamResult[];
  hasCompletedTutorial: boolean;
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
  betaChannel: false,
  soundAndHapticsEnabled: true,
  allowRepeatsAfterCycle: false,
  selectedLevel: 'ALL',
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

export const DEFAULT_PERSISTED_STATE: PersistedState = {
  stats: DEFAULT_STATS,
  settings: DEFAULT_SETTINGS,
  seenStoryIds: [],
  seenCompletionIds: [],
  mistakes: [],
  daily: DEFAULT_DAILY,
  levelProgress: { level: 'ALL', results: [] },
  examResults: [],
  hasCompletedTutorial: false,
};

export function loadPersistedState(): PersistedState {
  if (typeof window === 'undefined') return DEFAULT_PERSISTED_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      stats: { ...DEFAULT_STATS, ...(parsed.stats || {}) },
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
      seenStoryIds: Array.isArray(parsed.seenStoryIds) ? parsed.seenStoryIds : [],
      seenCompletionIds: Array.isArray(parsed.seenCompletionIds) ? parsed.seenCompletionIds : [],
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
      daily: { ...DEFAULT_DAILY, ...(parsed.daily || {}) },
      levelProgress:
        parsed.levelProgress && Array.isArray(parsed.levelProgress.results)
          ? parsed.levelProgress
          : { level: 'ALL', results: [] },
      examResults: Array.isArray(parsed.examResults) ? parsed.examResults : [],
      hasCompletedTutorial: Boolean(parsed.hasCompletedTutorial),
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
