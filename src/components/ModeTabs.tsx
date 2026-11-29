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
