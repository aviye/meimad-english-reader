import { useState } from 'react';
import { CheckCircle2, Eye, EyeOff, RotateCcw, X } from 'lucide-react';
import { MistakeRecord } from '../types/story';
import { daysUntil, isDue } from '../utils/progress';

export { SettingsModal } from './SettingsModal';

interface MistakesReviewModalProps {
  isOpen: boolean;
  mistakes: MistakeRecord[];
  onClose: () => void;
  onPracticeMistake: (mistake: MistakeRecord) => void;
  onStartReviewSession?: (items: MistakeRecord[]) => void;
}

export function MistakesReviewModal({
  isOpen,
  mistakes,
  onClose,
  onPracticeMistake,
  onStartReviewSession,
}: MistakesReviewModalProps) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [showAll, setShowAll] = useState(false);

  if (!isOpen) return null;

  const now = Date.now();
  const sorted = [...mistakes].sort(
    (a, b) => Number(isDue(b, now)) - Number(isDue(a, now)) || (a.dueAt ?? 0) - (b.dueAt ?? 0)
  );
  const dueItems = sorted.filter((m) => isDue(m, now));
  const dueCount = dueItems.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="שאלות לחזרה"
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-stone-200 bg-[#FAF9F5] p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone-200 pb-3 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-stone-900 dark:text-slate-100">
              שאלות לחזרה ({mistakes.length})
            </h2>
            <p className="text-xs text-stone-500 dark:text-slate-400">
              חזרה מרווחת: שאלה שענית עליה נכון חוזרת אחרי יום, 3 ימים ושבוע, ואז יוצאת מהרשימה
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-stone-500 hover:bg-stone-200/70 cursor-pointer dark:text-slate-400 dark:hover:bg-slate-800"
            aria-label="סגור רשימת חזרה"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {mistakes.length === 0 ? (
          <div className="py-12 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 dark:text-emerald-400" />
            <p className="mt-3 text-base font-bold text-stone-800 dark:text-slate-100">
              כל הכבוד! אין כרגע שאלות לחזרה
            </p>
            <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">
              המשך לתרגל סיפורים והשלמות משפט; טעויות עתידיות יישמרו כאן לחזרה נוחה.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-2">
              {dueCount > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    onStartReviewSession ? onStartReviewSession(dueItems) : onPracticeMistake(dueItems[0])
                  }
                  className="min-h-[46px] flex-1 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-amber-700 cursor-pointer dark:bg-amber-700 dark:hover:bg-amber-600"
                >
                  התחל סבב חזרה ({dueCount} מוכנות)
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowAll((s) => !s)}
                aria-pressed={showAll}
                title={showAll ? 'הסתר את כל ההסברים' : 'הצג את כל ההסברים'}
                className="inline-flex min-h-[46px] shrink-0 items-center gap-1 rounded-xl border border-stone-300 bg-white px-3 text-xs font-semibold text-stone-700 cursor-pointer hover:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {showAll ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {sorted.map((m) => {
              const key = `${m.storyId}_${m.questionId}`;
              const isOpenExp = showAll || Boolean(revealed[key]);
              const isCompletion = m.kind === 'completion';
              return (
                <div
                  key={key}
                  className="rounded-xl border border-stone-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-400">
                        <span>{isCompletion ? 'השלמת משפט' : m.storyTitleHe}</span>
                        {isCompletion && (
                          <span className="rounded bg-teal-50 px-1.5 py-0.5 text-[10px] font-bold text-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
                            השלמה
                          </span>
                        )}
                      </p>
                      <p
                        dir="ltr"
                        className="font-reading text-sm font-semibold text-stone-900 dark:text-slate-100"
                      >
                        {m.promptEn}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onPracticeMistake(m)}
                      className="min-h-[40px] shrink-0 rounded-xl bg-teal-700 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-teal-800 cursor-pointer dark:bg-teal-600 dark:hover:bg-teal-500"
                    >
                      תרגל שאלה זו
                    </button>
                  </div>
                  <div className="mt-2">
                    {isOpenExp ? (
                      <p className="text-xs leading-relaxed text-stone-600 dark:text-slate-400">
                        {m.explanationHe}
                      </p>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setRevealed((prev) => ({ ...prev, [key]: true }))}
                        className="text-xs font-semibold text-teal-700 hover:underline cursor-pointer dark:text-teal-400"
                      >
                        הצג הסבר/רמז
                      </button>
                    )}
                  </div>
                  <p
                    className={`mt-1.5 text-xs font-semibold ${
                      isDue(m, now)
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-stone-500 dark:text-slate-400'
                    }`}
                  >
                    {isDue(m, now)
                      ? 'מוכנה לחזרה'
                      : `תחזור בעוד ${daysUntil(m.dueAt ?? 0, now)} ימים`}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

interface ResetConfirmModalProps {
  isOpen: boolean;
  onCancel: () => void;
  onConfirmReset: () => void;
}

export function ResetConfirmModal({
  isOpen,
  onCancel,
  onConfirmReset,
}: ResetConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[55] flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="איפוס התקדמות"
    >
      <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-[#FAF9F5] p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2.5 text-rose-700 dark:text-rose-400">
          <RotateCcw className="h-5 w-5" />
          <h2 className="text-lg font-bold">איפוס נתונים והתקדמות</h2>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-stone-700 dark:text-slate-300">
          האם אתה בטוח שברצונך לאפס את הניקוד, הרצף, אחוזי הדיוק, רשימת הטעויות
          והיסטוריית הסיפורים שכבר ראית? לא ניתן לבטל פעולה זו.
        </p>

        <div className="mt-5 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            ביטול
          </button>
          <button
            type="button"
            onClick={onConfirmReset}
            className="min-h-[44px] rounded-xl bg-rose-600 px-4 py-2 text-sm font-bold text-white hover:bg-rose-700 cursor-pointer"
          >
            אפס הכל
          </button>
        </div>
      </div>
    </div>
  );
}

interface CycleCompletedModalProps {
  isOpen: boolean;
  totalStories: number;
  onStartFreshCycle: () => void;
  onAllowRepeats: () => void;
}

export function CycleCompletedModal({
  isOpen,
  totalStories,
  onStartFreshCycle,
  onAllowRepeats,
}: CycleCompletedModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="השלמת את כל הסיפורים"
    >
      <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-[#FAF9F5] p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2.5 text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="h-6 w-6" />
          <h2 className="text-lg font-bold">סיימת את כל {totalStories} הסיפורים!</h2>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-stone-700 dark:text-slate-300">
          כל הכבוד על ההתמדה! קראת ותרגלת את כל מאגר הסיפורים בסבב הנוכחי. בחר
          כיצד תרצה להמשיך:
        </p>

        <div className="mt-5 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onStartFreshCycle}
            className="min-h-[48px] w-full rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-800 cursor-pointer dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            התחל סבב חדש (שמור על הניקוד)
          </button>
          <button
            type="button"
            onClick={onAllowRepeats}
            className="min-h-[44px] w-full rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            אפשר חזרה אקראית על סיפורים
          </button>
        </div>
      </div>
    </div>
  );
}

interface VersionModalProps {
  isOpen: boolean;
  onClose: () => void;
  isNative: boolean;
  info: { nativeVersion: string; nativeBuild: number; bundleVersion: string } | null;
  state: { kind: string; version?: string };
  onCheck: () => void;
  onApply: () => void;
  betaOn: boolean;
  onToggleBeta: (on: boolean) => void;
  runningBeta: boolean;
}

export function VersionModal({
  isOpen,
  onClose,
  isNative,
  info,
  state,
  onCheck,
  onApply,
  betaOn,
  onToggleBeta,
  runningBeta,
}: VersionModalProps) {
  if (!isOpen) return null;
  const checking = state.kind === 'checking';
  let statusText = 'עדיין לא נבדק';
  let statusTone = 'text-stone-600 dark:text-slate-300';
  if (!isNative) statusText = 'עדכונים אוטומטיים פועלים רק באפליקציית האנדרואיד';
  else if (checking) statusText = 'בודק...';
  else if (state.kind === 'up-to-date') {
    statusText = 'אתה על הגרסה העדכנית';
    statusTone = 'text-emerald-700 dark:text-emerald-400';
  } else if (state.kind === 'ready') {
    statusText = `יש עדכון חדש (${state.version}), הוא הורד ומוכן`;
    statusTone = 'text-teal-700 dark:text-teal-300';
  } else if (state.kind === 'offline') {
    statusText = 'אין חיבור לאינטרנט, לא הצלחתי לבדוק';
    statusTone = 'text-amber-700 dark:text-amber-400';
  } else if (state.kind === 'needs-newer-app') {
    statusText = 'יש גרסה חדשה שדורשת התקנה מחדש של האפליקציה (קובץ APK חדש)';
    statusTone = 'text-amber-700 dark:text-amber-400';
  } else if (state.kind === 'error') {
    statusText = 'הבדיקה לא הצליחה, נסה שוב מאוחר יותר';
    statusTone = 'text-amber-700 dark:text-amber-400';
  }
  const row = 'flex items-baseline justify-between gap-3 py-2';
  return (
    <div
      className="fixed inset-0 z-[55] flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="גרסת האפליקציה"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-stone-200 bg-[#FAF9F5] p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2.5">
          <h2 className="text-lg font-bold text-stone-900 dark:text-slate-50">
            גרסת האפליקציה
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="סגור"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-stone-500 cursor-pointer hover:bg-stone-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-3 divide-y divide-stone-200 text-sm dark:divide-slate-800">
          <div className={row}>
            <span className="text-stone-600 dark:text-slate-400">האפליקציה המותקנת</span>
            <span className="font-bold text-stone-900 dark:text-slate-50" dir="ltr">
              {info ? `${info.nativeVersion} (${info.nativeBuild})` : '-'}
            </span>
          </div>
          <div className={row}>
            <span className="text-stone-600 dark:text-slate-400">תוכן האפליקציה (עדכון חי)</span>
            <span className="font-bold text-stone-900 dark:text-slate-50" dir="ltr">
              {info ? info.bundleVersion + (runningBeta ? ' (בטא)' : '') : '-'}
            </span>
          </div>
        </div>

        <p className={`mt-3 rounded-xl bg-white px-3 py-2.5 text-sm font-semibold dark:bg-slate-800 ${statusTone}`}>
          {statusText}
        </p>

        <p className="mt-3 text-xs leading-relaxed text-stone-500 dark:text-slate-400">
          {betaOn ? 'עדכוני בטא פעילים במכשיר הזה. ' : ''}יש שני חלקים: האפליקציה עצמה (הקובץ שמותקן בטלפון) ותוכן האפליקציה, שמתעדכן לבד
          ברקע. רוב העדכונים מגיעים כעדכון חי, בלי להתקין קובץ חדש.
        </p>

        <label className="mt-3 flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-800">
          <div>
            <p className="text-sm font-bold text-stone-900 dark:text-slate-100">
              עדכוני בטא
            </p>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-slate-400">
              קבל גרסאות ניסיוניות לפני כולם. הן עלולות להיות לא יציבות. ההתקדמות נשמרת.
            </p>
          </div>
          <input
            type="checkbox"
            checked={betaOn}
            onChange={(e) => onToggleBeta(e.target.checked)}
            className="h-5 w-5 shrink-0 accent-teal-700 cursor-pointer"
          />
        </label>

        <div className="mt-5 flex items-center justify-end gap-2.5">
          {state.kind === 'ready' ? (
            <button
              type="button"
              onClick={onApply}
              className="min-h-[44px] rounded-xl bg-teal-700 px-4 py-2 text-sm font-bold text-white cursor-pointer dark:bg-teal-600"
            >
              לחץ לרענון
            </button>
          ) : (
            <button
              type="button"
              disabled={!isNative || checking}
              onClick={onCheck}
              className="min-h-[44px] rounded-xl bg-teal-700 px-4 py-2 text-sm font-bold text-white cursor-pointer disabled:opacity-50 dark:bg-teal-600"
            >
              {checking ? 'בודק...' : 'בדוק אם יש עדכון'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
