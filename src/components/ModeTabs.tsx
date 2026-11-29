import { useState } from 'react';
import { MODE_LABELS_HE, ModeProgress, PracticeMode } from '../types/story';
import { MODE_WINDOW, isModeReady, modeAccuracy } from '../utils/progress';

interface ModeTabsProps {
  mode: PracticeMode;
  progress: Record<PracticeMode, ModeProgress>;
  onSelect: (mode: PracticeMode) => void;
}

const MODES: PracticeMode[] = ['WORDS', 'SENTENCES', 'STORIES'];

/** Level selector at the top of the practice screen, with a small mastery bar on each tab. */
export function ModeTabs({ mode, progress, onSelect }: ModeTabsProps) {
  const [infoOpen, setInfoOpen] = useState(false);
  return (
    <>
    <div
      role="tablist"
      aria-label="רמת תרגול"
      data-tour="mode-tabs"
      className="mx-auto grid max-w-2xl grid-cols-3 gap-1 rounded-2xl border border-stone-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900"
    >
      {MODES.map((m) => {
        const p = progress[m];
        const active = m === mode;
        const ready = isModeReady(p);
        const pct = Math.round(modeAccuracy(p) * 100);
        return (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(m)}
            className={`relative flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl px-2 py-1.5 text-base font-bold cursor-pointer transition-colors ${
              active
                ? 'bg-teal-700 text-white dark:bg-teal-600'
                : 'text-stone-700 hover:bg-stone-100 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <span className="inline-flex items-center gap-1">
              {MODE_LABELS_HE[m]}
            </span>
            <span
              className={`h-1.5 w-full overflow-hidden rounded-full ${
                active ? 'bg-white/30' : 'bg-stone-200 dark:bg-slate-700'
              }`}
              aria-label={p.results.length ? `דיוק ${pct} אחוז` : 'עדיין אין נתונים'}
            >
              <span
                className={`block h-full rounded-full ${
                  active ? 'bg-white' : ready ? 'bg-emerald-500' : 'bg-teal-600'
                }`}
                style={{ width: `${pct}%` }}
              />
            </span>
          </button>
        );
      })}
    </div>
    <div className="mx-auto mt-1.5 flex max-w-2xl justify-center">
      <button
        type="button"
        onClick={() => setInfoOpen(true)}
        className="min-h-[36px] cursor-pointer px-3 text-xs font-semibold text-teal-800 underline-offset-2 hover:underline dark:text-teal-300"
      >
        מה זה הפס מתחת לכל רמה?
      </button>
    </div>
    {infoOpen && (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="הסבר על פסי ההתקדמות"
        className="fixed inset-0 z-[70] flex items-center justify-center bg-stone-900/50 p-4 backdrop-blur-sm"
        onClick={() => setInfoOpen(false)}
      >
        <div
          className="w-full max-w-md rounded-2xl border border-stone-200 bg-[#FAF9F5] p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
          onClick={(e) => e.stopPropagation()}
        >
          <h2 className="text-lg font-bold text-stone-900 dark:text-slate-50">מה זה הפס מתחת לכל רמה?</h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-stone-700 dark:text-slate-300">
            <li>הפס מראה כמה תשובות נכונות היו לך ב־{MODE_WINDOW} התשובות האחרונות באותה רמה. כל רמה נספרת לבד.</li>
            <li>הוא עולה כשאתה עונה נכון, ויורד כשאתה טועה.</li>
            <li>אין דרך לתקן אותו בקיצור: כדי להעלות אותו צריך לענות נכון על השאלות הבאות, והתשובות הישנות יוצאות מהחישוב בהדרגה.</li>
            <li>כשאין עדיין תשובות ברמה, הפס ריק.</li>
            <li>הפס הוא רק מידע בשבילך. הוא לא פותח ולא נועל שום דבר, ואפשר לעבור בין הרמות בכל רגע.</li>
          </ul>
          <button
            type="button"
            onClick={() => setInfoOpen(false)}
            className="mt-5 flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-xl bg-teal-700 px-4 py-3 text-base font-bold text-white hover:bg-teal-800"
          >
            הבנתי
          </button>
        </div>
      </div>
    )}
    </>
  );
}
