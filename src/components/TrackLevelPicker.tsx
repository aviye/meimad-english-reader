import { BEGINNER_LEVEL_OPTIONS, STORY_LEVEL_CHIPS, PracticeMode } from '../types/story';
import type { BeginnerLevelFilter, LevelFilter } from '../types/story';

interface TrackLevelPickerProps {
  mode: PracticeMode;
  beginnerLevel: BeginnerLevelFilter;
  storyLevel: LevelFilter;
  onBeginnerLevel: (level: BeginnerLevelFilter) => void;
  onStoryLevel: (level: LevelFilter) => void;
}

/**
 * Difficulty chips under the track tabs. Each track keeps its own choice:
 * words and sentences use three levels, stories use the four story levels.
 */
export function TrackLevelPicker({
  mode,
  beginnerLevel,
  storyLevel,
  onBeginnerLevel,
  onStoryLevel,
}: TrackLevelPickerProps) {
  const isStories = mode === 'STORIES';
  const options: { value: string | number; labelHe: string; active: boolean; pick: () => void }[] = isStories
    ? STORY_LEVEL_CHIPS.map((o) => ({
        value: o.value,
        labelHe: o.labelHe,
        active: o.value === storyLevel,
        pick: () => onStoryLevel(o.value),
      }))
    : BEGINNER_LEVEL_OPTIONS.map((o) => ({
        value: o.value,
        labelHe: o.labelHe,
        active: o.value === beginnerLevel,
        pick: () => onBeginnerLevel(o.value),
      }));
  return (
    <div
      role="radiogroup"
      aria-label="רמת קושי"
      data-tour="track-level"
      className="mx-auto mt-2 flex max-w-2xl items-center gap-2"
    >
      <span className="shrink-0 text-sm font-semibold text-stone-600 dark:text-slate-300">רמה:</span>
      <div className="flex min-w-0 flex-1 gap-1 overflow-x-auto">
        {options.map((o) => (
          <button
            key={String(o.value)}
            type="button"
            role="radio"
            aria-checked={o.active}
            onClick={o.pick}
            className={`min-h-[40px] flex-1 whitespace-nowrap rounded-full border px-3 text-sm font-bold cursor-pointer transition-colors ${
              o.active
                ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            {o.labelHe}
          </button>
        ))}
      </div>
    </div>
  );
}
