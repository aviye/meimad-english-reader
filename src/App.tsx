import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { App as CapacitorApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import {
  ArrowLeft,
  BookOpen,
  BookmarkCheck,
  Coffee,
  GraduationCap,
  HelpCircle,
  Layers,
  Pause,
  Play,
  SlidersHorizontal,
} from 'lucide-react';
import { getStoryBankSync, loadStoryBank } from './data/stories/lazy';

// Start the story chunk download as soon as this module runs, so it travels in
// parallel with the first render instead of after it.
void loadStoryBank();
import { SENTENCE_COMPLETIONS } from './data/completions';

/** One exercise is a single question: give it about a third of the story timer. */
function exerciseSecondsFor(storyTimerSeconds: number): number {
  return storyTimerSeconds > 0 ? Math.max(10, Math.round(storyTimerSeconds / 3)) : 0;
}
import { useStoryAudio, ttsRate } from './hooks/useStoryAudio';
import { useDailyReminder } from './hooks/useDailyReminder';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import {
  beginnerIdPrefix,
  beginnerItemLevel,
  beginnerPoolIds,
  beginnerPoolSize,
  buildBeginnerExerciseById,
  pickBeginnerExercise,
} from './data/beginner';
import { BeginnerPane } from './components/BeginnerPane';
import { TrackLevelPicker } from './components/TrackLevelPicker';
import { BeginnerMistakesModal } from './components/BeginnerMistakesModal';
import { WhatsNewModal, LATEST_NEWS_ID } from './components/WhatsNewModal';
import { StoryPickerModal } from './components/StoryPickerModal';
import { ReminderPromptModal } from './components/ReminderPromptModal';
import { ModeTabs } from './components/ModeTabs';
const PronunciationLessons = lazy(() => import('./components/PronunciationLessons'));
const FlashcardsModal = lazy(() =>
  import('./components/FlashcardsModal').then((m) => ({ default: m.FlashcardsModal }))
);
import {
  AnswerOutcome,
  CompletionOutcome,
  ContentType,
  EXAM_DURATION_SECONDS,
  ExamResult,
  PresentedCompletion,
  PracticeMode,
  LevelFilter,
  BeginnerLevelFilter,
  BeginnerTrack,
  BEGINNER_LEVEL_OPTIONS,
  MistakeRecord,
  PresentedStory,
  Story,
  StoryQuestionResult,
  UserSettings,
} from './types/story';
import { prepareCompletion, preparePresentedStory } from './utils/shuffle';
import { getStoriesByLevel, pickRandomStory } from './utils/storyPool';
import { playFeedbackSound } from './utils/soundFeedback';
import {
  activeDayStreak,
  advanceMistakes,
  COMPLETION_STORY_ID,
  isDue,
  isWordSaved,
  localDateKey,
  newMistakeFields,
  openBeginnerMistakes,
  recordBeginnerResult,
  recordCompletionMistake,
  resetSeenForPool,
  shouldSuggestLevelUp,
  toggleSavedWord,
  trackAnswer as trackAnswerBase,
  TrackAnswerMeta,
} from './utils/progress';
import { clearLegacyLessonsStorage } from './utils/lessonsStorage';
import {
  DailyGoalBar,
  DailyGoalMini,
  ExamBanner,
  ExamFinishModal,
  ExamIntroModal,
  ExamResultsModal,
  LevelUpModal,
} from './components/ProgressWidgets';
import {
  DEFAULT_PERSISTED_STATE,
  loadPersistedState,
  PersistedState,
  savePersistedState,
} from './utils/storage';
import {
  formatCountdown,
  HeaderProgressLine,
  HeaderStatusStrip,
  StatsOverviewModal,
} from './components/StatsAndTimerBar';
import { PassagePane } from './components/PassagePane';
import { QuestionPane } from './components/QuestionPane';
import { CompletionPane } from './components/CompletionPane';
import {
  CycleCompletedModal,
  MistakesReviewModal,
  ResetConfirmModal,
  SettingsModal,
  VersionModal,
} from './components/ModalsAndSheets';
import { SplashScreen } from './components/SplashScreen';
import { useNotifyAppReady, useOtaUpdate } from './ota/useOtaUpdate';
import { ConfettiBurst } from './components/ConfettiBurst';
import { CoachMarkTour } from './components/CoachMarkTour';
import {
  StorySummaryModal,
  StreakCelebrationModal,
  SupportiveBreakModal,
} from './components/GameplayModals';

const ALL_COMPLETION_IDS = SENTENCE_COMPLETIONS.map((c) => c.id);

/** Chance that the next item after a finished story is a sentence-completion exercise. */
const EXERCISE_CHANCE = 0.5;
/** Never serve more than this many exercises in a row. */
const MAX_EXERCISES_IN_ROW = 2;

/** Start of the current question or exercise (module level so updaters can read it). */
let questionStartedAt = Date.now();
const MAX_ANSWER_MS = 120000;
function elapsedAnswerMs(): number {
  return Math.min(MAX_ANSWER_MS, Math.max(0, Date.now() - questionStartedAt));
}
function trackAnswer(
  prev: PersistedState,
  correct: boolean,
  now?: number,
  mode?: PracticeMode,
  meta?: TrackAnswerMeta
): PersistedState {
  return trackAnswerBase(prev, correct, now, mode, elapsedAnswerMs(), meta);
}

interface ExamState {
  startedAt: number;
  endsAt: number;
  level: LevelFilter;
  stories: number;
  storyQuestions: number;
  storyCorrect: number;
  completions: number;
  completionsCorrect: number;
  /** Total milliseconds the clock was stopped because a popup was open. */
  pausedMs: number;
  /** Result of each answered item (for the dot strip). */
  log: boolean[];
  /** Items flagged for review. */
  flags: { id: string; text: string }[];
}

/** Which practice mode an exercise belongs to (beginner items carry a kind). */
function modeOfExercise(e: PresentedCompletion | null): PracticeMode {
  return e?.kind === 'word' ? 'WORDS' : e?.kind === 'sentence' ? 'SENTENCES' : 'STORIES';
}

function pickRandomCompletion(
  seenIds: string[],
  levelFilter: LevelFilter,
  fallbackLevel: LevelFilter
) {
  const level = levelFilter === 'ALL' ? fallbackLevel : levelFilter;
  const pool = SENTENCE_COMPLETIONS.filter(
    (c) => level === 'ALL' || c.level === level
  );
  if (pool.length === 0) return { item: null, resetSeen: false };
  const seen = new Set(seenIds);
  let candidates = pool.filter((c) => !seen.has(c.id));
  const resetSeen = candidates.length === 0;
  if (resetSeen) candidates = pool;
  const item = candidates[Math.floor(Math.random() * candidates.length)];
  return { item, resetSeen };
}

function AppInner({ stories }: { stories: Story[] }) {
  const [persisted, setPersisted] = useState<PersistedState>(() => loadPersistedState());

  const [currentStory, setCurrentStory] = useState<PresentedStory>(() => {
    const initial = loadPersistedState();
    const { story } = pickRandomStory(
      stories,
      initial.seenStoryIds,
      initial.settings.allowRepeatsAfterCycle,
      initial.settings.selectedLevel,
      undefined,
      initial.settings.storyCategoryFilter
    );
    return preparePresentedStory(story ?? stories[0]);
  });

  const [currentExercise, setCurrentExercise] = useState<PresentedCompletion | null>(null);
  const [exerciseOutcome, setExerciseOutcome] = useState<CompletionOutcome>({
    status: 'unanswered',
  });
  const exercisesInRowRef = useRef(0);

  const [questionIndex, setQuestionIndex] = useState(0);
  const [outcome, setOutcome] = useState<AnswerOutcome>({ status: 'unanswered' });
  const [storyResults, setStoryResults] = useState<StoryQuestionResult[]>([]);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(
    () => persisted.settings.timerSeconds
  );
  const [isTimerPaused, setIsTimerPaused] = useState(false);
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [storyChangedNotice, setStoryChangedNotice] = useState(false);

  // Gameplay encouragement / support state
  const [consecutiveErrors, setConsecutiveErrors] = useState(0);
  const [celebratingStreak, setCelebratingStreak] = useState<number | null>(null);
  const [confettiActive, setConfettiActive] = useState(false);
  const [supportiveBreakOpen, setSupportiveBreakOpen] = useState(false);
  const [isRestingView, setIsRestingView] = useState(false);

  // Modals
  const [splashOpen, setSplashOpen] = useState(true);
  useNotifyAppReady();
  const ota = useOtaUpdate(!splashOpen, persisted.settings.betaChannel);
  const otaPreview = import.meta.env.VITE_OTA_PREVIEW === '1';
  const otaPreviewState = new URLSearchParams(window.location.search).get('ota') ?? 'up-to-date';
  const [tutorialOpen, setTutorialOpen] = useState(
    () => !persisted.hasCompletedTutorial
  );
  const [summaryOpen, setSummaryOpen] = useState(false);
  /** "What's new" opened on purpose from the tutorial, even after it was seen. */
  const [newsForcedOpen, setNewsForcedOpen] = useState(false);
  const [peekingStory, setPeekingStory] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [lessonsOpen, setLessonsOpen] = useState(false);
  const [storyPickerOpen, setStoryPickerOpen] = useState(false);
  const [reminderPromptOpen, setReminderPromptOpen] = useState(false);
  const [flashcardsOpen, setFlashcardsOpen] = useState(false);
  const [versionOpen, setVersionOpen] = useState(false);
  const [mistakesOpen, setMistakesOpen] = useState(false);
  // Word/sentence mistakes review session: ids to go through, most wrong first.
  const reviewRef = useRef<{ mode: PracticeMode; ids: string[]; pos: number } | null>(null);
  const [reviewUi, setReviewUi] = useState<{ pos: number; total: number } | null>(null);
  // Story/completion mistakes review session.
  const storyReviewRef = useRef<{ items: MistakeRecord[]; pos: number } | null>(null);
  const [storyReviewUi, setStoryReviewUi] = useState<{ pos: number; total: number } | null>(null);
  const [reviewDone, setReviewDone] = useState<{ started: number } | null>(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [cycleModalOpen, setCycleModalOpen] = useState(false);

  // Exam mode ("סימולציית מבחן")
  const [exam, setExam] = useState<ExamState | null>(null);
  const persistedRef = useRef<PersistedState>(persisted);
  persistedRef.current = persisted;
  const examRef = useRef<ExamState | null>(null);
  examRef.current = exam;
  const [examRemaining, setExamRemaining] = useState(EXAM_DURATION_SECONDS);
  const [examIntroOpen, setExamIntroOpen] = useState(false);
  const [examFinishOpen, setExamFinishOpen] = useState(false);
  const examPausedAtRef = useRef<number | null>(null);
  const currentPauseMs = useCallback(
    () => (examPausedAtRef.current === null ? 0 : Date.now() - examPausedAtRef.current),
    []
  );
  const [examResult, setExamResult] = useState<ExamResult | null>(null);
  const [examPrevious, setExamPrevious] = useState<ExamResult | null>(null);

  // Persist state to localStorage whenever it changes
  useEffect(() => {
    savePersistedState(persisted);
  }, [persisted]);

  // Follow the phone's light/dark setting unless the user picked one.
  const [systemDark, setSystemDark] = useState(
    () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-color-scheme: dark)').matches
  );
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mq) return;
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  const isDark =
    persisted.settings.themeMode === 'dark' ||
    (persisted.settings.themeMode === 'system' && systemDark);

  // Sync Tailwind dark class and native Capacitor StatusBar
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);

    if (Capacitor.isNativePlatform()) {
      document.documentElement.classList.add('capacitor-native');
      StatusBar.setOverlaysWebView({ overlay: false }).catch(() => {});
      StatusBar.setStyle({
        style: isDark ? Style.Dark : Style.Light,
      }).catch(() => {});
      StatusBar.setBackgroundColor({
        color: isDark ? '#0F172A' : '#FAF9F5',
      }).catch(() => {});
    }
  }, [isDark]);

  // Brief indicator when a new story is loaded
  useEffect(() => {
    if (!storyChangedNotice) return;
    const t = window.setTimeout(() => setStoryChangedNotice(false), 4500);
    return () => window.clearTimeout(t);
  }, [storyChangedNotice]);

  // Auto-stop confetti overlay after burst
  useEffect(() => {
    if (!confettiActive) return;
    const t = window.setTimeout(() => setConfettiActive(false), 3800);
    return () => window.clearTimeout(t);
  }, [confettiActive]);


  const {
    audioState,
    togglePlayPause,
    replay,
    startFromSentence,
    pronounceWord,
    stop: stopAudio,
  } = useStoryAudio(currentStory.sentences);
  ttsRate.value = persisted.settings.ttsRate;

  const storyCategories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const s of stories) {
      counts.set(s.categoryHe, (counts.get(s.categoryHe) ?? 0) + 1);
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'he'))
      .map(([cat]) => cat);
  }, []);

  const currentQuestion =
    currentStory.questions[questionIndex] ?? currentStory.questions[0];
  const isLastQuestion = questionIndex >= currentStory.questions.length - 1;

  const levelUpTarget =
    exam || persisted.settings.mode !== 'STORIES' || persisted.settings.contentType === 'COMPLETIONS'
      ? null
      : shouldSuggestLevelUp(persisted);

  const activeTimerSeconds = exam
    ? EXAM_DURATION_SECONDS
    : currentExercise
    ? exerciseSecondsFor(persisted.settings.timerSeconds)
    : persisted.settings.timerSeconds;

  const completionsPool = useMemo(
    () =>
      persisted.settings.selectedLevel === 'ALL'
        ? SENTENCE_COMPLETIONS
        : SENTENCE_COMPLETIONS.filter((c) => c.level === persisted.settings.selectedLevel),
    [persisted.settings.selectedLevel]
  );
  const completionsSeen = useMemo(() => {
    const seen = new Set(persisted.seenCompletionIds);
    return completionsPool.filter((c) => seen.has(c.id)).length;
  }, [completionsPool, persisted.seenCompletionIds]);

  const dueMistakesCount = persisted.mistakes.filter((m) =>
    isDue(m, Date.now())
  ).length;
  const headerMistakesCount =
    persisted.settings.mode === 'STORIES'
      ? dueMistakesCount
      : Object.values(persisted.beginnerMistakes).filter(
          (m) => m.kind === (persisted.settings.mode === 'WORDS' ? 'word' : 'sentence')
        ).length;

  useDailyReminder({
    enabled: persisted.settings.reminderEnabled,
    hour: persisted.settings.reminderHour,
    minute: persisted.settings.reminderMinute,
  });

  const newsOpen =
    (newsForcedOpen ||
      (persisted.hasCompletedTutorial && persisted.lastSeenNewsId !== LATEST_NEWS_ID)) &&
    !splashOpen &&
    !tutorialOpen &&
    !exam;

  const isAnyModalOpen =
    splashOpen ||
    newsOpen ||
    isTimerPaused ||
    tutorialOpen ||
    summaryOpen ||
    statsOpen ||
    lessonsOpen ||
    flashcardsOpen ||
    versionOpen ||
    reviewDone !== null ||
    celebratingStreak !== null ||
    supportiveBreakOpen ||
    isRestingView ||
    settingsOpen ||
    mistakesOpen ||
    resetConfirmOpen ||
    cycleModalOpen ||
    examIntroOpen ||
    examFinishOpen ||
    storyPickerOpen ||
    reminderPromptOpen ||
    examResult !== null ||
    levelUpTarget !== null;

  // Existing users only: a first-time user is already meeting the greeting, the
  // tutorial and the news, and can find the reminder in Settings.
  const reminderPromptEligible =
    (Capacitor.isNativePlatform() || otaPreview) &&
    persisted.hasCompletedTutorial &&
    !persisted.settings.reminderEnabled &&
    !persisted.reminderPromptSeen;

  // One offer, on the first launch where nothing else is on screen.
  useEffect(() => {
    if (!reminderPromptEligible) return;
    if (splashOpen || tutorialOpen || newsOpen || exam) return;
    const timer = setTimeout(() => setReminderPromptOpen(true), 900);
    return () => clearTimeout(timer);
  }, [reminderPromptEligible, splashOpen, tutorialOpen, newsOpen, exam]);

  const dismissReminderPrompt = useCallback(() => {
    setReminderPromptOpen(false);
    setPersisted((prev) => ({ ...prev, reminderPromptSeen: true }));
  }, []);

  const acceptReminderPrompt = useCallback(() => {
    setReminderPromptOpen(false);
    setPersisted((prev) => ({
      ...prev,
      reminderPromptSeen: true,
      settings: { ...prev.settings, reminderEnabled: true },
    }));
    setSettingsOpen(true);
  }, []);

  const recordQuestionResult = useCallback(
    (result: StoryQuestionResult) => {
      const withTime = { ...result, timeMs: result.timeMs ?? elapsedAnswerMs() };
      setStoryResults((prev) => {
        const filtered = prev.filter((r) => r.questionId !== result.questionId);
        return [...filtered, withTime];
      });
    },
    []
  );

  // Answer timing restarts whenever a new question or exercise appears.
  useEffect(() => {
    questionStartedAt = Date.now();
  }, [currentQuestion.id, currentExercise?.id]);

  const [newBests, setNewBests] = useState({ score: false, fast: false });
  useEffect(() => {
    if (!summaryOpen) return;
    const timed = storyResults.filter((r) => typeof r.timeMs === 'number');
    const pts = storyResults.reduce((s, r) => s + r.pointsEarned, 0);
    const avg = timed.length >= 3 ? timed.reduce((s, r) => s + (r.timeMs ?? 0), 0) / timed.length : null;
    const b = persistedRef.current.bests;
    const score = pts > 0 && b.storyScore > 0 && pts > b.storyScore;
    const fast = avg !== null && b.fastAvgMs !== null && avg < b.fastAvgMs;
    setNewBests({ score, fast });
    setPersisted((prev) => ({
      ...prev,
      bests: {
        storyScore: Math.max(prev.bests.storyScore, pts),
        fastAvgMs:
          avg === null ? prev.bests.fastAvgMs : prev.bests.fastAvgMs === null ? avg : Math.min(prev.bests.fastAvgMs, avg),
      },
    }));
  }, [summaryOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleExamFlag = useCallback(() => {
    const id = currentExercise ? currentExercise.id : currentQuestion.id;
    const text = currentExercise ? currentExercise.sentence : currentQuestion.promptEn;
    setExam((e) =>
      e
        ? {
            ...e,
            flags: e.flags.some((f) => f.id === id)
              ? e.flags.filter((f) => f.id !== id)
              : [...e.flags, { id, text }],
          }
        : e
    );
  }, [currentExercise, currentQuestion]);

  // Countdown timer loop
  useEffect(() => {
    if (
      exam ||
      isReviewMode ||
      currentExercise ||
      persisted.settings.timerSeconds === 0 ||
      outcome.status !== 'unanswered' ||
      isAnyModalOpen
    ) {
      return;
    }

    if (remainingSeconds <= 0) {
      setOutcome({
        status: 'timed_out',
        correctIndex: currentQuestion.correctIndex,
      });
      recordQuestionResult({
        questionId: currentQuestion.id,
        promptEn: currentQuestion.promptEn,
        status: 'timed_out',
        selectedOptionText: null,
        correctOptionText:
          currentQuestion.options[currentQuestion.correctIndex] ?? '',
        explanationHe: currentQuestion.explanationHe,
        pointsEarned: 0,
      });
      playFeedbackSound(false, persisted.settings.soundAndHapticsEnabled);

      // Setting "ignore": show the answer but leave stats, streak, mistakes
      // list and the supportive-break counter untouched.
      if (persisted.settings.timeoutBehavior === 'ignore') {
        return;
      }

      // Setting "mistake" (default): a timeout counts as an answered
      // question: update the stats and save the question to the mistakes
      // list, exactly like a wrong answer.
      const timeoutMistake: MistakeRecord = {
        storyId: currentStory.id,
        storyTitleHe: currentStory.titleHe,
        questionId: currentQuestion.id,
        promptEn: currentQuestion.promptEn,
        wrongOptionText: '',
        correctOptionText:
          currentQuestion.options[currentQuestion.correctIndex] ?? '',
        explanationHe: currentQuestion.explanationHe,
        timestamp: Date.now(),
        ...newMistakeFields(Date.now()),
      };
      setPersisted((prev) => trackAnswer({
        ...prev,
        stats: {
          ...prev.stats,
          totalAnswered: prev.stats.totalAnswered + 1,
          currentStreak: 0,
        },
        mistakes: [
          timeoutMistake,
          ...prev.mistakes.filter(
            (m) =>
              !(
                m.storyId === currentStory.id &&
                m.questionId === currentQuestion.id
              )
          ),
        ],
      }, false, undefined, 'STORIES', { storyLevel: currentStory.level, category: currentStory.categoryHe }));

      setConsecutiveErrors((prev) => {
        const next = prev + 1;
        if (!isReviewMode && next >= 3 && next % 3 === 0) {
          if (!examRef.current) setSupportiveBreakOpen(true);
        }
        return next;
      });
      return;
    }

    const timerId = window.setInterval(() => {
      setRemainingSeconds((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [
    exam,
    isReviewMode,
    currentExercise,
    persisted.settings.timerSeconds,
    persisted.settings.soundAndHapticsEnabled,
    persisted.settings.timeoutBehavior,
    outcome.status,
    remainingSeconds,
    isAnyModalOpen,
    currentQuestion,
    currentStory.id,
    currentStory.titleHe,
    recordQuestionResult,
  ]);

  const markStorySeen = useCallback((storyId: string) => {
    setPersisted((prev) => {
      if (prev.seenStoryIds.includes(storyId)) return prev;
      return {
        ...prev,
        seenStoryIds: [...prev.seenStoryIds, storyId],
      };
    });
  }, []);

  const loadNextRandomStory = useCallback(
    (
      overrideSeenIds?: string[],
      overrideAllowRepeats?: boolean,
      overrideLevel?: LevelFilter,
      overrideCategory?: string
    ) => {
      stopAudio();
      const seenIds = overrideSeenIds ?? persisted.seenStoryIds;
      const allowRepeats =
        overrideAllowRepeats ?? persisted.settings.allowRepeatsAfterCycle;
      const level = overrideLevel ?? persisted.settings.selectedLevel;
      const category = overrideCategory ?? persisted.settings.storyCategoryFilter;

      const { story, cycleCompleted } = pickRandomStory(
        stories,
        seenIds,
        allowRepeats,
        level,
        currentStory.id,
        category
      );

      if (cycleCompleted || !story) {
        setCycleModalOpen(true);
        return;
      }

      setCurrentExercise(null);
      exercisesInRowRef.current = 0;
      setIsReviewMode(false);
      setPeekingStory(false);
      setIsRestingView(false);
      setIsTimerPaused(false);
      setSummaryOpen(false);
      setCurrentStory(preparePresentedStory(story));
      setQuestionIndex(0);
      setStoryResults([]);
      setOutcome({ status: 'unanswered' });
      setRemainingSeconds(persisted.settings.timerSeconds);
      setStoryChangedNotice(true);
    },
    [
      stopAudio,
      persisted.seenStoryIds,
      persisted.settings.allowRepeatsAfterCycle,
      persisted.settings.selectedLevel,
      persisted.settings.storyCategoryFilter,
      persisted.settings.timerSeconds,
      currentStory.id,
    ]
  );

  const openMistakeItem = useCallback(
    (mistake: MistakeRecord): boolean => {
      if (mistake.kind === 'completion' || mistake.storyId === COMPLETION_STORY_ID) {
        const compId = mistake.completionId ?? mistake.questionId;
        const comp = SENTENCE_COMPLETIONS.find((c) => c.id === compId);
        if (!comp) return false;
        stopAudio();
        setIsReviewMode(true);
        setPeekingStory(false);
        setIsRestingView(false);
        setIsTimerPaused(false);
        setSummaryOpen(false);
        setCurrentExercise(prepareCompletion(comp));
        setExerciseOutcome({ status: 'unanswered' });
        setRemainingSeconds(exerciseSecondsFor(persisted.settings.timerSeconds));
        setMistakesOpen(false);
        return true;
      }
      const targetStory = stories.find((s) => s.id === mistake.storyId);
      if (!targetStory) return false;

      const presented = preparePresentedStory(targetStory);
      const qIdx = presented.questions.findIndex((q) => q.id === mistake.questionId);
      stopAudio();
      setCurrentExercise(null);
      setIsReviewMode(true);
      setPeekingStory(false);
      setIsRestingView(false);
      setIsTimerPaused(false);
      setSummaryOpen(false);
      setCurrentStory(presented);
      setQuestionIndex(qIdx >= 0 ? qIdx : 0);
      setStoryResults([]);
      setOutcome({ status: 'unanswered' });
      setMistakesOpen(false);
      return true;
    },
    [stopAudio, persisted.settings.timerSeconds]
  );

  const advanceStoryReview = useCallback((): boolean => {
    const srv = storyReviewRef.current;
    if (!srv) return false;
    while (srv.pos < srv.items.length) {
      const next = srv.items[srv.pos];
      srv.pos++;
      if (openMistakeItem(next)) {
        setStoryReviewUi({ pos: srv.pos, total: srv.items.length });
        return true;
      }
    }
    const started = srv.items.length;
    storyReviewRef.current = null;
    setStoryReviewUi(null);
    setIsReviewMode(false);
    setReviewDone({ started });
    return false;
  }, [openMistakeItem]);

  // After a finished story (or exercise): sometimes serve a sentence-completion
  // exercise instead of the next story.
  const advanceToNext = useCallback((opts?: { level?: LevelFilter; contentType?: ContentType; mode?: PracticeMode; beginnerLevel?: BeginnerLevelFilter }) => {
    const level = opts?.level ?? persisted.settings.selectedLevel;
    // Beginner modes (words / sentences) serve their own items. Exams always use stories.
    const mode: PracticeMode = examRef.current ? 'STORIES' : (opts?.mode ?? persisted.settings.mode);
    if (mode === 'STORIES' && isReviewMode && storyReviewRef.current) {
      advanceStoryReview();
      return;
    } else if (mode === 'STORIES' && isReviewMode && !storyReviewRef.current) {
      setIsReviewMode(false);
      setMistakesOpen(true);
      return;
    }
    if (mode !== 'STORIES') {
      const rv = reviewRef.current;
      if (rv && rv.mode === mode) {
        let next = null as ReturnType<typeof buildBeginnerExerciseById>;
        while (rv.pos < rv.ids.length && !next) {
          next = buildBeginnerExerciseById(rv.ids[rv.pos]);
          rv.pos++;
        }
        if (next) {
          stopAudio();
          setIsReviewMode(false);
          setPeekingStory(false);
          setIsRestingView(false);
          setIsTimerPaused(false);
          setSummaryOpen(false);
          setReviewUi({ pos: rv.pos, total: rv.ids.length });
          setCurrentExercise(prepareCompletion(next));
          setExerciseOutcome({ status: 'unanswered' });
          setRemainingSeconds(exerciseSecondsFor(persisted.settings.timerSeconds));
          setStoryChangedNotice(true);
          return;
        }
        // Session finished: tell the user, then continue with normal items.
        reviewRef.current = null;
        setReviewUi(null);
        setReviewDone({ started: rv.ids.length });
      }
      const track = mode as BeginnerTrack;
      const pick = pickBeginnerExercise(
        mode,
        persisted.seenCompletionIds,
        opts?.beginnerLevel ?? persisted.settings.beginnerLevels[track]
      );
      if (pick) {
        stopAudio();
        if (pick.resetSeen) {
          // Only this level starts over; other levels keep their seen items.
          setPersisted((prev) => ({
            ...prev,
            seenCompletionIds: resetSeenForPool(prev.seenCompletionIds, pick.poolIds),
          }));
        }
        setIsReviewMode(false);
        setPeekingStory(false);
        setIsRestingView(false);
        setIsTimerPaused(false);
        setSummaryOpen(false);
        setCurrentExercise(prepareCompletion(pick.exercise));
        setExerciseOutcome({ status: 'unanswered' });
        setRemainingSeconds(exerciseSecondsFor(persisted.settings.timerSeconds));
        setStoryChangedNotice(true);
        return;
      }
    }
    // Exam mode always mixes stories and exercises.
    const contentType = examRef.current
      ? 'MIXED'
      : (opts?.contentType ?? persisted.settings.contentType);
    const wantExercise =
      contentType === 'COMPLETIONS' ||
      (contentType === 'MIXED' &&
        exercisesInRowRef.current < MAX_EXERCISES_IN_ROW &&
        Math.random() < EXERCISE_CHANCE);
    if (wantExercise) {
      const { item, resetSeen } = pickRandomCompletion(
        persisted.seenCompletionIds,
        level,
        currentExercise?.level ?? currentStory.level
      );
      if (item) {
        stopAudio();
        if (resetSeen) {
          // Only reset story-track completion IDs; never wipe WORDS or SENTENCES progress.
          setPersisted((prev) => ({
            ...prev,
            seenCompletionIds: resetSeenForPool(prev.seenCompletionIds, ALL_COMPLETION_IDS),
          }));
        }
        exercisesInRowRef.current += 1;
        setIsReviewMode(false);
        setPeekingStory(false);
        setIsRestingView(false);
        setIsTimerPaused(false);
        setSummaryOpen(false);
        setCurrentExercise(prepareCompletion(item));
        setExerciseOutcome({ status: 'unanswered' });
        setRemainingSeconds(exerciseSecondsFor(persisted.settings.timerSeconds));
        setStoryChangedNotice(true);
        return;
      }
    }
    loadNextRandomStory(undefined, undefined, level);
  }, [
    persisted.seenCompletionIds,
    persisted.settings.contentType,
    persisted.settings.mode,
    persisted.settings.beginnerLevels,
    persisted.settings.selectedLevel,
    persisted.settings.timerSeconds,
    currentExercise,
    currentStory.level,
    isReviewMode,
    advanceStoryReview,
    stopAudio,
    loadNextRandomStory,
  ]);

  // Completions-only mode: start on an exercise instead of the initial story.
  useEffect(() => {
    if ((persisted.settings.contentType === 'COMPLETIONS' || persisted.settings.mode !== 'STORIES') && !tutorialOpen) {
      advanceToNext();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectCompletion = useCallback(
    (selectedIdx: number) => {
      if (!currentExercise || exerciseOutcome.status !== 'unanswered') return;
      const isCorrect = selectedIdx === currentExercise.correctIndex;
      playFeedbackSound(isCorrect, persisted.settings.soundAndHapticsEnabled);
      const exerciseId = currentExercise.id;
      const modeNow = modeOfExercise(currentExercise);
      const isStoryCompletion = !currentExercise.kind;
      const meta: TrackAnswerMeta = isStoryCompletion
        ? { storyLevel: currentExercise.level }
        : { beginnerLevel: beginnerItemLevel(exerciseId) };

      if (!isReviewMode) {
        setExam((e) =>
          e
            ? {
                ...e,
                completions: e.completions + 1,
                completionsCorrect: e.completionsCorrect + (isCorrect ? 1 : 0),
                log: [...e.log, isCorrect],
              }
            : e
        );
      }

      if (isCorrect) {
        const bonus = isReviewMode ? 0 : Math.min(10, persisted.stats.currentStreak * 2);
        const pointsEarned = (isReviewMode ? 5 : 10) + bonus;
        const nextStreak = persisted.stats.currentStreak + 1;
        setConsecutiveErrors(0);
        setExerciseOutcome({ status: 'correct', selectedIndex: selectedIdx, pointsEarned });
        setPersisted((prev) => {
          const updatedMistakes = isStoryCompletion
            ? recordCompletionMistake(prev.mistakes, currentExercise, '', true)
            : prev.mistakes;
          return recordBeginnerResult(
            trackAnswer(
              {
                ...prev,
                stats: {
                  score: prev.stats.score + pointsEarned,
                  totalAnswered: prev.stats.totalAnswered + 1,
                  correctAnswered: prev.stats.correctAnswered + 1,
                  currentStreak: nextStreak,
                  bestStreak: Math.max(prev.stats.bestStreak, nextStreak),
                },
                mistakes: updatedMistakes,
                seenCompletionIds: prev.seenCompletionIds.includes(exerciseId)
                  ? prev.seenCompletionIds
                  : [...prev.seenCompletionIds, exerciseId],
              },
              true,
              undefined,
              modeNow,
              meta
            ),
            currentExercise,
            true
          );
        });
        if (!isReviewMode && nextStreak >= 3 && (nextStreak === 3 || nextStreak % 5 === 0)) {
          setConfettiActive(true);
          setCelebratingStreak(nextStreak);
        }
      } else {
        setExerciseOutcome({ status: 'incorrect', selectedIndex: selectedIdx });
        const wrongText = currentExercise.options[selectedIdx] ?? '';
        setPersisted((prev) => {
          const updatedMistakes = isStoryCompletion
            ? recordCompletionMistake(prev.mistakes, currentExercise, wrongText, false)
            : prev.mistakes;
          return recordBeginnerResult(
            trackAnswer(
              {
                ...prev,
                stats: {
                  ...prev.stats,
                  totalAnswered: prev.stats.totalAnswered + 1,
                  currentStreak: 0,
                },
                mistakes: updatedMistakes,
                seenCompletionIds: prev.seenCompletionIds.includes(exerciseId)
                  ? prev.seenCompletionIds
                  : [...prev.seenCompletionIds, exerciseId],
              },
              false,
              undefined,
              modeNow,
              meta
            ),
            currentExercise,
            false
          );
        });
        const nextErrCount = consecutiveErrors + 1;
        setConsecutiveErrors(nextErrCount);
        if (!isReviewMode && nextErrCount >= 3 && nextErrCount % 3 === 0) {
          if (!examRef.current) setSupportiveBreakOpen(true);
        }
      }
    },
    [
      currentExercise,
      exerciseOutcome.status,
      persisted.settings.soundAndHapticsEnabled,
      persisted.stats.currentStreak,
      isReviewMode,
      consecutiveErrors,
    ]
  );

  // Timer for sentence-completion exercises (not used in exam mode, which has
  // its own clock). Same settings as the story timer.
  useEffect(() => {
    if (
      !currentExercise ||
      exam ||
      isReviewMode ||
      persisted.settings.timerSeconds === 0 ||
      exerciseOutcome.status !== 'unanswered' ||
      isAnyModalOpen
    ) {
      return;
    }
    if (remainingSeconds <= 0) {
      setExerciseOutcome({ status: 'timed_out' });
      playFeedbackSound(false, persisted.settings.soundAndHapticsEnabled);
      if (persisted.settings.timeoutBehavior === 'ignore') return;
      const exerciseId = currentExercise.id;
      const modeNow = modeOfExercise(currentExercise);
      const isStoryCompletion = !currentExercise.kind;
      const meta: TrackAnswerMeta = isStoryCompletion
        ? { storyLevel: currentExercise.level }
        : { beginnerLevel: beginnerItemLevel(exerciseId) };
      setPersisted((prev) =>
        recordBeginnerResult(
          trackAnswer(
            {
              ...prev,
              stats: {
                ...prev.stats,
                totalAnswered: prev.stats.totalAnswered + 1,
                currentStreak: 0,
              },
              mistakes: isStoryCompletion
                ? recordCompletionMistake(prev.mistakes, currentExercise, '', false)
                : prev.mistakes,
              seenCompletionIds: prev.seenCompletionIds.includes(exerciseId)
                ? prev.seenCompletionIds
                : [...prev.seenCompletionIds, exerciseId],
            },
            false,
            undefined,
            modeNow,
            meta
          ),
          currentExercise,
          false
        )
      );
      setConsecutiveErrors((prev) => {
        const next = prev + 1;
        if (next >= 3 && next % 3 === 0) setSupportiveBreakOpen(true);
        return next;
      });
      return;
    }
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [
    currentExercise,
    exam,
    isReviewMode,
    persisted.settings.timerSeconds,
    persisted.settings.timeoutBehavior,
    persisted.settings.soundAndHapticsEnabled,
    exerciseOutcome.status,
    remainingSeconds,
    isAnyModalOpen,
  ]);

  const handleSelectOption = useCallback(
    (selectedIdx: number) => {
      if (outcome.status !== 'unanswered') return;

      const isCorrect = selectedIdx === currentQuestion.correctIndex;
      playFeedbackSound(isCorrect, persisted.settings.soundAndHapticsEnabled);
      setExam((e) =>
        e
          ? {
              ...e,
              storyQuestions: e.storyQuestions + 1,
              storyCorrect: e.storyCorrect + (isCorrect ? 1 : 0),
              log: [...e.log, isCorrect],
            }
          : e
      );

      if (!isReviewMode) {
        markStorySeen(currentStory.id);
      }

      if (isCorrect) {
        const bonus = isReviewMode
          ? 0
          : Math.min(10, persisted.stats.currentStreak * 2);
        const pointsEarned = (isReviewMode ? 5 : 10) + bonus;
        const nextStreak = persisted.stats.currentStreak + 1;

        setConsecutiveErrors(0);
        setOutcome({ status: 'correct', selectedIndex: selectedIdx, pointsEarned });

        if (!isReviewMode) {
          recordQuestionResult({
            questionId: currentQuestion.id,
            promptEn: currentQuestion.promptEn,
            status: 'correct',
            selectedOptionText: currentQuestion.options[selectedIdx] ?? null,
            correctOptionText:
              currentQuestion.options[currentQuestion.correctIndex] ?? '',
            explanationHe: currentQuestion.explanationHe,
            pointsEarned,
          });
        }

        setPersisted((prev) => trackAnswer({
          ...prev,
          stats: {
            score: prev.stats.score + pointsEarned,
            totalAnswered: prev.stats.totalAnswered + 1,
            correctAnswered: prev.stats.correctAnswered + 1,
            currentStreak: nextStreak,
            bestStreak: Math.max(prev.stats.bestStreak, nextStreak),
          },
          mistakes: advanceMistakes(
            prev.mistakes,
            currentStory.id,
            currentQuestion.id,
            Date.now()
          ),
        }, true, undefined, 'STORIES', { storyLevel: currentStory.level, category: currentStory.categoryHe }));

        if (!isReviewMode && nextStreak >= 3 && (nextStreak === 3 || nextStreak % 5 === 0)) {
          setConfettiActive(true);
          setCelebratingStreak(nextStreak);
        }
      } else {
        setOutcome({
          status: 'incorrect',
          selectedIndex: selectedIdx,
          correctIndex: currentQuestion.correctIndex,
        });

        if (!isReviewMode) {
          recordQuestionResult({
            questionId: currentQuestion.id,
            promptEn: currentQuestion.promptEn,
            status: 'incorrect',
            selectedOptionText: currentQuestion.options[selectedIdx] ?? null,
            correctOptionText:
              currentQuestion.options[currentQuestion.correctIndex] ?? '',
            explanationHe: currentQuestion.explanationHe,
            pointsEarned: 0,
          });
        }

        const mistakeEntry: MistakeRecord = {
          storyId: currentStory.id,
          storyTitleHe: currentStory.titleHe,
          questionId: currentQuestion.id,
          promptEn: currentQuestion.promptEn,
          wrongOptionText: currentQuestion.options[selectedIdx] ?? '',
          correctOptionText:
            currentQuestion.options[currentQuestion.correctIndex] ?? '',
          explanationHe: currentQuestion.explanationHe,
          timestamp: Date.now(),
          ...newMistakeFields(Date.now()),
        };

        setPersisted((prev) => {
          const filtered = prev.mistakes.filter(
            (m) =>
              !(
                m.storyId === currentStory.id &&
                m.questionId === currentQuestion.id
              )
          );
          return trackAnswer({
            ...prev,
            stats: {
              ...prev.stats,
              totalAnswered: prev.stats.totalAnswered + 1,
              currentStreak: 0,
            },
            mistakes: [mistakeEntry, ...filtered],
          }, false, undefined, 'STORIES', { storyLevel: currentStory.level, category: currentStory.categoryHe });
        });

        const nextErrCount = consecutiveErrors + 1;
        setConsecutiveErrors(nextErrCount);
        if (!isReviewMode && nextErrCount >= 3 && nextErrCount % 3 === 0) {
          if (!examRef.current) setSupportiveBreakOpen(true);
        }
      }
    },
    [
      outcome.status,
      currentQuestion,
      persisted.settings.soundAndHapticsEnabled,
      persisted.stats.currentStreak,
      isReviewMode,
      markStorySeen,
      currentStory.id,
      currentStory.level,
      currentStory.categoryHe,
      currentStory.titleHe,
      recordQuestionResult,
      consecutiveErrors,
    ]
  );

  const handleNextStep = useCallback(() => {
    if (isReviewMode) {
      if (storyReviewRef.current) {
        advanceStoryReview();
      } else {
        setIsReviewMode(false);
        setMistakesOpen(true);
      }
      return;
    }

    const openStorySummary = () => {
      if (!persisted.seenStoryIds.includes(currentStory.id)) {
        markStorySeen(currentStory.id);
      }
      if (!summaryOpen) {
        setExam((e) => (e ? { ...e, stories: e.stories + 1 } : e));
      }
      setSummaryOpen(true);
    };

    // The story timer is shared by all questions: once it hits zero, every
    // remaining question would instantly time out. Jump straight to the
    // summary instead of failing the rest of the questions one by one.
    const storyTimeExpired =
      persisted.settings.timerSeconds > 0 &&
      remainingSeconds <= 0 &&
      outcome.status === 'timed_out';

    if (!isLastQuestion && !storyTimeExpired) {
      setQuestionIndex((prev) => prev + 1);
      setOutcome({ status: 'unanswered' });
    } else {
      openStorySummary();
    }
  }, [
    summaryOpen,
    isReviewMode,
    advanceStoryReview,
    isLastQuestion,
    persisted.seenStoryIds,
    persisted.settings.timerSeconds,
    remainingSeconds,
    outcome.status,
    currentStory.id,
    markStorySeen,
  ]);

  const handleUpdateSettings = useCallback(
    (partial: Partial<UserSettings>) => {
      setPersisted((prev) => ({
        ...prev,
        settings: { ...prev.settings, ...partial },
      }));
      if (typeof partial.timerSeconds === 'number') {
        setRemainingSeconds(partial.timerSeconds);
        setIsTimerPaused(false);
      }
      const levelChanged =
        !!partial.selectedLevel && partial.selectedLevel !== persisted.settings.selectedLevel;
      const categoryChanged =
        partial.storyCategoryFilter !== undefined &&
        partial.storyCategoryFilter !== persisted.settings.storyCategoryFilter;
      const typeChanged =
        !!partial.contentType && partial.contentType !== persisted.settings.contentType;
      const newLevel = partial.selectedLevel ?? persisted.settings.selectedLevel;
      const newCategory = partial.storyCategoryFilter ?? persisted.settings.storyCategoryFilter;
      const newType = partial.contentType ?? persisted.settings.contentType;
      if (newType === 'COMPLETIONS' && (levelChanged || (typeChanged && !currentExercise))) {
        advanceToNext({ level: newLevel, contentType: newType });
      } else if (newType === 'STORIES' && typeChanged && currentExercise) {
        loadNextRandomStory(
          persisted.seenStoryIds,
          persisted.settings.allowRepeatsAfterCycle,
          newLevel,
          newCategory
        );
      } else if (levelChanged || categoryChanged) {
        loadNextRandomStory(
          persisted.seenStoryIds,
          persisted.settings.allowRepeatsAfterCycle,
          newLevel,
          newCategory
        );
      }
    },
    [
      advanceToNext,
      currentExercise,
      persisted.settings.contentType,
      persisted.settings.selectedLevel,
      persisted.settings.storyCategoryFilter,
      persisted.settings.allowRepeatsAfterCycle,
      persisted.seenStoryIds,
      loadNextRandomStory,
    ]
  );

  const openExamIntro = useCallback(() => {
    setSettingsOpen(false);
    setExamIntroOpen(true);
  }, []);

  const startExam = useCallback(() => {
    const now = Date.now();
    setExamIntroOpen(false);
    setSettingsOpen(false);
    setStatsOpen(false);
    setMistakesOpen(false);
    setExamRemaining(EXAM_DURATION_SECONDS);
    setExam({
      startedAt: now,
      endsAt: now + EXAM_DURATION_SECONDS * 1000,
      level: persisted.settings.selectedLevel,
      stories: 0,
      storyQuestions: 0,
      storyCorrect: 0,
      completions: 0,
      completionsCorrect: 0,
      pausedMs: 0,
      log: [],
      flags: [],
    });
    loadNextRandomStory();
  }, [persisted.settings.selectedLevel, loadNextRandomStory]);

  const finishExam = useCallback(() => {
    const e = examRef.current;
    if (!e) return;
    examRef.current = null;
    stopAudio();
    const now = Date.now();
    const result: ExamResult = {
      id: now,
      endedAt: new Date(now).toISOString(),
      level: e.level,
      durationSec: Math.min(
        EXAM_DURATION_SECONDS,
        Math.max(1, Math.round((now - e.startedAt - e.pausedMs - currentPauseMs()) / 1000))
      ),
      storiesCompleted: e.stories,
      questionsAnswered: e.storyQuestions + e.completions,
      correctAnswers: e.storyCorrect + e.completionsCorrect,
      storyQuestions: e.storyQuestions,
      storyCorrect: e.storyCorrect,
      completionsAnswered: e.completions,
      completionsCorrect: e.completionsCorrect,
      flagged: e.flags.map((f) => f.text),
    };
    setExamPrevious(persistedRef.current.examResults.at(-1) ?? null);
    setPersisted((prev) => ({
      ...prev,
      examResults: [...prev.examResults, result].slice(-30),
    }));
    setExam(null);
    setExamFinishOpen(false);
    setSummaryOpen(false);
    setCelebratingStreak(null);
    setConfettiActive(false);
    setSupportiveBreakOpen(false);
    setExamResult(result);
  }, [stopAudio, currentPauseMs]);

  const closeExamResult = useCallback(() => {
    setExamResult(null);
    if (persisted.settings.contentType === 'COMPLETIONS') {
      advanceToNext();
    } else {
      loadNextRandomStory();
    }
  }, [loadNextRandomStory, advanceToNext, persisted.settings.contentType]);

  // Exam clock: wall-clock based. It stops while any popup is open (the time
  // spent in the popup is added to the end time when the popup closes).
  useEffect(() => {
    if (!exam) {
      examPausedAtRef.current = null;
      return;
    }
    if (isAnyModalOpen) {
      if (examPausedAtRef.current === null) examPausedAtRef.current = Date.now();
    } else if (examPausedAtRef.current !== null) {
      const d = Date.now() - examPausedAtRef.current;
      examPausedAtRef.current = null;
      setExam((e) => (e ? { ...e, endsAt: e.endsAt + d, pausedMs: e.pausedMs + d } : e));
    }
  }, [isAnyModalOpen, exam !== null]); // eslint-disable-line react-hooks/exhaustive-deps

  // Exam countdown
  useEffect(() => {
    if (!exam) return;
    const tick = () => {
      if (examPausedAtRef.current !== null) return;
      const left = Math.max(0, Math.ceil((exam.endsAt - Date.now()) / 1000));
      setExamRemaining(left);
      if (left <= 0) finishExam();
    };
    tick();
    const id = window.setInterval(tick, 500);
    return () => window.clearInterval(id);
  }, [exam?.endsAt, finishExam]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleLevelUpAccept = useCallback(
    (target: LevelFilter) => {
      setPersisted((prev) => ({ ...prev, levelProgress: { level: target, results: [] } }));
      handleUpdateSettings({ selectedLevel: target });
    },
    [handleUpdateSettings]
  );

  const handleLevelUpDismiss = useCallback(() => {
    setPersisted((prev) => ({
      ...prev,
      levelProgress: { level: prev.settings.selectedLevel, results: [] },
    }));
  }, []);

  const handleCloseTutorial = useCallback(() => {
    setTutorialOpen(false);
    setPersisted((prev) =>
      prev.hasCompletedTutorial && prev.lastSeenNewsId
        ? prev
        : { ...prev, hasCompletedTutorial: true, lastSeenNewsId: prev.lastSeenNewsId ?? LATEST_NEWS_ID }
    );
  }, []);

  const handleCloseNews = useCallback(() => {
    setNewsForcedOpen(false);
    setPersisted((prev) => ({ ...prev, lastSeenNewsId: LATEST_NEWS_ID }));
  }, []);

  // Android hardware back button: close the top-most open layer instead of
  // killing the app. Only exits when nothing is open. The listener is
  // registered once and reads the latest state through a ref, so state
  // changes never stack duplicate listeners.
  const backButtonStateRef = useRef({
    lessonsOpen,
    flashcardsOpen,
    resetConfirmOpen,
    versionOpen,
    newsOpen,
    settingsOpen,
    examIntroOpen,
    examFinishOpen,
    examResult,
    levelUpTarget,
    reviewDone,
    mistakesOpen,
    statsOpen,
    summaryOpen,
    tutorialOpen,
    celebratingStreak,
    supportiveBreakOpen,
    cycleModalOpen,
    isTimerPaused,
    isRestingView,
    handleCloseTutorial,
    handleCloseNews,
    handleLevelUpDismiss,
    closeExamResult,
  });
  backButtonStateRef.current = {
    lessonsOpen,
    flashcardsOpen,
    resetConfirmOpen,
    versionOpen,
    newsOpen,
    settingsOpen,
    examIntroOpen,
    examFinishOpen,
    examResult,
    levelUpTarget,
    reviewDone,
    mistakesOpen,
    statsOpen,
    summaryOpen,
    tutorialOpen: tutorialOpen && !splashOpen,
    celebratingStreak,
    supportiveBreakOpen,
    cycleModalOpen,
    isTimerPaused,
    isRestingView,
    handleCloseTutorial,
    handleCloseNews,
    handleLevelUpDismiss,
    closeExamResult,
  };

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    const listener = CapacitorApp.addListener('backButton', () => {
      const s = backButtonStateRef.current;
      if (s.lessonsOpen) {
        window.dispatchEvent(new Event('pron-lessons-back'));
      } else if (s.flashcardsOpen) {
        setFlashcardsOpen(false);
      } else if (s.resetConfirmOpen) {
        setResetConfirmOpen(false);
      } else if (s.versionOpen) {
        setVersionOpen(false);
      } else if (s.newsOpen) {
        s.handleCloseNews();
      } else if (s.settingsOpen) {
        setSettingsOpen(false);
      } else if (s.examIntroOpen) {
        setExamIntroOpen(false);
      } else if (s.examFinishOpen) {
        setExamFinishOpen(false);
      } else if (s.examResult !== null) {
        s.closeExamResult();
      } else if (s.levelUpTarget !== null) {
        s.handleLevelUpDismiss();
      } else if (s.reviewDone !== null) {
        setReviewDone(null);
      } else if (s.mistakesOpen) {
        setMistakesOpen(false);
      } else if (s.statsOpen) {
        setStatsOpen(false);
      } else if (s.summaryOpen) {
        setSummaryOpen(false);
      } else if (s.tutorialOpen) {
        s.handleCloseTutorial();
      } else if (s.celebratingStreak !== null) {
        setCelebratingStreak(null);
      } else if (s.supportiveBreakOpen) {
        setSupportiveBreakOpen(false);
        setConsecutiveErrors(0);
      } else if (s.cycleModalOpen) {
        setCycleModalOpen(false);
      } else if (s.isTimerPaused) {
        setIsTimerPaused(false);
      } else if (s.isRestingView) {
        setIsRestingView(false);
      } else {
        CapacitorApp.exitApp();
      }
    });

    return () => {
      listener.then((l) => l.remove()).catch(() => {});
    };
  }, []);

  const handlePracticeMistake = useCallback(
    (mistake: MistakeRecord) => {
      storyReviewRef.current = null;
      setStoryReviewUi(null);
      openMistakeItem(mistake);
    },
    [openMistakeItem]
  );

  const handleStartStoryReviewSession = useCallback(
    (items: MistakeRecord[]) => {
      if (items.length === 0) return;
      storyReviewRef.current = { items: [...items], pos: 0 };
      advanceStoryReview();
    },
    [advanceStoryReview]
  );

  const handleExitStoryReview = useCallback(() => {
    storyReviewRef.current = null;
    setStoryReviewUi(null);
    setIsReviewMode(false);
    loadNextRandomStory();
  }, [loadNextRandomStory]);

  const isBeginner = persisted.settings.mode !== 'STORIES';
  const beginnerPrefix = beginnerIdPrefix(persisted.settings.mode);
  const beginnerLevelNow: BeginnerLevelFilter = isBeginner
    ? persisted.settings.beginnerLevels[persisted.settings.mode as BeginnerTrack]
    : 'ALL';
  const beginnerSeen = beginnerPrefix
    ? (() => {
        const pool = new Set(beginnerPoolIds(persisted.settings.mode, beginnerLevelNow));
        return persisted.seenCompletionIds.filter((id) => pool.has(id)).length;
      })()
    : 0;

  const openBeginnerMistakeList = openBeginnerMistakes(persisted, persisted.settings.mode);

  const handleStartBeginnerReview = useCallback(() => {
    const mode = persisted.settings.mode;
    const ids = openBeginnerMistakes(persisted, mode).map((m) => m.id);
    if (ids.length === 0) return;
    reviewRef.current = { mode, ids, pos: 0 };
    setMistakesOpen(false);
    advanceToNext({ mode });
  }, [persisted, advanceToNext]);

  const handleExitBeginnerReview = useCallback(() => {
    reviewRef.current = null;
    setReviewUi(null);
    advanceToNext();
  }, [advanceToNext]);

  const handlePickBeginnerLevel = useCallback(
    (level: BeginnerLevelFilter) => {
      const track = persisted.settings.mode as BeginnerTrack;
      if (persisted.settings.beginnerLevels[track] === level) return;
      stopAudio();
      reviewRef.current = null;
      setReviewUi(null);
      setPersisted((prev) => ({
        ...prev,
        settings: { ...prev.settings, beginnerLevels: { ...prev.settings.beginnerLevels, [track]: level } },
      }));
      advanceToNext({ mode: track, beginnerLevel: level });
    },
    [persisted.settings.mode, persisted.settings.beginnerLevels, stopAudio, advanceToNext]
  );

  const handleSelectMode = useCallback(
    (m: PracticeMode) => {
      if (m === persisted.settings.mode) return;
      stopAudio();
      reviewRef.current = null;
      setReviewUi(null);
      storyReviewRef.current = null;
      setStoryReviewUi(null);
      setIsReviewMode(false);
      setPersisted((prev) => ({ ...prev, settings: { ...prev.settings, mode: m } }));
      advanceToNext({ mode: m });
    },
    [persisted.settings.mode, stopAudio, advanceToNext]
  );

  const handleConfirmReset = useCallback(() => {
    stopAudio();
    clearLegacyLessonsStorage();
    const freshState: PersistedState = {
      ...DEFAULT_PERSISTED_STATE,
      settings: persisted.settings,
      hasCompletedTutorial: true,
      lastSeenNewsId: persisted.lastSeenNewsId,
    };
    reviewRef.current = null;
    setReviewUi(null);
    storyReviewRef.current = null;
    setStoryReviewUi(null);
    setExam(null);
    setExamResult(null);
    setPersisted(freshState);
    setCurrentExercise(null);
    exercisesInRowRef.current = 0;
    setResetConfirmOpen(false);
    setSettingsOpen(false);
    setIsReviewMode(false);
    setPeekingStory(false);
    setIsRestingView(false);
    setIsTimerPaused(false);
    setConsecutiveErrors(0);
    setSummaryOpen(false);
    const { story } = pickRandomStory(
      stories,
      [],
      persisted.settings.allowRepeatsAfterCycle,
      persisted.settings.selectedLevel,
      undefined,
      persisted.settings.storyCategoryFilter
    );
    setCurrentStory(preparePresentedStory(story ?? stories[0]));
    setQuestionIndex(0);
    setStoryResults([]);
    setOutcome({ status: 'unanswered' });
    setRemainingSeconds(persisted.settings.timerSeconds);
    setStoryChangedNotice(true);
    if (persisted.settings.mode !== 'STORIES') {
      const pick = pickBeginnerExercise(
        persisted.settings.mode,
        [],
        persisted.settings.beginnerLevels[persisted.settings.mode as BeginnerTrack]
      );
      if (pick) {
        setCurrentExercise(prepareCompletion(pick.exercise));
        setExerciseOutcome({ status: 'unanswered' });
        setRemainingSeconds(exerciseSecondsFor(persisted.settings.timerSeconds));
      }
    }
  }, [stopAudio, persisted.settings, persisted.lastSeenNewsId]);

  const handleImportBackup = useCallback(
    (imported: PersistedState) => {
      stopAudio();
      setPersisted(imported);
      setRemainingSeconds(imported.settings.timerSeconds);
    },
    [stopAudio]
  );

  const handleToggleSaveWord = useCallback((word: { en: string; he: string; storyId?: string }) => {
    setPersisted((prev) => ({
      ...prev,
      savedWords: toggleSavedWord(prev.savedWords, word),
    }));
  }, []);

  /** Opens one of the course texts straight in the reader, from the course tab. */
  const handleOpenCourseText = useCallback(
    (storyId: string) => {
      const story = stories.find((s) => s.id === storyId);
      if (!story) return;
      stopAudio();
      setLessonsOpen(false);
      setCurrentExercise(null);
      exercisesInRowRef.current = 0;
      reviewRef.current = null;
      setReviewUi(null);
      storyReviewRef.current = null;
      setStoryReviewUi(null);
      setIsReviewMode(false);
      setPeekingStory(false);
      setIsRestingView(false);
      setIsTimerPaused(false);
      setSummaryOpen(false);
      setCurrentStory(preparePresentedStory(story));
      setQuestionIndex(0);
      setStoryResults([]);
      setOutcome({ status: 'unanswered' });
      setRemainingSeconds(persisted.settings.timerSeconds);
      setStoryChangedNotice(true);
      markStorySeen(story.id);
    },
    [stopAudio, persisted.settings.timerSeconds, markStorySeen]
  );

  const handleMarkLessonOpened = useCallback((id: string) => {
    setPersisted((prev) =>
      prev.lessons.opened[id]
        ? prev
        : { ...prev, lessons: { ...prev.lessons, opened: { ...prev.lessons.opened, [id]: true } } }
    );
  }, []);

  const handleLessonQuizPassed = useCallback((id: string) => {
    setPersisted((prev) =>
      prev.lessons.quizPassed[id]
        ? prev
        : {
            ...prev,
            lessons: {
              opened: { ...prev.lessons.opened, [id]: true },
              quizPassed: { ...prev.lessons.quizPassed, [id]: true },
            },
          }
    );
  }, []);

  const handleStartFreshCycle = useCallback(() => {
    setCycleModalOpen(false);
    const levelPoolIds = new Set(
      getStoriesByLevel(
        stories,
        persisted.settings.selectedLevel,
        persisted.settings.storyCategoryFilter
      ).map((s) => s.id)
    );
    const remainingSeen =
      persisted.settings.selectedLevel === 'ALL' &&
      persisted.settings.storyCategoryFilter === 'ALL'
        ? []
        : persisted.seenStoryIds.filter((id) => !levelPoolIds.has(id));

    setPersisted((prev) => ({ ...prev, seenStoryIds: remainingSeen }));
    loadNextRandomStory(
      remainingSeen,
      persisted.settings.allowRepeatsAfterCycle,
      persisted.settings.selectedLevel,
      persisted.settings.storyCategoryFilter
    );
  }, [
    loadNextRandomStory,
    persisted.seenStoryIds,
    persisted.settings.allowRepeatsAfterCycle,
    persisted.settings.selectedLevel,
    persisted.settings.storyCategoryFilter,
  ]);

  const handleAllowRepeats = useCallback(() => {
    setCycleModalOpen(false);
    setPersisted((prev) => ({
      ...prev,
      settings: { ...prev.settings, allowRepeatsAfterCycle: true },
    }));
    loadNextRandomStory(
      persisted.seenStoryIds,
      true,
      persisted.settings.selectedLevel,
      persisted.settings.storyCategoryFilter
    );
  }, [
    loadNextRandomStory,
    persisted.seenStoryIds,
    persisted.settings.selectedLevel,
    persisted.settings.storyCategoryFilter,
  ]);

  const activePoolStories = useMemo(
    () =>
      getStoriesByLevel(
        stories,
        persisted.settings.selectedLevel,
        persisted.settings.storyCategoryFilter
      ),
    [persisted.settings.selectedLevel, persisted.settings.storyCategoryFilter]
  );

  const seenInActivePool = useMemo(() => {
    const seenSet = new Set(persisted.seenStoryIds);
    return activePoolStories.filter((s) => seenSet.has(s.id)).length;
  }, [activePoolStories, persisted.seenStoryIds]);

  const isAnswered = outcome.status !== 'unanswered';
  const evidenceIndices = useMemo(
    () => (isAnswered ? currentQuestion.evidenceSentenceIndices : []),
    [isAnswered, currentQuestion.evidenceSentenceIndices]
  );

  useKeyboardShortcuts({
    enabled: !isAnyModalOpen && !peekingStory,
    isAnswered: currentExercise ? exerciseOutcome.status !== 'unanswered' : isAnswered,
    optionCount: currentExercise ? currentExercise.options.length : currentQuestion.options.length,
    onSelectOption: (idx) => {
      if (currentExercise) handleSelectCompletion(idx);
      else handleSelectOption(idx);
    },
    onNext: () => {
      if (currentExercise) advanceToNext();
      else handleNextStep();
    },
    onReplayAudio: () => {
      if (currentExercise) {
        const text =
          !currentExercise.kind && exerciseOutcome.status !== 'unanswered'
            ? currentExercise.sentence.replace('___', currentExercise.options[currentExercise.correctIndex] ?? '')
            : currentExercise.sentence.replace('___', 'blank');
        void pronounceWord(text);
      } else {
        replay();
      }
    },
  });

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-stone-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      {splashOpen && (
        <SplashScreen
          userName={persisted.settings.userName}
          onStart={(name) => {
            if (name !== null) handleUpdateSettings({ userName: name });
            setRemainingSeconds(persisted.settings.timerSeconds);
            setSplashOpen(false);
          }}
        />
      )}
      {(ota.updateReady || otaPreview) && !exam && !splashOpen && (
        <div
          role="status"
          className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl border border-teal-300 bg-white px-4 py-3 text-sm shadow-lg dark:border-teal-700 dark:bg-slate-800"
        >
          <span className="font-semibold text-stone-800 dark:text-slate-100">
            עדכון חדש מוכן
          </span>
          <span className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void ota.applyNow()}
              className="min-h-[40px] rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white cursor-pointer dark:bg-teal-600"
            >
              לחץ לרענון
            </button>
            <button
              type="button"
              onClick={ota.dismiss}
              className="min-h-[40px] rounded-xl px-3 py-2 text-xs font-semibold text-stone-500 cursor-pointer dark:text-slate-400"
            >
              אחר כך
            </button>
          </span>
        </div>
      )}
      <ConfettiBurst active={confettiActive} />

      {/* Single-Row Top Bar (min 56px + safe-area top) hosting compact stats, timer, and razor-thin progress line */}
      <header
        className={`safe-area-header sticky top-0 z-30 border-b border-stone-200/90 bg-[#FAF9F5]/95 backdrop-blur-sm transition-[filter] duration-200 dark:border-slate-800 dark:bg-slate-900/95 ${
          isTimerPaused ? 'blur-[3px] pointer-events-none select-none' : ''
        }`}
      >
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setVersionOpen(true)}
              aria-label="גרסת האפליקציה"
              className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white cursor-pointer dark:bg-teal-600"
            >
              <BookOpen className="h-4 w-4" />
            </button>
            <h1 className="truncate text-sm font-bold tracking-tight text-stone-900 sm:text-base dark:text-slate-50">
              מימ״ד באנגלית
            </h1>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <HeaderStatusStrip
              stats={persisted.stats}
              seenCount={seenInActivePool}
              totalStoriesCount={activePoolStories.length}
              hideStoryCount={isBeginner}
              timerSeconds={activeTimerSeconds}
              remainingSeconds={exam ? examRemaining : remainingSeconds}
              isReviewMode={isReviewMode}
              isPaused={isTimerPaused}
              onTogglePause={() => {
                if (exam) return;
                if (!isTimerPaused) {
                  stopAudio();
                }
                setIsTimerPaused((prev) => !prev);
              }}
              onOpenStatsModal={() => setStatsOpen(true)}
            />

            {!exam && (
              <button
                type="button"
                data-tour="flashcards"
                onClick={() => setFlashcardsOpen(true)}
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1 whitespace-nowrap rounded-xl border border-stone-200 bg-white px-2.5 py-1 text-xs font-semibold text-stone-700 hover:border-teal-500/60 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                aria-label="כרטיסיות אוצר מילים"
                title="כרטיסיות"
              >
                <Layers className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                <span className="hidden md:inline">כרטיסיות</span>
                {persisted.savedWords.length > 0 && (
                  <span className="font-num font-bold text-teal-700 dark:text-teal-400">
                    ({persisted.savedWords.length})
                  </span>
                )}
              </button>
            )}

            {!exam && (
              <button
                type="button"
                data-tour="lessons"
                onClick={() => setLessonsOpen(true)}
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-stone-200 bg-white px-2.5 py-1 text-xs font-semibold text-stone-700 hover:border-teal-500/60 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                aria-label="שיעורי קריאה והגייה"
                title="שיעורים"
              >
                <GraduationCap className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                <span className="hidden md:inline">שיעורים</span>
              </button>
            )}

            <button
              type="button"
              data-tour="help"
              onClick={() => setTutorialOpen(true)}
              className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-stone-200 bg-white px-2.5 py-1 text-xs font-semibold text-stone-700 hover:border-teal-500/60 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              aria-label="מדריך שימוש"
              title="מדריך"
            >
              <HelpCircle className="h-4 w-4 text-teal-700 dark:text-teal-400" />
            </button>

            {!exam && (
<button
              type="button"
              data-tour="mistakes"
              onClick={() => setMistakesOpen(true)}
              className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-stone-200 bg-white px-2.5 py-1 text-xs font-semibold text-stone-700 hover:border-teal-500/60 hover:text-teal-800 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-teal-300"
              title="שאלות לחזרה"
            >
              <BookmarkCheck className="h-4 w-4 text-teal-700 dark:text-teal-400" />
              <span className="hidden md:inline">חזרה</span>
              {headerMistakesCount > 0 && (
                <span className="font-num font-bold text-amber-700 dark:text-amber-400">
                  ({headerMistakesCount})
                </span>
              )}
            </button>
)}

            <button
              type="button"
              data-tour="settings"
              onClick={() => setSettingsOpen(true)}
              className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-stone-200 bg-white px-2.5 py-1 text-xs font-semibold text-stone-700 hover:border-teal-500/60 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              aria-label="הגדרות"
              title="הגדרות"
            >
              <SlidersHorizontal className="h-4 w-4 text-stone-600 dark:text-slate-300" />
              <span className="hidden md:inline">הגדרות</span>
            </button>
          </div>
        </div>

        <HeaderProgressLine
          timerSeconds={activeTimerSeconds}
          remainingSeconds={exam ? examRemaining : remainingSeconds}
          isReviewMode={isReviewMode}
        />
      </header>

      {exam ? (
        <ExamBanner
          remainingSeconds={examRemaining}
          stories={exam.stories}
          storyQuestions={exam.storyQuestions}
          completions={exam.completions}
          log={exam.log}
          flagged={exam.flags.some((f) => f.id === (currentExercise ? currentExercise.id : currentQuestion.id))}
          flagCount={exam.flags.length}
          onToggleFlag={toggleExamFlag}
          onFinish={() => setExamFinishOpen(true)}
        />
      ) : isBeginner ? (
        <DailyGoalMini
          goal={persisted.settings.dailyGoal}
          answeredToday={
            persisted.daily.date === localDateKey(Date.now()) ? persisted.daily.answered : 0
          }
          dayStreak={activeDayStreak(persisted.daily, Date.now())}
          onClick={() => setStatsOpen(true)}
        />
      ) : (
        <DailyGoalBar
          goal={persisted.settings.dailyGoal}
          answeredToday={
            persisted.daily.date === localDateKey(Date.now()) ? persisted.daily.answered : 0
          }
          dayStreak={activeDayStreak(persisted.daily, Date.now())}
          onStartExam={openExamIntro}
        />
      )}

      {!exam && !splashOpen && (
        <div className="mx-auto max-w-7xl px-3 pt-3 sm:px-6">
          <ModeTabs
            mode={persisted.settings.mode}
            progress={persisted.modeProgress}
            onSelect={handleSelectMode}
          />
          <TrackLevelPicker
            mode={persisted.settings.mode}
            beginnerLevel={beginnerLevelNow}
            storyLevel={persisted.settings.selectedLevel}
            onBeginnerLevel={handlePickBeginnerLevel}
            onStoryLevel={(level) => handleUpdateSettings({ selectedLevel: level })}
          />
        </div>
      )}

      {/* Main Responsive Workspace — clean and spacious */}
      <main
        className={`mx-auto max-w-7xl px-3 pt-4 transition-[filter] duration-200 sm:px-6 sm:pt-6 ${
          isAnswered || peekingStory ? 'safe-area-main-sticky lg:pb-8' : 'safe-area-main lg:pb-8'
        } ${isTimerPaused ? 'blur-[3px] pointer-events-none select-none' : ''}`}
      >
        {peekingStory && !currentExercise && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-teal-300 bg-teal-50 px-4 py-2.5 text-xs font-bold text-teal-900 dark:border-teal-700 dark:bg-teal-950/50 dark:text-teal-200">
            <span>אתה מעיין בסיפור שסיימת</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setPeekingStory(false);
                  setSummaryOpen(true);
                }}
                className="min-h-[34px] rounded-lg border border-teal-600/50 bg-white px-3 py-1 text-xs font-bold text-teal-800 cursor-pointer dark:bg-slate-900 dark:text-teal-300"
              >
                חזור לסיכום
              </button>
              <button
                type="button"
                onClick={() => advanceToNext()}
                className="min-h-[34px] rounded-lg bg-teal-700 px-3 py-1 text-xs font-bold text-white cursor-pointer hover:bg-teal-800"
              >
                המשך
              </button>
            </div>
          </div>
        )}
        {isRestingView ? (
          <section className="mx-auto my-8 max-w-xl rounded-2xl border border-stone-200/90 bg-[#FAF9F5] p-8 text-center shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
              <Coffee className="h-7 w-7" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-stone-900 dark:text-slate-50">
              זמן רגוע להפסקה
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
              הכול שמור ומחכה לך כאן. תוכל לקחת הפסקה קצרה, לשתות מים ולחזור
              כשתרגיש רענן ובזמן המתאים לך ביותר.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setIsRestingView(false);
                  setConsecutiveErrors(0);
                  loadNextRandomStory();
                }}
                className="min-h-[46px] rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800 cursor-pointer dark:bg-teal-600 dark:hover:bg-teal-500"
              >
                מרגיש מוכן? התחל סיפור חדש
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsRestingView(false);
                  setConsecutiveErrors(0);
                }}
                className="min-h-[46px] rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                חזור לסיפור הקודם
              </button>
            </div>
          </section>
        ) : currentExercise ? (
          currentExercise.kind ? (
          <BeginnerPane
            exercise={currentExercise}
            outcome={exerciseOutcome}
            fontScale={persisted.settings.fontScale}
            onSelectOption={handleSelectCompletion}
            onContinue={() => advanceToNext()}
            isSaved={
              currentExercise.kind === 'word' &&
              isWordSaved(persisted.savedWords, currentExercise.sentence)
            }
            onToggleSave={
              currentExercise.kind === 'word'
                ? () =>
                    handleToggleSaveWord({
                      en: currentExercise.sentence,
                      he: currentExercise.sentenceHe,
                    })
                : undefined
            }
            reviewLabel={reviewUi ? `חזרה על טעויות ${reviewUi.pos}/${reviewUi.total}` : undefined}
            onExitReview={handleExitBeginnerReview}
            onSpeak={(t) => void pronounceWord(t)}
          />
          ) : (
          <CompletionPane
            exercise={currentExercise}
            outcome={exerciseOutcome}
            fontScale={persisted.settings.fontScale}
            reviewLabel={
              storyReviewUi
                ? `חזרה על טעויות ${storyReviewUi.pos}/${storyReviewUi.total}`
                : isReviewMode
                ? 'שאלה מתוך רשימת החזרה'
                : undefined
            }
            onExitReview={handleExitStoryReview}
            onSpeak={(t) => void pronounceWord(t)}
            onSelectOption={handleSelectCompletion}
            onContinue={() => advanceToNext()}
          />
          )
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start lg:gap-6">
            {/* Passage + Inline Speaker TTS + Word Bank + Distinct Story Switcher */}
            <div className="lg:col-span-7">
              <PassagePane
                story={currentStory}
                evidenceIndices={evidenceIndices}
                outcome={outcome}
                fontScale={persisted.settings.fontScale}
                challengeMode={persisted.settings.challengeMode}
                hideHebrewTitles={persisted.settings.hideHebrewTitles}
                audioState={audioState}
                storyChangedNotice={storyChangedNotice}
                savedWords={persisted.savedWords}
                categories={storyCategories}
                selectedCategory={persisted.settings.storyCategoryFilter}
                onSelectCategory={(cat) => handleUpdateSettings({ storyCategoryFilter: cat })}
                onTogglePlayPause={() => togglePlayPause()}
                onReplay={() => replay()}
                onStartFromSentence={(idx) => startFromSentence(idx)}
                onPronounceWord={pronounceWord}
                onToggleSaveWord={handleToggleSaveWord}
                onDisableChallengeMode={() =>
                  handleUpdateSettings({ challengeMode: false })
                }
                onOpenStoryList={() => setStoryPickerOpen(true)}
                onSkipStory={() =>
                  persisted.settings.contentType === 'COMPLETIONS' ? advanceToNext() : loadNextRandomStory()
                }
              />
            </div>

            {/* Question + Options + Feedback */}
            <div className="lg:sticky lg:top-20 lg:col-span-5">
              <QuestionPane
                question={currentQuestion}
                questionIndex={questionIndex}
                totalQuestions={currentStory.questions.length}
                outcome={outcome}
                fontScale={persisted.settings.fontScale}
                isLastQuestion={isLastQuestion}
                isReviewMode={isReviewMode}
                reviewLabel={
                  storyReviewUi
                    ? `חזרה על טעויות ${storyReviewUi.pos}/${storyReviewUi.total}`
                    : undefined
                }
                onExitReview={handleExitStoryReview}
                onSelectOption={handleSelectOption}
                onNextStep={handleNextStep}
              />
            </div>
          </div>
        )}
      </main>

      {/* Thumb-friendly Mobile Sticky Action Bar — only for advancing questions once answered */}
      {!isRestingView && !currentExercise && (isAnswered || peekingStory) && (
        <div
          className={`safe-area-bottom-bar fixed inset-x-0 bottom-0 z-30 border-t border-stone-200/90 bg-[#FAF9F5]/95 px-3 pt-2 backdrop-blur-md transition-[filter] duration-200 lg:hidden dark:border-slate-800 dark:bg-slate-900/95 ${
            isTimerPaused ? 'blur-[3px] pointer-events-none select-none' : ''
          }`}
        >
          <div className="mx-auto max-w-xl">
            <button
              type="button"
              onClick={peekingStory ? () => advanceToNext() : handleNextStep}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 text-sm font-bold text-white active:scale-[0.99] cursor-pointer dark:bg-teal-600"
            >
              <span>
                {peekingStory
                  ? 'המשך לסיפור הבא'
                  : isReviewMode
                  ? storyReviewUi
                    ? 'הבא בסבב החזרה'
                    : 'חזור לרשימת הטעויות'
                  : isLastQuestion
                  ? 'לסיכום הסיפור'
                  : 'שאלה הבאה'}
              </span>
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Modals */}
      <ReminderPromptModal
        isOpen={reminderPromptOpen}
        onAccept={acceptReminderPrompt}
        onDismiss={dismissReminderPrompt}
      />

      <StoryPickerModal
        isOpen={storyPickerOpen}
        stories={stories}
        seenStoryIds={persisted.seenStoryIds}
        currentStoryId={currentStory?.id ?? null}
        onPick={(storyId) => {
          setStoryPickerOpen(false);
          handleOpenCourseText(storyId);
        }}
        onClose={() => setStoryPickerOpen(false)}
      />

      <WhatsNewModal
        isOpen={newsOpen}
        onClose={handleCloseNews}
        onOpenTutorial={() => {
          handleCloseNews();
          setTutorialOpen(true);
        }}
      />
      <CoachMarkTour
        isOpen={tutorialOpen && !splashOpen}
        onClose={handleCloseTutorial}
        onOpenNews={() => {
          handleCloseTutorial();
          setNewsForcedOpen(true);
        }}
      />

      <StatsOverviewModal
        isOpen={statsOpen}
        stats={persisted.stats}
        seenCount={seenInActivePool}
        totalStoriesCount={activePoolStories.length}
        completionsSeen={completionsSeen}
        completionsTotal={completionsPool.length}
        mode={persisted.settings.mode}
        beginner={
          isBeginner
            ? {
                labelHe:
                  (persisted.settings.mode === 'WORDS' ? 'מילים שתרגלת' : 'משפטים שתרגלת') +
                  (beginnerLevelNow === 'ALL'
                    ? ''
                    : ` (${BEGINNER_LEVEL_OPTIONS.find((o) => o.value === beginnerLevelNow)?.labelHe})`),
                seen: beginnerSeen,
                total: beginnerPoolSize(persisted.settings.mode, beginnerLevelNow),
              }
            : undefined
        }
        progress={{
          dayStreak: activeDayStreak(persisted.daily, Date.now()),
          bestDayStreak: persisted.daily.bestDayStreak,
          goal: persisted.settings.dailyGoal,
          answeredToday:
            persisted.daily.date === localDateKey(Date.now()) ? persisted.daily.answered : 0,
          examResults: persisted.examResults,
          activity: persisted.activity,
          avgMs: (() => {
            const t = persisted.answerTime[persisted.settings.mode];
            return t.n > 0 ? t.ms / t.n : null;
          })(),
          statsByStoryLevel: persisted.statsByStoryLevel,
          statsByBeginnerLevel: persisted.statsByBeginnerLevel,
          statsByCategory: persisted.statsByCategory,
        }}
        onClose={() => setStatsOpen(false)}
      />

      <StorySummaryModal
        isOpen={summaryOpen}
        storyTitleHe={currentStory.titleHe}
        storyLevel={currentStory.level}
        results={storyResults}
        newScoreBest={newBests.score}
        newFastBest={newBests.fast}
        onPeekStory={() => {
          setSummaryOpen(false);
          setPeekingStory(true);
        }}
        onStartNextStory={() => advanceToNext()}
      />

      <StreakCelebrationModal
        beginner={isBeginner}
        streakCount={celebratingStreak}
        onContinue={() => setCelebratingStreak(null)}
      />

      <SupportiveBreakModal
        hideEasier={isBeginner}
        isOpen={supportiveBreakOpen}
        onTakeBreak={() => {
          setSupportiveBreakOpen(false);
          setConsecutiveErrors(0);
          setIsRestingView(true);
          stopAudio();
        }}
        onSwitchToVeryEasy={() => {
          setSupportiveBreakOpen(false);
          setConsecutiveErrors(0);
          handleUpdateSettings({ selectedLevel: 'BASIC' });
        }}
        onKeepPlaying={() => {
          setSupportiveBreakOpen(false);
          setConsecutiveErrors(0);
        }}
      />

      <SettingsModal
        isOpen={settingsOpen}
        settings={persisted.settings}
        backupState={persisted}
        onImportBackup={handleImportBackup}
        onClose={() => setSettingsOpen(false)}
        onUpdateSettings={handleUpdateSettings}
        onOpenTutorial={() => setTutorialOpen(true)}
        onStartExam={openExamIntro}
        mode={persisted.settings.mode}
        isNative={Capacitor.isNativePlatform() || otaPreview}
        onOpenVersion={() => {
          setSettingsOpen(false);
          setVersionOpen(true);
        }}
        onRequestReset={() => setResetConfirmOpen(true)}
      />

      <ExamIntroModal
        isOpen={examIntroOpen}
        level={persisted.settings.selectedLevel}
        onStart={startExam}
        onCancel={() => setExamIntroOpen(false)}
      />

      <ExamFinishModal
        isOpen={examFinishOpen && exam !== null}
        remainingSeconds={examRemaining}
        stories={exam?.stories ?? 0}
        storyQuestions={exam?.storyQuestions ?? 0}
        storyCorrect={exam?.storyCorrect ?? 0}
        completions={exam?.completions ?? 0}
        completionsCorrect={exam?.completionsCorrect ?? 0}
        onFinish={finishExam}
        onContinue={() => setExamFinishOpen(false)}
      />

      <ExamResultsModal
        result={examResult}
        previous={examPrevious}
        onClose={closeExamResult}
      />

      <LevelUpModal
        isOpen={levelUpTarget !== null}
        fromLevel={persisted.settings.selectedLevel}
        toLevel={levelUpTarget}
        onAccept={() => levelUpTarget && handleLevelUpAccept(levelUpTarget)}
        onDismiss={handleLevelUpDismiss}
      />

      <Suspense fallback={null}>
        {lessonsOpen && (
          <PronunciationLessons
            isOpen={lessonsOpen}
            progress={persisted.lessons}
            onMarkOpened={handleMarkLessonOpened}
            onQuizPassed={handleLessonQuizPassed}
            onOpenText={handleOpenCourseText}
            onClose={() => setLessonsOpen(false)}
          />
        )}
        {flashcardsOpen && (
          <FlashcardsModal
            isOpen={flashcardsOpen}
            savedWords={persisted.savedWords}
            wordMistakes={openBeginnerMistakes(persisted, 'WORDS')}
            onClose={() => setFlashcardsOpen(false)}
            onRemoveSavedWord={(en) =>
              setPersisted((prev) => ({
                ...prev,
                savedWords: prev.savedWords.filter((w) => w.en.toLowerCase() !== en.toLowerCase()),
              }))
            }
          />
        )}
      </Suspense>

      <BeginnerMistakesModal
        isOpen={mistakesOpen && isBeginner}
        mode={persisted.settings.mode}
        mistakes={openBeginnerMistakeList}
        mastered={persisted.beginnerMastered}
        onClose={() => setMistakesOpen(false)}
        onStartReview={handleStartBeginnerReview}
      />

      {reviewDone && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="סיימת את החזרה"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-stone-900/50 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-sm rounded-2xl border border-stone-200 bg-[#FAF9F5] p-6 text-center shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-bold text-stone-900 dark:text-slate-50">סיימת את החזרה</h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-700 dark:text-slate-300">
              {isBeginner
                ? openBeginnerMistakeList.length === 0
                  ? 'כל הטעויות נסגרו. כל הכבוד!'
                  : `נשארו ${openBeginnerMistakeList.length} פתוחים. עוד תשובה נכונה או שתיים ברצף וגם הם ייסגרו.`
                : `עברת על ${reviewDone.started} שאלות. שאלות שענית עליהן נכון יחזרו בהמשך ברווחים גדלים.`}
            </p>
            <button
              type="button"
              onClick={() => {
                setReviewDone(null);
                if (!isBeginner) loadNextRandomStory();
              }}
              className="mt-5 flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-xl bg-teal-700 px-4 py-3 text-base font-bold text-white hover:bg-teal-800"
            >
              המשך לתרגל
            </button>
          </div>
        </div>
      )}

      <MistakesReviewModal
        isOpen={mistakesOpen && !isBeginner}
        mistakes={persisted.mistakes}
        onClose={() => setMistakesOpen(false)}
        onPracticeMistake={handlePracticeMistake}
        onStartReviewSession={handleStartStoryReviewSession}
      />

      <VersionModal
        isOpen={versionOpen}
        onClose={() => setVersionOpen(false)}
        isNative={Capacitor.isNativePlatform() || otaPreview}
        info={
          otaPreview
            ? { nativeVersion: '1.0.17', nativeBuild: 17, bundleVersion: '1.0.17' }
            : ota.info
        }
        state={otaPreview ? { kind: otaPreviewState, version: '1.0.18' } : ota.state}
        onCheck={() => void ota.checkNow()}
        onApply={() => void ota.applyNow()}
        betaOn={persisted.settings.betaChannel}
        onToggleBeta={(on) => handleUpdateSettings({ betaChannel: on })}
        runningBeta={import.meta.env.VITE_OTA_CHANNEL === 'beta'}
      />

      <ResetConfirmModal
        isOpen={resetConfirmOpen}
        onCancel={() => setResetConfirmOpen(false)}
        onConfirmReset={handleConfirmReset}
      />

      <CycleCompletedModal
        isOpen={cycleModalOpen}
        totalStories={activePoolStories.length}
        onStartFreshCycle={handleStartFreshCycle}
        onAllowRepeats={handleAllowRepeats}
      />

      {/* Blurred Pause Overlay */}
      {isTimerPaused && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="הטיימר מושהה"
        >
          <div className="w-full max-w-sm rounded-2xl border border-stone-200 bg-[#FAF9F5] p-6 text-center shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
              <Pause className="h-7 w-7" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-stone-900 dark:text-slate-50">
              התרגול מושהה
            </h2>
            <p className="mt-2 text-sm text-stone-600 dark:text-slate-300">
              {persisted.settings.timerSeconds > 0 ? (
                <>
                  הטיימר נעצר על{' '}
                  <span className="font-num font-bold text-stone-900 dark:text-slate-100">
                    {formatCountdown(remainingSeconds)}
                  </span>
                </>
              ) : (
                'המסך הושהה. לחץ כדי להמשיך לתרגל.'
              )}
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => setIsTimerPaused(false)}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 text-sm font-bold text-white transition-colors hover:bg-teal-800 cursor-pointer dark:bg-teal-600 dark:hover:bg-teal-500"
              >
                <Play className="h-4 w-4" />
                <span>המשך תרגול</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsTimerPaused(false);
                  setSettingsOpen(true);
                }}
                className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-4 text-xs font-semibold text-stone-700 transition-colors hover:border-teal-500/60 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>הגדרות טיימר</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** Shell shown while the story bank chunk is on its way. */
function BootSplash() {
  return (
    <div
      dir="rtl"
      className="flex min-h-screen flex-col items-center justify-center gap-4 bg-stone-50 px-6 text-center text-stone-800 dark:bg-slate-950 dark:text-slate-100"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-700 text-white shadow-lg dark:bg-teal-600">
        <BookOpen className="h-8 w-8" />
      </div>
      <p className="text-lg font-bold">מימ״ד באנגלית</p>
      <p className="text-sm text-stone-500 dark:text-slate-400">טוען את הסיפורים…</p>
    </div>
  );
}

/**
 * App owns only one thing: getting the story bank in place before anything that
 * depends on it mounts. Everything else lives in AppInner, which then sees a
 * fixed array for its whole lifetime.
 */
export default function App() {
  const [stories, setStories] = useState<Story[] | null>(() => getStoryBankSync());

  useEffect(() => {
    if (stories) return;
    let alive = true;
    loadStoryBank().then((bank) => {
      if (alive) setStories(bank);
    });
    return () => {
      alive = false;
    };
  }, [stories]);

  if (!stories) return <BootSplash />;
  return <AppInner stories={stories} />;
}
