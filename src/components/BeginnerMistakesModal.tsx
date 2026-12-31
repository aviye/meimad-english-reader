import { useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Play, X } from 'lucide-react';
import { BeginnerMistake, PracticeMode } from '../types/story';
import { BEGINNER_MASTERY_CORRECT } from '../utils/progress';
import { beginnerItemLabel } from '../data/beginner';

interface Props {
  isOpen: boolean;
  mode: PracticeMode;
  mistakes: BeginnerMistake[];
  mastered: number;
  onClose: () => void;
  onStartReview: () => void;
}

/** Open mistakes for words or sentences, most wrong first, with hidden translations to avoid spoilers. */
export function BeginnerMistakesModal({ isOpen, mode, mistakes, mastered, onClose, onStartReview }: Props) {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [showAll, setShowAll] = useState(false);

  if (!isOpen) return null;
  const noun = mode === 'WORDS' ? 'מילים' : 'משפטים';
  const items = mistakes
    .map((m) => ({ m, label: beginnerItemLabel(m.id) }))
    .filter((x): x is { m: BeginnerMistake; label: { en: string; he: string } } => x.label !== null);

  const toggleReveal = (id: string) =>
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="חזרה על טעויות"
    >
      <div className="max-h-[88vh] w-full max-w-md overflow-y-auto rounded-2xl border border-stone-200 bg-[#FAF9F5] p-5 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-3 border-b border-stone-200 pb-3 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-stone-900 dark:text-slate-100">חזרה על טעויות</h2>
            <p className="mt-0.5 text-xs leading-relaxed text-stone-500 dark:text-slate-400">
              כל {mode === 'WORDS' ? 'מילה' : 'משפט'} שטעית בו נשמר כאן. אחרי {BEGINNER_MASTERY_CORRECT} תשובות נכונות
              ברצף הוא יוצא מהרשימה.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-stone-500 hover:bg-stone-200/70 cursor-pointer dark:text-slate-400 dark:hover:bg-slate-800"
            aria-label="סגור"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-xl border border-stone-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-xs text-stone-500 dark:text-slate-400">ממתינים לחזרה</div>
            <div className="font-num text-2xl font-bold text-stone-900 dark:text-slate-100">{items.length}</div>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-xs text-stone-500 dark:text-slate-400">שלטת בהם</div>
            <div className="font-num text-2xl font-bold text-emerald-600 dark:text-emerald-400">{mastered}</div>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="mt-5 py-6 text-center">
            <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-600 dark:text-emerald-400" />
            <p className="mt-2 text-base font-bold text-stone-900 dark:text-slate-100">אין טעויות פתוחות</p>
            <p className="mt-1 text-sm text-stone-600 dark:text-slate-300">
              כל {noun} שתטעה בהם יופיעו כאן אוטומטית.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={onStartReview}
                className="flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-base font-bold text-white hover:bg-teal-800"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>התחל חזרה ({items.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setShowAll((s) => !s)}
                aria-pressed={showAll}
                className="inline-flex min-h-[48px] shrink-0 items-center gap-1 rounded-xl border border-stone-300 bg-white px-3 text-xs font-semibold text-stone-700 cursor-pointer hover:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                title={showAll ? 'הסתר את כל הפירושים' : 'הצג את כל הפירושים'}
              >
                {showAll ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <ul className="mt-3 divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-950/60">
              {items.map(({ m, label }) => {
                const visible = showAll || Boolean(revealedIds[m.id]);
                return (
                  <li key={m.id} className="flex items-center justify-between gap-3 px-3 py-2.5">
                    <div className="min-w-0 flex-1">
                      <p dir="ltr" lang="en" className="truncate text-left text-base font-bold text-stone-900 dark:text-slate-100">
                        {label.en}
                      </p>
                      {visible ? (
                        <p className="truncate text-xs text-stone-600 dark:text-slate-300">{label.he}</p>
                      ) : (
                        <button
                          type="button"
                          onClick={() => toggleReveal(m.id)}
                          className="text-xs font-semibold text-teal-700 hover:underline cursor-pointer dark:text-teal-400"
                        >
                          הצג פירוש
                        </button>
                      )}
                    </div>
                    <div className="shrink-0 text-left text-xs text-stone-600 dark:text-slate-300">
                      <p>
                        טעויות: <span className="font-num font-bold">{m.wrongCount}</span>
                      </p>
                      <p>
                        שליטה: <span className="font-num">{m.consecutiveCorrect}/{BEGINNER_MASTERY_CORRECT}</span>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
