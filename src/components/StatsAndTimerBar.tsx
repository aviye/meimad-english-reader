import { Clock, Flame, Target, Trophy, BookOpenCheck, X } from 'lucide-react';
import { UserStats } from '../types/story';

export function formatCountdown(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

interface HeaderStatusStripProps {
  stats: UserStats;
  seenCount: number;
  totalStoriesCount: number;
  timerSeconds: number;
  remainingSeconds: number;
  isReviewMode: boolean;
  onOpenTimerSettings: () => void;
  onOpenStatsModal: () => void;
}

export function HeaderStatusStrip({
  stats,
  seenCount,
  totalStoriesCount,
  timerSeconds,
  remainingSeconds,
  isReviewMode,
  onOpenTimerSettings,
  onOpenStatsModal,
}: HeaderStatusStripProps) {
  const accuracy =
    stats.totalAnswered > 0
      ? Math.round((stats.correctAnswered / stats.totalAnswered) * 100)
      : 0;

  const isUnlimited = timerSeconds === 0;
  const isUrgent = !isUnlimited && remainingSeconds > 0 && remainingSeconds <= 15;
  const isExpired = !isUnlimited && remainingSeconds === 0;

  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      {/* Compact Stats Trigger */}
      <button
        type="button"
        onClick={onOpenStatsModal}
        className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-stone-200 bg-white px-2.5 py-1 text-xs font-semibold text-stone-700 transition-colors hover:border-teal-500/60 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        title="לחץ לצפייה בנתוני ההתקדמות"
      >
        <span className="inline-flex items-center gap-1 font-num">
          <Trophy className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
          {stats.score}
        </span>
        <span className="hidden items-center gap-1 font-num sm:inline-flex">
          <span className="text-stone-300 dark:text-slate-600">·</span>
          <Flame className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" />
          {stats.currentStreak}
        </span>
        <span className="hidden items-center gap-1 font-num lg:inline-flex">
          <span className="text-stone-300 dark:text-slate-600">·</span>
          <Target className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
          {accuracy}%
        </span>
        <span className="hidden items-center gap-1 font-num xl:inline-flex">
          <span className="text-stone-300 dark:text-slate-600">·</span>
          <BookOpenCheck className="h-3.5 w-3.5 text-stone-500 dark:text-slate-400" />
          {seenCount}/{totalStoriesCount}
        </span>
      </button>

      {/* Compact Countdown Timer */}
      {!isReviewMode && (
        <button
          type="button"
          onClick={onOpenTimerSettings}
          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs font-bold font-num transition-colors cursor-pointer ${
            isExpired
              ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
              : isUrgent
              ? 'border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
              : 'border-stone-200 bg-white text-stone-800 hover:border-teal-500/60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
          }`}
          title="שנה הגדרות טיימר"
        >
          <Clock className="h-3.5 w-3.5 shrink-0" />
          <span>{isUnlimited ? '∞' : formatCountdown(remainingSeconds)}</span>
        </button>
      )}
    </div>
  );
}

interface HeaderProgressLineProps {
  timerSeconds: number;
  remainingSeconds: number;
  isReviewMode: boolean;
}

export function HeaderProgressLine({
  timerSeconds,
  remainingSeconds,
  isReviewMode,
}: HeaderProgressLineProps) {
  if (isReviewMode || timerSeconds === 0) return null;

  const isUrgent = remainingSeconds > 0 && remainingSeconds <= 15;
  const isExpired = remainingSeconds === 0;
  const progressPct = Math.max(
    0,
    Math.min(100, (remainingSeconds / timerSeconds) * 100)
  );

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-stone-200/70 dark:bg-slate-800">
      <div
        className={`h-full transition-all duration-500 ease-out ${
          isExpired
            ? 'bg-rose-600 dark:bg-rose-500'
            : isUrgent
            ? 'bg-amber-500 dark:bg-amber-400'
            : 'bg-teal-700 dark:bg-teal-500'
        }`}
        style={{ width: `${progressPct}%` }}
      />
    </div>
  );
}

interface StatsOverviewModalProps {
  isOpen: boolean;
  stats: UserStats;
  seenCount: number;
  totalStoriesCount: number;
  onClose: () => void;
}

export function StatsOverviewModal({
  isOpen,
  stats,
  seenCount,
  totalStoriesCount,
  onClose,
}: StatsOverviewModalProps) {
  if (!isOpen) return null;

  const accuracy =
    stats.totalAnswered > 0
      ? Math.round((stats.correctAnswered / stats.totalAnswered) * 100)
      : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="נתוני התקדמות"
    >
      <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-[#FAF9F5] p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-stone-200 pb-3 dark:border-slate-800">
          <h2 className="text-lg font-bold text-stone-900 dark:text-slate-100">
            נתוני ההתקדמות שלך
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-stone-500 hover:bg-stone-200/70 cursor-pointer dark:text-slate-400 dark:hover:bg-slate-800"
            aria-label="סגור"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-stone-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
            <span className="flex items-center gap-1.5 text-xs font-medium text-stone-500 dark:text-slate-400">
              <Trophy className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              ניקוד מצטבר
            </span>
            <p className="font-num mt-1 text-2xl font-bold text-stone-900 dark:text-slate-100">
              {stats.score}
            </p>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
            <span className="flex items-center gap-1.5 text-xs font-medium text-stone-500 dark:text-slate-400">
              <Flame className="h-4 w-4 text-orange-600 dark:text-orange-400" />
              רצף נוכחי (שיא: {stats.bestStreak})
            </span>
            <p className="font-num mt-1 text-2xl font-bold text-stone-900 dark:text-slate-100">
              {stats.currentStreak}
            </p>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
            <span className="flex items-center gap-1.5 text-xs font-medium text-stone-500 dark:text-slate-400">
              <Target className="h-4 w-4 text-teal-700 dark:text-teal-400" />
              אחוז דיוק ({stats.correctAnswered}/{stats.totalAnswered})
            </span>
            <p className="font-num mt-1 text-2xl font-bold text-stone-900 dark:text-slate-100">
              {accuracy}%
            </p>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
            <span className="flex items-center gap-1.5 text-xs font-medium text-stone-500 dark:text-slate-400">
              <BookOpenCheck className="h-4 w-4 text-stone-600 dark:text-slate-300" />
              סיפורים ברמה זו
            </span>
            <p className="font-num mt-1 text-2xl font-bold text-stone-900 dark:text-slate-100">
              {seenCount}/{totalStoriesCount}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
