import { Award, Flame, GraduationCap, Timer, TrendingUp } from 'lucide-react';
import {
  EXAM_DURATION_SECONDS,
  ExamResult,
  LEVEL_LABELS_HE,
  LevelFilter,
  StoryLevel,
} from '../types/story';
import { lastSevenDays, formatSeconds } from '../utils/progress';
import { ACCURACY_TIP, InfoTip } from './InfoTip';
import { formatCountdown } from './StatsAndTimerBar';

function levelLabel(level: LevelFilter): string {
  return level === 'ALL' ? 'כל הרמות' : LEVEL_LABELS_HE[level];
}

function accuracyOf(r: { questionsAnswered: number; correctAnswers: number }): number {
  return r.questionsAnswered > 0
    ? Math.round((r.correctAnswers / r.questionsAnswered) * 100)
    : 0;
}

function pct(correct: number, total: number): number {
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

function formatDate(iso: string): string {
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

interface ExamBannerProps {
  remainingSeconds: number;
  stories: number;
  storyQuestions: number;
  completions: number;
  /** Result of each answered item so far (the dot strip). */
  log: boolean[];
  flagged: boolean;
  flagCount: number;
  onToggleFlag: () => void;
  onFinish: () => void;
}

export function ExamBanner({
  remainingSeconds,
  stories,
  storyQuestions,
  completions,
  log,
  flagged,
  flagCount,
  onToggleFlag,
  onFinish,
}: ExamBannerProps) {
  return (
    <div className="mx-auto mb-3 flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 pt-3 sm:px-6">
      <div className="flex flex-1 flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-950 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100">
        <Timer className="h-4 w-4 shrink-0" />
        <span>מצב מבחן</span>
        <span className="font-num">{formatCountdown(remainingSeconds)}</span>
        <span className="font-num">סיפורים: {stories}</span>
        <span className="font-num">שאלות: {storyQuestions}</span>
        <span className="font-num">השלמות: {completions}</span>
      </div>
      <div className="flex w-full flex-wrap items-center gap-1 px-1" aria-label="התקדמות במבחן">
        {log.slice(-30).map((ok, i) => (
          <span
            key={i}
            className={`h-2 w-2 rounded-full ${ok ? 'bg-emerald-500' : 'bg-rose-500'}`}
          />
        ))}
        <span className="h-2 w-2 rounded-full border border-amber-600 bg-transparent" />
      </div>
      <button
        type="button"
        onClick={onToggleFlag}
        aria-pressed={flagged}
        className={`min-h-[40px] shrink-0 rounded-xl border px-3 py-1.5 text-xs font-bold cursor-pointer ${
          flagged
            ? 'border-amber-600 bg-amber-100 text-amber-900 dark:border-amber-500 dark:bg-amber-900/50 dark:text-amber-100'
            : 'border-stone-300 bg-white text-stone-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
        }`}
      >
        {flagged ? 'מסומן לבדיקה' : 'סמן לבדיקה'}
        {flagCount > 0 && <span className="font-num ms-1">({flagCount})</span>}
      </button>
      <button
        type="button"
        onClick={onFinish}
        className="min-h-[40px] shrink-0 rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs font-bold text-stone-700 hover:bg-stone-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
      >
        סיים מבחן
      </button>
    </div>
  );
}

/* ---------- Level up suggestion ---------- */

interface LevelUpModalProps {
  isOpen: boolean;
  fromLevel: LevelFilter;
  toLevel: StoryLevel | null;
  onAccept: () => void;
  onDismiss: () => void;
}

export function LevelUpModal({ isOpen, fromLevel, toLevel, onAccept, onDismiss }: LevelUpModalProps) {
  if (!isOpen || !toLevel) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="הצעה לעלות רמה"
    >
      <div className="w-full max-w-sm rounded-2xl border border-stone-200 bg-[#FAF9F5] p-6 text-center shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
          <TrendingUp className="h-7 w-7" />
        </div>
        <h2 className="mt-4 text-xl font-bold text-stone-900 dark:text-slate-50">
          נראה שהרמה הזאת קלה לך
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
          ענית נכון על כמעט כל השאלות האחרונות ברמה "{levelLabel(fromLevel)}". רוצה לעבור
          לרמה "{LEVEL_LABELS_HE[toLevel]}"? אפשר לחזור בכל רגע דרך ההגדרות.
        </p>
        <div className="mt-6 flex flex-col gap-2">
          <button
            type="button"
            onClick={onAccept}
            className="min-h-[46px] rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800 cursor-pointer dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            כן, נעבור לרמה הבאה
          </button>
          <button
            type="button"
            onClick={onDismiss}
            className="min-h-[44px] rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            לא עכשיו
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Exam intro ---------- */

interface ExamIntroModalProps {
  isOpen: boolean;
  level: LevelFilter;
  onStart: () => void;
  onCancel: () => void;
}

export function ExamIntroModal({ isOpen, level, onStart, onCancel }: ExamIntroModalProps) {
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="סימולציית מבחן"
    >
      <div className="w-full max-w-sm rounded-2xl border border-stone-200 bg-[#FAF9F5] p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-700 text-white dark:bg-teal-600">
            <GraduationCap className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-bold text-stone-900 dark:text-slate-50">סימולציית מבחן</h2>
        </div>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-stone-700 dark:text-slate-300">
          <li>
            יש לך {Math.round(EXAM_DURATION_SECONDS / 60)} דקות רצופות לענות על כמה שיותר
            סיפורים והשלמות משפט.
          </li>
          <li>הרמה: {levelLabel(level)} (אפשר לשנות בהגדרות לפני שמתחילים).</li>
          <li>אי אפשר לעצור את השעון. בסוף תראה כמה סיפורים ושאלות סיימת ומה אחוז הדיוק.</li>
        </ul>
        <div className="mt-6 flex flex-col gap-2">
          <button
            type="button"
            onClick={onStart}
            className="min-h-[46px] rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800 cursor-pointer dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            התחל מבחן
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            ביטול
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Exam results ---------- */

interface ExamResultsModalProps {
  result: ExamResult | null;
  previous: ExamResult | null;
  onClose: () => void;
}

export function ExamResultsModal({ result, previous, onClose }: ExamResultsModalProps) {
  if (!result) return null;
  const acc = accuracyOf(result);
  const cur = splitOf(result);
  const prev = previous ? splitOf(previous) : null;
  const delta = (c: number, p: number | undefined) => (p === undefined ? null : c - p);
  const rows = [
    {
      label: 'סיפורים שהושלמו',
      value: String(result.storiesCompleted),
      d: delta(result.storiesCompleted, previous?.storiesCompleted),
    },
    {
      label: 'שאלות על סיפורים',
      value: `${cur.storyQ}`,
      sub: `דיוק ${pct(cur.storyCorrect, cur.storyQ)}%`,
      d: delta(cur.storyQ, prev?.storyQ),
    },
    {
      label: 'השלמות משפט',
      value: `${cur.completions}`,
      sub: `דיוק ${pct(cur.completionsCorrect, cur.completions)}%`,
      d: delta(cur.completions, prev?.hasSplit ? prev.completions : undefined),
    },
    {
      label: 'אחוז דיוק כולל',
      value: `${acc}%`,
      sub: `${result.correctAnswers} מתוך ${result.questionsAnswered}`,
      d: delta(acc, previous ? accuracyOf(previous) : undefined),
    },
  ];
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="תוצאות המבחן"
    >
      <div className="w-full max-w-sm rounded-2xl border border-stone-200 bg-[#FAF9F5] p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
            <Award className="h-7 w-7" />
          </div>
          <h2 className="mt-3 text-xl font-bold text-stone-900 dark:text-slate-50">
            המבחן הסתיים
          </h2>
          <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
            רמה: {levelLabel(result.level)} · {Math.max(1, Math.round(result.durationSec / 60))} דקות
          </p>
        </div>
        <div className="mt-4 space-y-2.5">
          {rows.map((r) => (
            <div
              key={r.label}
              className="flex items-center justify-between rounded-xl border border-stone-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <span className="text-sm font-semibold text-stone-700 dark:text-slate-200">
                {r.label}
                {r.label === 'אחוז דיוק כולל' && (
                  <span className="ms-1 inline-block align-middle">
                    <InfoTip text={ACCURACY_TIP} label="מה זה אחוז דיוק?" />
                  </span>
                )}
                {'sub' in r && r.sub && (
                  <span className="block text-xs font-normal text-stone-500 dark:text-slate-400">
                    {r.sub}
                  </span>
                )}
              </span>
              <span className="flex items-baseline gap-2">
                {r.d !== null && r.d !== 0 && (
                  <span
                    dir="ltr"
                    className={`font-num text-xs font-bold ${
                      r.d > 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {r.d > 0 ? `+${r.d}` : r.d}
                  </span>
                )}
                <span className="font-num text-2xl font-bold text-stone-900 dark:text-slate-50">
                  {r.value}
                </span>
              </span>
            </div>
          ))}
        </div>
        {result.flagged && result.flagged.length > 0 && (
          <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs dark:border-amber-700 dark:bg-amber-950/40">
            <p className="font-bold text-amber-900 dark:text-amber-100">
              סימנת לבדיקה ({result.flagged.length})
            </p>
            <ul dir="ltr" className="mt-1 list-disc space-y-0.5 ps-4 text-stone-800 dark:text-slate-200">
              {result.flagged.slice(0, 8).map((t, i) => (
                <li key={i} className="font-reading">{t}</li>
              ))}
            </ul>
          </div>
        )}
        <p className="mt-3 text-center text-xs text-stone-500 dark:text-slate-400">
          {previous
            ? 'ההפרשים הם מול המבחן הקודם באותו מכשיר.'
            : 'זה המבחן הראשון שלך. בפעם הבאה תוכל לראות את השיפור.'}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-5 min-h-[46px] w-full rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800 cursor-pointer dark:bg-teal-600 dark:hover:bg-teal-500"
        >
          סגור וחזור לתרגול
        </button>
      </div>
    </div>
  );
}

/* ---------- Stats modal extra section ---------- */

interface ProgressHistoryProps {
  examResults: ExamResult[];
}

export function ProgressHistory({ examResults }: ProgressHistoryProps) {
  const recent = [...examResults].slice(-5).reverse();
  const best = examResults.length
    ? examResults.reduce((a, b) => (b.questionsAnswered > a.questionsAnswered ? b : a))
    : null;
  return (
    <div className="mt-4 space-y-3 border-t border-stone-200 pt-3 dark:border-slate-800">
      <div className="rounded-xl border border-stone-200 bg-white p-3 text-sm dark:border-slate-800 dark:bg-slate-950/60">
        <p className="font-bold text-stone-800 dark:text-slate-100">מבחנים אחרונים</p>
        {recent.length === 0 ? (
          <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
            עדיין לא עשית סימולציית מבחן.
          </p>
        ) : (
          <>
            <table className="mt-2 w-full text-xs">
              <thead>
                <tr className="text-stone-500 dark:text-slate-400">
                  <th className="pb-1 text-right font-semibold">תאריך</th>
                  <th className="pb-1 text-right font-semibold">סיפורים</th>
                  <th className="pb-1 text-right font-semibold">שאלות</th>
                  <th className="pb-1 text-right font-semibold">השלמות</th>
                  <th className="pb-1 text-right font-semibold">דיוק</th>
                </tr>
              </thead>
              <tbody className="font-num text-stone-800 dark:text-slate-100">
                {recent.map((r) => (
                  <tr key={r.id}>
                    <td className="py-0.5">{formatDate(r.endedAt)}</td>
                    <td className="py-0.5">{r.storiesCompleted}</td>
                    <td className="py-0.5">{splitOf(r).storyQ}</td>
                    <td className="py-0.5">{splitOf(r).hasSplit ? splitOf(r).completions : '–'}</td>
                    <td className="py-0.5">{accuracyOf(r)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {best && (
              <p className="mt-1.5 text-xs text-stone-500 dark:text-slate-400">
                השיא שלך: {best.questionsAnswered} שאלות והשלמות ב-{best.storiesCompleted} סיפורים
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}


/* ---------- Finish exam confirmation ---------- */

interface ExamFinishModalProps {
  isOpen: boolean;
  remainingSeconds: number;
  stories: number;
  storyQuestions: number;
  storyCorrect: number;
  completions: number;
  completionsCorrect: number;
  onFinish: () => void;
  onContinue: () => void;
}

export function ExamFinishModal({
  isOpen,
  remainingSeconds,
  stories,
  storyQuestions,
  storyCorrect,
  completions,
  completionsCorrect,
  onFinish,
  onContinue,
}: ExamFinishModalProps) {
  if (!isOpen) return null;
  const total = storyQuestions + completions;
  const correct = storyCorrect + completionsCorrect;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="לסיים את המבחן?"
    >
      <div className="w-full max-w-sm rounded-2xl border border-stone-200 bg-[#FAF9F5] p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-bold text-stone-900 dark:text-slate-50">לסיים את המבחן?</h2>
        <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
          הטיימר מושהה בזמן שהחלון פתוח. נשארו {formatCountdown(remainingSeconds)}.
        </p>
        <div className="mt-4 space-y-2 text-sm text-stone-800 dark:text-slate-200">
          <div className="flex justify-between rounded-lg border border-stone-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-950/60">
            <span>סיפורים שהושלמו</span>
            <span className="font-num font-bold">{stories}</span>
          </div>
          <div className="flex justify-between rounded-lg border border-stone-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-950/60">
            <span>שאלות על סיפורים</span>
            <span className="font-num font-bold">
              {storyQuestions} ({pct(storyCorrect, storyQuestions)}%)
            </span>
          </div>
          <div className="flex justify-between rounded-lg border border-stone-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-950/60">
            <span>השלמות משפט</span>
            <span className="font-num font-bold">
              {completions} ({pct(completionsCorrect, completions)}%)
            </span>
          </div>
          <div className="flex justify-between rounded-lg border border-stone-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-950/60">
            <span>דיוק כולל</span>
            <span className="font-num font-bold">{pct(correct, total)}%</span>
          </div>
        </div>
        <div className="mt-5 flex flex-col gap-2">
          <button
            type="button"
            onClick={onContinue}
            className="min-h-[46px] rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800 cursor-pointer dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            המשך במבחן
          </button>
          <button
            type="button"
            onClick={onFinish}
            className="min-h-[44px] rounded-xl border border-rose-300 bg-white px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer dark:border-rose-800 dark:bg-slate-800 dark:text-rose-300"
          >
            סיים את המבחן
          </button>
        </div>
      </div>
    </div>
  );
}
