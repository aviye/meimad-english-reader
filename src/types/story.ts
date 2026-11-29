export type StoryLevel = 'STARTER' | 'BASIC' | 'INTERMEDIATE' | 'ADVANCED';
export type LevelFilter = 'ALL' | StoryLevel;

export interface WordBankItem {
  en: string;
  he: string;
}

export interface ComprehensionQuestion {
  id: string;
  promptEn: string;
  promptHe?: string;
  options: string[];
  correctIndex: number;
  evidenceSentenceIndices: number[];
  explanationHe: string;
}

export interface Story {
  id: string;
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
  soundAndHapticsEnabled: boolean;
  allowRepeatsAfterCycle: boolean;
  selectedLevel: LevelFilter;
  /** What happens to an unanswered question when the story timer runs out. */
  timeoutBehavior: TimeoutBehavior;
}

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
}

export type PresentedCompletion = SentenceCompletion;

export type CompletionOutcome =
  | { status: 'unanswered' }
  | { status: 'correct'; selectedIndex: number; pointsEarned: number }
  | { status: 'incorrect'; selectedIndex: number };
