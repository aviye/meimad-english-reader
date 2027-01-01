import { Award, GraduationCap, Timer, TrendingUp } from 'lucide-react';
import {
  EXAM_DURATION_SECONDS,
  ExamResult,
  LEVEL_LABELS_HE,
  LevelFilter,
  StoryLevel,
} from '../types/story';
import { ACCURACY_TIP, InfoTip } from './InfoTip';
import { formatCountdown } from './StatsAndTimerBar';
import { accuracyOf, formatDate, levelLabel, pct, splitOf } from './ProgressCards';

export { ActivityCard, AnalyticsCard, DailyGoalBar, DailyGoalMini, GoalRing } from './ProgressCards';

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
