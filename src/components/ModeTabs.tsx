import { Check } from 'lucide-react';
import { MODE_LABELS_HE, ModeProgress, PracticeMode } from '../types/story';
import { isModeReady, modeAccuracy } from '../utils/progress';

interface ModeTabsProps {
  mode: PracticeMode;
  progress: Record<PracticeMode, ModeProgress>;
  onSelect: (mode: PracticeMode) => void;
}

const MODES: PracticeMode[] = ['WORDS', 'SENTENCES', 'STORIES'];

/** Level selector at the top of the practice screen, with a small mastery bar on each tab. */
export function ModeTabs({ mode, progress, onSelect }: ModeTabsProps) {
  return (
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
              {ready && (
                <Check
                  className={`h-4 w-4 ${active ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'}`}
                  aria-label="שליטה טובה"
                />
              )}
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
  );
}

interface ModeLevelUpBannerProps {
  nextMode: PracticeMode;
  onSwitch: () => void;
  onDismiss: () => void;
}

const NEXT_QUESTION: Record<PracticeMode, string> = {
  WORDS: 'מוכן לעבור לרמת מילים?',
  SENTENCES: 'מוכן לעבור לרמת משפטים?',
  STORIES: 'מוכן לעבור לרמת סיפורים?',
};

/** Quiet, dismissible suggestion shown when the current level is mastered. */
export function ModeLevelUpBanner({ nextMode, onSwitch, onDismiss }: ModeLevelUpBannerProps) {
  return (
    <div
      role="status"
      className="mx-auto mt-2 flex max-w-2xl items-center justify-between gap-3 rounded-2xl border border-teal-300 bg-teal-50 px-4 py-2.5 text-sm dark:border-teal-700 dark:bg-teal-950/40"
    >
      <span className="font-semibold text-stone-800 dark:text-slate-100">{NEXT_QUESTION[nextMode]}</span>
      <span className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={onSwitch}
          className="min-h-[40px] rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white cursor-pointer dark:bg-teal-600"
        >
          כן, בוא נעבור
        </button>
        <button
          type="button"
          onClick={onDismiss}
          className="min-h-[40px] rounded-xl px-3 py-2 text-xs font-semibold text-stone-500 cursor-pointer dark:text-slate-400"
        >
          אחר כך
        </button>
      </span>
    </div>
  );
}
