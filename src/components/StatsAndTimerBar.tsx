import { useRef, useState } from 'react';
import {
  BookOpen,
  BookOpenCheck,
  Clock,
  Flame,
  Loader2,
  Pause,
  PenLine,
  Share2,
  Target,
  Trophy,
  X,
} from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import {
  BeginnerLevel,
  BeginnerTrack,
  BucketStats,
  ExamResult,
  PracticeMode,
  StoryLevel,
  UserStats,
} from '../types/story';
import { ActivityCard, AnalyticsCard, ProgressHistory } from './ProgressWidgets';
import { ACCURACY_TIP, InfoTip } from './InfoTip';

/** The timer is "low" in the last quarter, but never more than 60 seconds and at least 15. */
export function isTimerLow(remaining: number, total: number): boolean {
  const threshold = Math.min(60, Math.max(15, total * 0.25));
  return remaining <= threshold;
}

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
  isPaused?: boolean;
  /** Hide the story counter (beginner modes). */
  hideStoryCount?: boolean;
  onTogglePause: () => void;
  onOpenStatsModal: () => void;
}

export function HeaderStatusStrip({
  stats,
  seenCount,
  totalStoriesCount,
  timerSeconds,
  remainingSeconds,
  isReviewMode,
  isPaused = false,
  hideStoryCount = false,
  onTogglePause,
  onOpenStatsModal,
}: HeaderStatusStripProps) {
  const accuracy =
    stats.totalAnswered > 0
      ? Math.round((stats.correctAnswered / stats.totalAnswered) * 100)
      : 0;

  const isUnlimited = timerSeconds === 0;
  const isUrgent = !isUnlimited && remainingSeconds > 0 && isTimerLow(remainingSeconds, timerSeconds);
  const isExpired = !isUnlimited && remainingSeconds === 0;

  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      {/* Compact Stats Trigger */}
      <button
        type="button"
        data-tour="stats"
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
        {!hideStoryCount && (
          <span className="hidden items-center gap-1 font-num xl:inline-flex">
            <span className="text-stone-300 dark:text-slate-600">·</span>
            <BookOpenCheck className="h-3.5 w-3.5 text-stone-500 dark:text-slate-400" />
            {seenCount}/{totalStoriesCount}
          </span>
        )}
      </button>

      {/* Compact Countdown Timer (Click to pause & blur screen) */}
      {!isReviewMode && (
        <button
          type="button"
          data-tour="timer"
          onClick={onTogglePause}
          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs font-bold font-num transition-colors cursor-pointer ${
            isPaused
              ? 'border-teal-500 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-300'
              : isExpired
              ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
              : isUrgent
              ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
              : 'border-stone-200 bg-white text-stone-800 hover:border-teal-500/60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
          }`}
          title={isPaused ? 'המשך טיימר' : 'השהה טיימר'}
          aria-label={isPaused ? 'המשך טיימר' : 'השהה טיימר'}
        >
          {isPaused ? (
            <Pause className="h-3.5 w-3.5 shrink-0" />
          ) : (
            <Clock className="h-3.5 w-3.5 shrink-0" />
          )}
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

  const isUrgent = remainingSeconds > 0 && isTimerLow(remainingSeconds, timerSeconds);
  const isExpired = remainingSeconds === 0;
  const progressPct = Math.max(
    0,
    Math.min(100, (remainingSeconds / timerSeconds) * 100)
  );

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[7px] bg-stone-200/70 dark:bg-slate-800">
      <div
        className={`h-full transition-all duration-500 ease-out ${
          isExpired || isUrgent
            ? 'bg-rose-600 dark:bg-rose-500'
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
  completionsSeen: number;
  completionsTotal: number;
  mode: PracticeMode;
  /** Beginner modes: show only this item count and hide daily goal and exam history. */
  beginner?: { labelHe: string; seen: number; total: number };
  progress: {
    dayStreak: number;
    bestDayStreak: number;
    goal: number;
    answeredToday: number;
    examResults: ExamResult[];
    activity: Record<string, number>;
    avgMs: number | null;
    statsByStoryLevel: Partial<Record<StoryLevel, BucketStats>>;
    statsByBeginnerLevel: Record<BeginnerTrack, Partial<Record<BeginnerLevel, BucketStats>>>;
    statsByCategory: Record<string, BucketStats>;
  };
  onClose: () => void;
}

export function StatsOverviewModal({
  isOpen,
  stats,
  seenCount,
  totalStoriesCount,
  completionsSeen,
  completionsTotal,
  mode,
  beginner,
  progress,
  onClose,
}: StatsOverviewModalProps) {
  const shareCardRef = useRef<HTMLDivElement>(null);
  const [isSharing, setIsSharing] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  if (!isOpen) return null;

  const accuracy =
    stats.totalAnswered > 0
      ? Math.round((stats.correctAnswered / stats.totalAnswered) * 100)
      : 0;

  const handleShareProgress = async () => {
    if (!shareCardRef.current || isSharing) return;

    setIsSharing(true);
    setShareFeedback(null);

    try {
      // Lazy-load html2canvas-pro only when sharing to keep startup fast.
      const { default: html2canvas } = await import('html2canvas-pro');
      const isDark = document.documentElement.classList.contains('dark');
      const canvas = await html2canvas(shareCardRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: isDark ? '#0F172A' : '#FAF9F5',
      });

      const dataUrl = canvas.toDataURL('image/png');

      if (Capacitor.isNativePlatform()) {
        const base64Data = dataUrl.replace(/^data:image\/\w+;base64,/, '');
        await Filesystem.writeFile({
          path: 'progress-share.png',
          data: base64Data,
          directory: Directory.Cache,
        });
        const { uri } = await Filesystem.getUri({
          path: 'progress-share.png',
          directory: Directory.Cache,
        });
        try {
          await Share.share({
            title: 'ההתקדמות שלי במימ״ד באנגלית',
            text: 'הנה ההתקדמות שלי בתרגול הבנת הנקרא באנגלית!',
            files: [uri],
          });
        } catch (shareError) {
          const m = shareError instanceof Error ? shareError.message.toLowerCase() : '';
          if (shareError instanceof Error && (shareError.name === 'AbortError' || m.includes('cancel'))) throw shareError;
          await Share.share({
            title: 'ההתקדמות שלי במימ״ד באנגלית',
            text: `ההתקדמות שלי במימ״ד באנגלית: ${stats.correctAnswered} תשובות נכונות מתוך ${stats.totalAnswered} (${accuracy}%).`,
          });
        }
        return;
      }

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, 'image/png')
      );

      if (blob && typeof File !== 'undefined') {
        const file = new File([blob], 'meimad-progress.png', {
          type: 'image/png',
        });
        if (
          typeof navigator !== 'undefined' &&
          typeof navigator.share === 'function' &&
          typeof navigator.canShare === 'function' &&
          navigator.canShare({ files: [file] })
        ) {
          await navigator.share({
            files: [file],
            title: 'ההתקדמות שלי במימ״ד באנגלית',
            text: 'הנה ההתקדמות שלי בתרגול הבנת הנקרא באנגלית!',
          });
          return;
        }
      }

      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = 'meimad-progress.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setShareFeedback('תמונת ההתקדמות הורדה למכשיר');
    } catch (error) {
      const message =
        error instanceof Error ? error.message.toLowerCase() : '';
      const errorName = error instanceof Error ? error.name : '';
      const isCancelled =
        errorName === 'AbortError' || message.includes('cancel');

      if (!isCancelled) {
        console.error('share-progress failed', error);
        const detail = error instanceof Error ? `${error.name}: ${error.message}`.slice(0, 80) : '';
        setShareFeedback(
          `לא ניתן היה להכין את התמונה לשיתוף כרגע${detail ? ` (${detail})` : ''}`
        );
      }
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="נתוני התקדמות"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-stone-200 bg-[#FAF9F5] p-5 shadow-xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header (excluded from share capture) */}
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

        {/* Dedicated Shareable Progress Card (hex-only classes for html2canvas compatibility) */}
        <div
          ref={shareCardRef}
          dir="rtl"
          className="mt-4 rounded-2xl border border-[#E7E5E4] bg-[#FAF9F5] p-5 text-[#1C1917] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC]"
        >
          <div className="flex items-center gap-3 pb-4 border-b border-[#E7E5E4] dark:border-[#334155]">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F766E] text-[#FFFFFF] dark:bg-[#14B8A6] dark:text-[#042F2E]">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-bold leading-tight text-[#1C1917] dark:text-[#F8FAFC]">
                מימ״ד באנגלית
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#57534E] dark:text-[#94A3B8]">
                סיכום ההתקדמות שלי
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#E7E5E4] bg-[#FFFFFF] p-3.5 dark:border-[#334155] dark:bg-[#1E293B]">
              <span className="flex items-center gap-1.5 text-xs font-medium text-[#57534E] dark:text-[#CBD5E1]">
                <Trophy className="h-4 w-4 text-[#D97706] dark:text-[#FBBF24]" />
                ניקוד מצטבר
              </span>
              <p className="font-num mt-1.5 text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
                {stats.score}
              </p>
            </div>

            <div className="rounded-xl border border-[#E7E5E4] bg-[#FFFFFF] p-3.5 dark:border-[#334155] dark:bg-[#1E293B]">
              <span className="flex items-center gap-1.5 text-xs font-medium text-[#57534E] dark:text-[#CBD5E1]">
                <Flame className="h-4 w-4 text-[#EA580C] dark:text-[#FB923C]" />
                רצף נוכחי (שיא: {stats.bestStreak})
              </span>
              <p className="font-num mt-1.5 text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
                {stats.currentStreak}
              </p>
            </div>

            <div className="rounded-xl border border-[#E7E5E4] bg-[#FFFFFF] p-3.5 dark:border-[#334155] dark:bg-[#1E293B]">
              <span className="flex items-center gap-1.5 text-xs font-medium text-[#57534E] dark:text-[#CBD5E1]">
                <Target className="h-4 w-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                אחוז דיוק ({stats.correctAnswered}/{stats.totalAnswered})
                <InfoTip text={ACCURACY_TIP} label="מה זה אחוז דיוק?" />
              </span>
              <p className="font-num mt-1.5 text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
                {accuracy}%
              </p>
            </div>

            {beginner ? (
              <div className="rounded-xl border border-[#E7E5E4] bg-[#FFFFFF] p-3.5 dark:border-[#334155] dark:bg-[#1E293B]">
                <span className="flex items-center gap-1.5 text-xs font-medium text-[#57534E] dark:text-[#CBD5E1]">
                  {beginner.labelHe}
                </span>
                <p className="font-num mt-1.5 text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
                  {beginner.seen}/{beginner.total}
                </p>
              </div>
            ) : (
              <>
                <div className="rounded-xl border border-[#E7E5E4] bg-[#FFFFFF] p-3.5 dark:border-[#334155] dark:bg-[#1E293B]">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-[#57534E] dark:text-[#CBD5E1]">
                    <BookOpenCheck className="h-4 w-4 text-[#44403C] dark:text-[#CBD5E1]" />
                    סיפורים שהושלמו
                  </span>
                  <p className="font-num mt-1.5 text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
                    {seenCount}/{totalStoriesCount}
                  </p>
                </div>

                <div className="col-span-2 rounded-xl border border-[#E7E5E4] bg-[#FFFFFF] p-3.5 dark:border-[#334155] dark:bg-[#1E293B]">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-[#57534E] dark:text-[#CBD5E1]">
                    <PenLine className="h-4 w-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                    השלמות משפט שהושלמו
                  </span>
                  <p className="font-num mt-1.5 text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
                    {completionsSeen}/{completionsTotal}
                  </p>
                </div>
              </>
            )}
          </div>

          <div className="mt-4 border-t border-[#E7E5E4] pt-3 text-center dark:border-[#334155]">
            <p className="text-xs font-medium text-[#78716C] dark:text-[#94A3B8]">
              {beginner ? 'מימ״ד באנגלית — תרגול למתחילים' : 'מימ״ד באנגלית — תרגול הבנת הנקרא'}
            </p>
          </div>
        </div>

        <ActivityCard
          goal={progress.goal}
          answeredToday={progress.answeredToday}
          dayStreak={progress.dayStreak}
          bestDayStreak={progress.bestDayStreak}
          activity={progress.activity}
          avgMs={progress.avgMs}
        />

        <AnalyticsCard
          mode={mode}
          statsByStoryLevel={progress.statsByStoryLevel}
          statsByBeginnerLevel={progress.statsByBeginnerLevel}
          statsByCategory={progress.statsByCategory}
        />

        {!beginner && <ProgressHistory examResults={progress.examResults} />}

        {/* Share Action Footer (excluded from share capture) */}
        <div className="mt-4 flex flex-col gap-2">
          <button
            type="button"
            onClick={handleShareProgress}
            disabled={isSharing}
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 text-sm font-bold text-white transition-colors hover:bg-teal-800 disabled:cursor-wait disabled:opacity-75 cursor-pointer dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            {isSharing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>מכין תמונה לשיתוף...</span>
              </>
            ) : (
              <>
                <Share2 className="h-4 w-4" />
                <span>שתף התקדמות</span>
              </>
            )}
          </button>

          {shareFeedback && (
            <p className="text-center text-xs font-medium text-stone-600 dark:text-slate-400">
              {shareFeedback}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
export default StatsOverviewModal;
