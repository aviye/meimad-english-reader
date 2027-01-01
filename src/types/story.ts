export type StoryLevel = 'STARTER' | 'BASIC' | 'INTERMEDIATE' | 'ADVANCED';
export type PracticeMode = 'WORDS' | 'SENTENCES' | 'STORIES';
export type LevelFilter = 'ALL' | StoryLevel;
/** Difficulty inside the words and sentences tracks: 1 very basic, 2 everyday, 3 harder. */
export type BeginnerLevel = 1 | 2 | 3;
export type BeginnerLevelFilter = 'ALL' | BeginnerLevel;
export type BeginnerTrack = 'WORDS' | 'SENTENCES';
export const BEGINNER_LEVEL_OPTIONS: { value: BeginnerLevelFilter; labelHe: string }[] = [
  { value: 'ALL', labelHe: 'הכל' },
  { value: 1, labelHe: 'בסיסי' },
  { value: 2, labelHe: 'בינוני' },
  { value: 3, labelHe: 'מתקדם' },
];
/** Short labels for the story-level chips (same levels as the settings list). */
export const STORY_LEVEL_CHIPS: { value: LevelFilter; labelHe: string }[] = [
  { value: 'ALL', labelHe: 'הכל' },
  { value: 'STARTER', labelHe: 'קצרים' },
  { value: 'BASIC', labelHe: 'קלים מאוד' },
  { value: 'INTERMEDIATE', labelHe: 'קלים' },
  { value: 'ADVANCED', labelHe: 'רגיל' },
];

export interface WordBankItem {
  en: string;
  he: string;
}

export type ExamQuestionType = 'detail' | 'cause_effect' | 'main_idea' | 'example';

export interface ComprehensionQuestion {
  id: string;
  promptEn: string;
  promptHe?: string;
  options: string[];
  correctIndex: number;
  evidenceSentenceIndices: number[];
  explanationHe: string;
  /** Which of the four exam question types this question practises. Set on course texts. */
  examType?: ExamQuestionType;
}

export interface Story {
  id: string;
  /** Set on the texts that belong to a week of the course (2-10). */
  courseWeek?: number;
  titleHe: string;
  instructionHe: string;
  categoryHe: string;
  level: StoryLevel;
  sentences: string[];
  wordBank: WordBankItem[];
  questions: ComprehensionQuestion[];
}

export interface PresentedQuestion extends ComprehensionQuestion {
  /** Maps displayed option index -> original option index */
  originalIndices: number[];
}

export interface PresentedStory extends Omit<Story, 'questions'> {
  questions: PresentedQuestion[];
}

export interface StoryQuestionResult {
  questionId: string;
  promptEn: string;
  status: 'correct' | 'incorrect' | 'timed_out';
  selectedOptionText: string | null;
  correctOptionText: string;
  explanationHe: string;
  pointsEarned: number;
  /** Milliseconds from showing the question to answering it. */
  timeMs?: number;
}

export interface MistakeRecord {
  storyId: string;
  storyTitleHe: string;
  questionId: string;
  promptEn: string;
  wrongOptionText: string;
  correctOptionText: string;
  explanationHe: string;
  timestamp: number;
  /** 'story' (default for legacy saves) or 'completion' for story-track sentence completions. */
  kind?: 'story' | 'completion';
  /** Set when kind === 'completion'. */
  completionId?: string;
  /** Spaced repetition: number of correct reviews in a row (0 = new mistake). */
  box?: number;
  /** Spaced repetition: time (ms) when the question is ready for review again. */
  dueAt?: number;
}

export interface SavedWord {
  en: string;
  he: string;
  storyId?: string;
  addedAt: number;
}

export interface LessonProgress {
  opened: Record<string, boolean>;
  quizPassed: Record<string, boolean>;
}

export interface BucketStats {
  answered: number;
  correct: number;
}

/** Mistake tracking for words and sentences. Leaves the list after 2 correct answers in a row. */
export interface BeginnerMistake {
  id: string;
  kind: 'word' | 'sentence';
  wrongCount: number;
  consecutiveCorrect: number;
  lastWrongAt: number;
}

export interface UserStats {
  score: number;
  totalAnswered: number;
  correctAnswered: number;
  currentStreak: number;
  bestStreak: number;
}

export interface UserSettings {
  timerSeconds: number;
  fontScale: number;
  challengeMode: boolean;
  hideHebrewTitles: boolean;
  darkMode: boolean;
  /** Colour theme: follow the phone, or force light or dark. */
  themeMode: 'system' | 'light' | 'dark';
  /** Receives experimental live updates before everyone else. */
  betaChannel: boolean;
  /** Main practice type: single words, short sentences or stories. */
  mode: PracticeMode;
  /** Speech speed for read-aloud (1 = normal). */
  ttsRate: number;
  soundAndHapticsEnabled: boolean;
  allowRepeatsAfterCycle: boolean;
  selectedLevel: LevelFilter;
  /** Story topic filter ('ALL' or a categoryHe value). */
  storyCategoryFilter: string;
  /** Difficulty chosen separately for the words and the sentences track. */
  beginnerLevels: Record<BeginnerTrack, BeginnerLevelFilter>;
  /** What happens to an unanswered question when the story timer runs out. */
  timeoutBehavior: TimeoutBehavior;
  /** Daily goal in answered questions. 0 = no daily goal. */
  dailyGoal: number;
  /** Local reminder at a fixed time. Android only; the time is device-local. */
  reminderEnabled: boolean;
  /** Hour 0-23 and minute 0-59 for the daily reminder. */
  reminderHour: number;
  reminderMinute: number;
  /** What the normal rotation serves (exam mode always mixes both). */
  contentType: ContentType;
  /** Name for the greeting. null = not asked yet, empty = skipped. */
  userName: string | null;
}

export type ContentType = 'MIXED' | 'STORIES' | 'COMPLETIONS';

export const CONTENT_TYPE_OPTIONS: { value: ContentType; labelHe: string }[] = [
  { value: 'STORIES', labelHe: 'סיפורים בלבד' },
  { value: 'COMPLETIONS', labelHe: 'שאלות השלמה בלבד' },
  { value: 'MIXED', labelHe: 'מעורבב' },
];

export type TimeoutBehavior = 'mistake' | 'ignore';

export type AnswerOutcome =
  | { status: 'unanswered' }
  | { status: 'correct'; selectedIndex: number; pointsEarned: number }
  | { status: 'incorrect'; selectedIndex: number; correctIndex: number }
  | { status: 'timed_out'; correctIndex: number };

export type AudioStatus =
  | 'idle'
  | 'loading'
  | 'playing_google'
  | 'playing_device'
  | 'paused'
  | 'error';

export interface AudioState {
  status: AudioStatus;
  activeSentenceIndex: number | null;
  statusMessageHe: string;
}

export const LEVEL_LABELS_HE: Record<StoryLevel, string> = {
  STARTER: 'קצרים וקלים מאוד',
  BASIC: 'מילים קלות מאוד',
  INTERMEDIATE: 'מילים קלות',
  ADVANCED: 'רגיל',
};

export const LEVEL_FILTER_OPTIONS: { value: LevelFilter; labelHe: string }[] = [
  { value: 'ALL', labelHe: 'כל הרמות' },
  { value: 'STARTER', labelHe: 'קצרים וקלים מאוד' },
  { value: 'BASIC', labelHe: 'מילים קלות מאוד' },
  { value: 'INTERMEDIATE', labelHe: 'מילים קלות' },
  { value: 'ADVANCED', labelHe: 'רגיל' },
];

export interface TimerPreset {
  seconds: number;
  labelHe: string;
}

export const TIMER_PRESETS: TimerPreset[] = [
  { seconds: 0, labelHe: 'ללא הגבלת זמן' },
  { seconds: 60, labelHe: 'דקה אחת' },
  { seconds: 120, labelHe: '2 דקות' },
  { seconds: 180, labelHe: '3 דקות' },
  { seconds: 300, labelHe: '5 דקות' },
];

/** Fill-in-the-blank exercise served in place of a story. The blank is "___". */
export interface SentenceCompletion {
  id: string;
  level: StoryLevel;
  sentence: string;
  options: string[];
  correctIndex: number;
  sentenceHe: string;
  explanationHe: string;
  /** Beginner items only: a word or a short sentence with a Hebrew question. */
  kind?: 'word' | 'sentence';
  /** Beginner items: the question shown above the options (Hebrew). */
  promptHe?: string;
  /** Beginner sentences: the word that gives the answer, highlighted after answering. */
  clue?: string;
}

export type PresentedCompletion = SentenceCompletion;

export type CompletionOutcome =
  | { status: 'unanswered' }
  | { status: 'correct'; selectedIndex: number; pointsEarned: number }
  | { status: 'incorrect'; selectedIndex: number }
  | { status: 'timed_out' };

export interface DailyProgress {
  /** Local date (YYYY-MM-DD) that `answered` refers to. */
  date: string;
  answered: number;
  /** Consecutive days on which the daily goal was reached. */
  dayStreak: number;
  bestDayStreak: number;
  /** Last local date on which the goal was reached. */
  lastGoalDate: string | null;
}

export interface LevelProgress {
  level: LevelFilter;
  /** Most recent answers (true = correct), newest last. */
  results: boolean[];
}

export interface ExamResult {
  id: number;
  /** ISO timestamp of the exam end. */
  endedAt: string;
  level: LevelFilter;
  durationSec: number;
  storiesCompleted: number;
  questionsAnswered: number;
  correctAnswers: number;
  /** Split of the totals (missing on results saved before this split existed). */
  storyQuestions?: number;
  storyCorrect?: number;
  completionsAnswered?: number;
  completionsCorrect?: number;
  /** Items the user flagged for review during the exam (text only). */
  flagged?: string[];
}

export const DAILY_GOAL_OPTIONS = [0, 5, 10, 20, 30];
export const EXAM_DURATION_SECONDS = 25 * 60;

/** Rolling record of the last answers in one practice mode. */
export interface ModeProgress {
  /** Most recent answers (true = correct), newest last. */
  results: boolean[];
  /** Answers ever recorded in this mode. */
  total: number;
  /** `total` when the level-up banner was dismissed (null = never). */
  dismissedAtTotal: number | null;
}

export const MODE_LABELS_HE: Record<PracticeMode, string> = {
  WORDS: 'מילים',
  SENTENCES: 'משפטים',
  STORIES: 'סיפורים',
};
