import {
  ArrowLeft,
  BookOpen,
  BookmarkCheck,
  CheckCircle2,
  Clock3,
  Coffee,
  Flame,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import {
  LEVEL_LABELS_HE,
  StoryLevel,
  StoryQuestionResult,
} from '../types/story';

interface TutorialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TutorialModal({ isOpen, onClose }: TutorialModalProps) {
  if (!isOpen) return null;

  const features = [
    {
      icon: BookOpen,
      title: 'קריאה ברורה עם רמזים',
      desc: 'כל משפט בסיפור מופיע בשורה נפרדת. אם טעית או נגמר הזמן, המשפט שמוכיח את התשובה מודגש אוטומטית עם הסבר בעברית.',
    },
    {
      icon: Volume2,
      title: 'הקראה והגיית מילים',
      desc: 'לחץ על סמל הרמקול ליד כותרת הסיפור כדי לשמוע את הקטע באנגלית (הסמל הופך להשהיה ולהפעלה מחדש), או הקש על כל מילה בתוך "מילים שיעזרו".',
    },
    {
      icon: SlidersHorizontal,
      title: 'רמות קושי, טיימר ואתגרים',
      desc: 'בכפתור ההגדרות תוכל לבחור רמה ("מילים קלות מאוד", "מילים קלות" או "רגיל"), להגדיר טיימר, ולהפעיל מצב אתגר (הסתרת מחסן מילים או כותרות בעברית).',
    },
    {
      icon: BookmarkCheck,
      title: 'שאלות לחזרה, דילוג ואיפוס',
      desc: 'כפתור "חזרה" שומר שאלות שטעית בהן לתרגול נוסף, "סיפור אקראי" מחליף סיפור בכל רגע, ו"איפוס" מאפס את הניקוד וההיסטוריה.',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="ברוך הבא למימ״ד באנגלית"
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-stone-200 bg-[#FAF9F5] p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-3 border-b border-stone-200 pb-4 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white dark:bg-teal-600">
              <HelpCircle className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-stone-900 dark:text-slate-50">
                ברוך הבא למימ״ד באנגלית!
              </h2>
              <p className="text-xs text-stone-600 dark:text-slate-400">
                מדריך קצר להכרת הכפתורים והכלים לפני שמתחילים
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-stone-500 hover:bg-stone-200/70 cursor-pointer dark:text-slate-400 dark:hover:bg-slate-800"
            aria-label="סגור מדריך"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="flex items-start gap-3 rounded-xl border border-stone-200/90 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-stone-900 dark:text-slate-100">
                    {f.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-stone-600 dark:text-slate-300">
                    {f.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-200/80 bg-stone-100/80 px-3.5 py-2.5 text-xs text-stone-600 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300">
          <span className="flex items-center gap-1.5">
            <Shuffle className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
            בסיום כל סיפור תוצג לך מסך סיכום לפני המעבר לסיפור חדש
          </span>
          <span className="flex items-center gap-1 text-stone-500 dark:text-slate-400">
            <RotateCcw className="h-3 w-3" />
            אפשר לפתוח מדריך זה שוב מההגדרות
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-800 cursor-pointer dark:bg-teal-600 dark:hover:bg-teal-500"
        >
          <span>הבנתי, בוא נתחיל!</span>
          <ArrowLeft className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

interface StorySummaryModalProps {
  isOpen: boolean;
  storyTitleHe: string;
  storyLevel: StoryLevel;
  results: StoryQuestionResult[];
  onStartNextStory: () => void;
}

export function StorySummaryModal({
  isOpen,
  storyTitleHe,
  storyLevel,
  results,
  onStartNextStory,
}: StorySummaryModalProps) {
  if (!isOpen) return null;

  const correctCount = results.filter((r) => r.status === 'correct').length;
  const totalPoints = results.reduce((sum, r) => sum + r.pointsEarned, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="סיכום הסיפור"
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-stone-200 bg-[#FAF9F5] p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-stone-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
            סיימת את הסיפור · {LEVEL_LABELS_HE[storyLevel]}
          </p>
          <h2 className="mt-1 text-xl font-bold text-stone-900 dark:text-slate-50">
            סיכום: {storyTitleHe}
          </h2>

          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
            <span className="font-semibold text-stone-800 dark:text-slate-200">
              תשובות נכונות:{' '}
              <strong className="font-num text-emerald-700 dark:text-emerald-400">
                {correctCount} מתוך {results.length}
              </strong>
            </span>
            <span className="text-stone-300 dark:text-slate-700">·</span>
            <span className="font-semibold text-stone-800 dark:text-slate-200">
              ניקוד בסיפור:{' '}
              <strong className="font-num text-amber-700 dark:text-amber-400">
                +{totalPoints}
              </strong>
            </span>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {results.map((res, idx) => (
            <div
              key={`${res.questionId}_${idx}`}
              className={`rounded-xl border p-3.5 ${
                res.status === 'correct'
                  ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-800/70 dark:bg-emerald-950/35'
                  : res.status === 'timed_out'
                  ? 'border-amber-200 bg-amber-50/70 dark:border-amber-800/70 dark:bg-amber-950/35'
                  : 'border-rose-200 bg-rose-50/70 dark:border-rose-800/70 dark:bg-rose-950/35'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {res.status === 'correct' ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                ) : res.status === 'timed_out' ? (
                  <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                )}

                <div className="min-w-0 flex-1 space-y-1 text-xs">
                  <p
                    dir="ltr"
                    className="font-reading text-sm font-semibold text-stone-900 dark:text-slate-100"
                  >
                    {idx + 1}. {res.promptEn}
                  </p>
                  {res.status !== 'correct' && (
                    <div className="space-y-0.5 text-stone-700 dark:text-slate-300">
                      {res.selectedOptionText && (
                        <p dir="ltr" className="text-rose-700 dark:text-rose-300">
                          Your answer: {res.selectedOptionText}
                        </p>
                      )}
                      <p
                        dir="ltr"
                        className="font-semibold text-emerald-800 dark:text-emerald-300"
                      >
                        Correct answer: {res.correctOptionText}
                      </p>
                    </div>
                  )}
                  <p className="flex items-start gap-1 text-stone-600 dark:text-slate-300">
                    <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{res.explanationHe}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onStartNextStory}
          className="mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-800 cursor-pointer dark:bg-teal-600 dark:hover:bg-teal-500"
        >
          <span>עבור לסיפור חדש</span>
          <ArrowLeft className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

interface StreakCelebrationModalProps {
  streakCount: number | null;
  onContinue: () => void;
}

export function StreakCelebrationModal({
  streakCount,
  onContinue,
}: StreakCelebrationModalProps) {
  if (!streakCount) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="רצף הצלחות מרשים"
    >
      <div className="w-full max-w-md rounded-2xl border border-amber-300/90 bg-[#FAF9F5] p-6 text-center shadow-2xl dark:border-amber-700/70 dark:bg-slate-900">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300">
          <Sparkles className="h-7 w-7" />
        </div>

        <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-orange-600 dark:text-orange-400">
          <Flame className="h-4 w-4" />
          <span className="font-num">{streakCount} תשובות נכונות ברצף!</span>
        </div>

        <h2 className="mt-1.5 text-2xl font-bold text-stone-900 dark:text-slate-50">
          אתה בתנופה אדירה!
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
          הריכוז והקריאה שלך באנגלית משתפרים מסיפור לסיפור. המשך לשמור על הקצב
          המצוין הזה!
        </p>

        <button
          type="button"
          onClick={onContinue}
          className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-800 cursor-pointer dark:bg-teal-600 dark:hover:bg-teal-500"
        >
          <span>המשך לתרגול</span>
          <ArrowLeft className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

interface SupportiveBreakModalProps {
  isOpen: boolean;
  onTakeBreak: () => void;
  onSwitchToVeryEasy: () => void;
  onKeepPlaying: () => void;
}

export function SupportiveBreakModal({
  isOpen,
  onTakeBreak,
  onSwitchToVeryEasy,
  onKeepPlaying,
}: SupportiveBreakModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="רגע של הקשבה והפסקה"
    >
      <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-[#FAF9F5] p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
          <Coffee className="h-7 w-7" />
        </div>

        <h2 className="mt-4 text-center text-xl font-bold text-stone-900 dark:text-slate-50">
          לפעמים פשוט מגיע רגע לנוח
        </h2>

        <p className="mt-2.5 text-center text-sm leading-relaxed text-stone-700 dark:text-slate-300">
          שמנו לב שהשאלות האחרונות דרשו מאמץ גדול יותר, וזה טבעי לגמרי. לפעמים
          הראש עייף, יש עומס מסביב, או שפשוט כרגע זה לא הרגע הכי מתאים לשחק
          ולהתרכז.
        </p>

        <p className="mt-2 text-center text-xs leading-relaxed text-stone-500 dark:text-slate-400">
          התקדמות שלומדים בשלווה נשארת לאורך זמן. תוכל לעצור להפסקה קצרה ולחזור
          ברגע נוח יותר, או לעבור לקטעים קלים יותר.
        </p>

        <div className="mt-6 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onTakeBreak}
            className="min-h-[48px] w-full rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-teal-800 cursor-pointer dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            אקח הפסקה קטנה ואחזור בזמן נוח יותר
          </button>

          <button
            type="button"
            onClick={onSwitchToVeryEasy}
            className="min-h-[44px] w-full rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            עבור לרמת ״מילים קלות מאוד״
          </button>

          <button
            type="button"
            onClick={onKeepPlaying}
            className="min-h-[40px] w-full text-xs font-semibold text-stone-500 hover:text-stone-800 cursor-pointer dark:text-slate-400 dark:hover:text-slate-200"
          >
            תודה, אני מרגיש מוכן להמשיך כאן
          </button>
        </div>
      </div>
    </div>
  );
}
