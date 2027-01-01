import { Flame, GraduationCap } from 'lucide-react';
import { ExamResult, LEVEL_LABELS_HE, LevelFilter, StoryLevel } from '../types/story';
import { lastSevenDays, formatSeconds } from '../utils/progress';

export function levelLabel(level: LevelFilter): string {
  return level === 'ALL' ? 'כל הרמות' : LEVEL_LABELS_HE[level];
}

export function accuracyOf(r: { questionsAnswered: number; correctAnswers: number }): number {
  return r.questionsAnswered > 0
    ? Math.round((r.correctAnswers / r.questionsAnswered) * 100)
    : 0;
}

export function pct(correct: number, total: number): number {
  return total > 0 ? Math.round((correct / total) * 100) : 0;
}

/** Totals split into story questions and completions (older results only have totals). */
export function splitOf(r: ExamResult) {
  const hasSplit = r.completionsAnswered !== undefined;
  const completions = r.completionsAnswered ?? 0;
  const completionsCorrect = r.completionsCorrect ?? 0;
  const storyQ = r.storyQuestions ?? r.questionsAnswered - completions;
  const storyCorrect = r.storyCorrect ?? r.correctAnswers - completionsCorrect;
  return { hasSplit, completions, completionsCorrect, storyQ, storyCorrect };
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return `${d.getDate()}.${d.getMonth() + 1}.${String(d.getFullYear()).slice(2)}`;
}

/* ---------- Daily goal strip (above the workspace) ---------- */

interface DailyGoalBarProps {
  goal: number;
  answeredToday: number;
  dayStreak: number;
  onStartExam: () => void;
}

export function DailyGoalBar({ goal, answeredToday, dayStreak, onStartExam }: DailyGoalBarProps) {
  const reached = goal > 0 && answeredToday >= goal;
  return (
    <div
      data-tour="daily"
      className="mx-auto flex max-w-2xl items-center justify-between gap-2 px-3 pt-2.5 sm:px-4"
    >
      {goal > 0 ? (
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-stone-200 bg-white px-2.5 py-1.5 dark:border-slate-700 dark:bg-slate-800">
          <GoalRing goal={goal} answered={answeredToday} size={26} />
          <div className="min-w-0 flex-1 text-xs font-semibold text-stone-700 dark:text-slate-200">
            <span className="block truncate">
              {reached ? 'יעד היום הושלם!' : `יעד יומי: ${answeredToday}/${goal}`}
            </span>
          </div>
          {dayStreak > 0 && (
            <span className="inline-flex shrink-0 items-center gap-0.5 text-xs font-bold text-orange-700 dark:text-orange-400">
              <Flame className="h-3.5 w-3.5" />
              <span className="font-num">{dayStreak}</span>
            </span>
          )}
        </div>
      ) : (
        <div />
      )}
      <button
        type="button"
        onClick={onStartExam}
        data-tour="exam"
        className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border border-teal-700/40 bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-800 hover:bg-teal-100 cursor-pointer dark:border-teal-500/40 dark:bg-teal-950/50 dark:text-teal-200"
      >
        <GraduationCap className="h-4 w-4" />
        <span>סימולציית מבחן</span>
      </button>
    </div>
  );
}

/* ---------- Goal ring (shared by the small indicator and the stats modal) ---------- */

export function GoalRing({ goal, answered, size }: { goal: number; answered: number; size: number }) {
  const r = (size - 6) / 2;
  const c = 2 * Math.PI * r;
  const frac = goal > 0 ? Math.min(1, answered / goal) : 0;
  const reached = goal > 0 && answered >= goal;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="shrink-0 -rotate-90" aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth="4" className="stroke-stone-200 dark:stroke-slate-700" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - frac)}
        className={reached ? 'stroke-emerald-600' : 'stroke-teal-600'}
      />
    </svg>
  );
}

/** Small indicator for the beginner tracks: ring, count and streak. Tap opens the stats. */
export function DailyGoalMini({
  goal,
  answeredToday,
  dayStreak,
  onClick,
}: {
  goal: number;
  answeredToday: number;
  dayStreak: number;
  onClick: () => void;
}) {
  if (goal <= 0) return null;
  const reached = answeredToday >= goal;
  return (
    <div className="mx-auto flex max-w-2xl justify-start px-3 pt-2.5 sm:px-4">
      <button
        type="button"
        onClick={onClick}
        aria-label="יעד יומי, לחץ לפרטים"
        className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-stone-200 bg-white px-2.5 py-1 text-xs font-semibold text-stone-700 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
      >
        <GoalRing goal={goal} answered={answeredToday} size={26} />
        <span className="font-num">
          {reached ? 'היעד הושלם' : `${Math.min(answeredToday, goal)}/${goal}`}
        </span>
        {dayStreak > 0 && (
          <span className="inline-flex items-center gap-0.5 text-orange-700 dark:text-orange-400">
            <Flame className="h-3.5 w-3.5" />
            <span className="font-num">{dayStreak}</span>
          </span>
        )}
      </button>
    </div>
  );
}

/** Stats modal: goal ring, streak, 7 day activity and average answer time. */
export function ActivityCard({
  goal,
  answeredToday,
  dayStreak = 0,
  bestDayStreak = 0,
  activity,
  avgMs,
}: {
  goal: number;
  answeredToday: number;
  dayStreak?: number;
  bestDayStreak?: number;
  activity: Record<string, number>;
  avgMs: number | null;
}) {
  const days = lastSevenDays(activity, Date.now());
  const max = Math.max(1, goal, ...days.map((d) => d.count));
  return (
    <div className="mt-4 rounded-xl border border-stone-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex items-center gap-3">
        {goal > 0 && (
          <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
            <GoalRing goal={goal} answered={answeredToday} size={56} />
            <span className="font-num absolute text-xs font-bold text-stone-800 dark:text-slate-100">
              {Math.min(answeredToday, goal)}/{goal}
            </span>
          </div>
        )}
        <div className="min-w-0 flex-1 text-xs text-stone-600 dark:text-slate-300">
          <p className="text-sm font-bold text-stone-800 dark:text-slate-100">יעד יומי ופעילות</p>
          <p>
            {goal > 0 ? `היום ${answeredToday} מתוך ${goal} שאלות` : 'לא הוגדר יעד יומי'}
            {' · '}
            רצף ימים: <span className="font-num font-bold">{dayStreak}</span> (שיא:{' '}
            <span className="font-num font-bold">{bestDayStreak}</span>)
          </p>
          {avgMs !== null && (
            <p>
              זמן ממוצע לשאלה: <span className="font-num font-bold">{formatSeconds(avgMs)}</span>
            </p>
          )}
        </div>
      </div>
      <div className="mt-3 flex items-end justify-between gap-1.5" aria-label="פעילות ב-7 הימים האחרונים">
        {days.map((d, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-1">
            <span className="font-num text-[10px] text-stone-500 dark:text-slate-400">{d.count || ''}</span>
            <div className="flex h-12 w-full items-end">
              <div
                className={`w-full rounded-t ${
                  d.today ? 'bg-teal-600' : 'bg-teal-300 dark:bg-teal-800'
                }`}
                style={{ height: `${d.count > 0 ? Math.max(8, Math.round((d.count / max) * 100)) : 4}%` }}
              />
            </div>
            <span
              className={`text-[10px] ${
                d.today ? 'font-bold text-teal-700 dark:text-teal-300' : 'text-stone-500 dark:text-slate-400'
              }`}
            >
              {d.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Accuracy breakdown by level and story category. */
export function AnalyticsCard({
  mode,
  statsByStoryLevel,
  statsByBeginnerLevel,
  statsByCategory,
}: {
  mode: import('../types/story').PracticeMode;
  statsByStoryLevel: Partial<Record<StoryLevel, import('../types/story').BucketStats>>;
  statsByBeginnerLevel: Record<
    import('../types/story').BeginnerTrack,
    Partial<Record<import('../types/story').BeginnerLevel, import('../types/story').BucketStats>>
  >;
  statsByCategory: Record<string, import('../types/story').BucketStats>;
}) {
  const rows: { label: string; answered: number; correct: number }[] = [];
  if (mode === 'STORIES') {
    for (const lvl of ['STARTER', 'BASIC', 'INTERMEDIATE', 'ADVANCED'] as const) {
      const b = statsByStoryLevel[lvl];
      if (b && b.answered > 0) {
        rows.push({ label: LEVEL_LABELS_HE[lvl], answered: b.answered, correct: b.correct });
      }
    }
  } else {
    const labels: Record<number, string> = { 1: 'בסיסי', 2: 'בינוני', 3: 'מתקדם' };
    for (const lvl of [1, 2, 3] as const) {
      const b = statsByBeginnerLevel[mode][lvl];
      if (b && b.answered > 0) {
        rows.push({ label: labels[lvl], answered: b.answered, correct: b.correct });
      }
    }
  }

  const weakCategories =
    mode === 'STORIES'
      ? Object.entries(statsByCategory)
          .filter(([, b]) => b.answered >= 2)
          .map(([label, b]) => ({ label, answered: b.answered, correct: b.correct, acc: pct(b.correct, b.answered) }))
          .sort((a, b) => a.acc - b.acc || b.answered - a.answered)
          .slice(0, 4)
      : [];

  if (rows.length === 0 && weakCategories.length === 0) return null;

  return (
    <div className="mt-4 rounded-xl border border-stone-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950/60">
      <p className="text-sm font-bold text-stone-800 dark:text-slate-100">ביצועים לפי רמה ונושא</p>
      {rows.length > 0 && (
        <div className="mt-2.5 space-y-2">
          {rows.map((r) => {
            const p = pct(r.correct, r.answered);
            return (
              <div key={r.label} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-stone-700 dark:text-slate-200">{r.label}</span>
                  <span className="font-num text-stone-500 dark:text-slate-400">
                    {p}% ({r.correct}/{r.answered})
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-stone-200 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full ${
                      p >= 80 ? 'bg-emerald-600' : p >= 60 ? 'bg-teal-600' : 'bg-amber-600'
                    }`}
                    style={{ width: `${p}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
      {weakCategories.length > 0 && (
        <div className="mt-3 border-t border-stone-200 pt-2.5 dark:border-slate-800">
          <p className="text-xs font-semibold text-stone-500 dark:text-slate-400">נושאים לחיזוק</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {weakCategories.map((c) => (
              <span
                key={c.label}
                className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-[#FAF9F5] px-2 py-1 text-[11px] font-semibold text-stone-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <span>{c.label}</span>
                <span className="font-num text-amber-700 dark:text-amber-400">{c.acc}%</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Exam banner ---------- */
