import { useMemo, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import type { Story, StoryLevel } from '../types/story';
import { LEVEL_LABELS_HE } from '../types/story';

interface Props {
  isOpen: boolean;
  /** Every story the app knows about. */
  stories: Story[];
  /** Stories the user has already opened at least once. */
  seenStoryIds: string[];
  /** The story on screen now, marked in the list. */
  currentStoryId: string | null;
  onPick: (storyId: string) => void;
  onClose: () => void;
}

const LEVEL_ORDER: StoryLevel[] = ['STARTER', 'BASIC', 'INTERMEDIATE', 'ADVANCED'];

/**
 * "Back to a story you have read": the only place in the app where the user
 * chooses a specific text instead of getting the next unseen one.
 */
export function StoryPickerModal({
  isOpen,
  stories,
  seenStoryIds,
  currentStoryId,
  onPick,
  onClose,
}: Props) {
  const [query, setQuery] = useState('');

  const readStories = useMemo(() => {
    const seen = new Set(seenStoryIds);
    const q = query.trim().toLowerCase();
    const list = stories.filter((s) => seen.has(s.id));
    const filtered = q
      ? list.filter(
          (s) =>
            s.titleHe.toLowerCase().includes(q) ||
            s.categoryHe.toLowerCase().includes(q) ||
            s.sentences[0]?.toLowerCase().includes(q)
        )
      : list;
    return [...filtered].sort((a, b) => {
      const byLevel = LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level);
      return byLevel !== 0 ? byLevel : a.titleHe.localeCompare(b.titleHe, 'he');
    });
  }, [stories, seenStoryIds, query]);

  const byLevel = useMemo(() => {
    const map = new Map<StoryLevel, Story[]>();
    for (const s of readStories) {
      const arr = map.get(s.level) ?? [];
      arr.push(s);
      map.set(s.level, arr);
    }
    return LEVEL_ORDER.filter((l) => (map.get(l) ?? []).length > 0).map((l) => ({
      level: l,
      items: map.get(l) ?? [],
    }));
  }, [readStories]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="חזרה לסיפור שכבר קראת"
    >
      <div className="flex max-h-[88vh] min-h-[45vh] w-full flex-col rounded-t-2xl bg-white shadow-xl sm:max-w-lg sm:rounded-2xl dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-stone-200 px-4 py-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-teal-700 dark:text-teal-400" />
            <p className="text-sm font-bold text-stone-800 dark:text-slate-100">חזרה לסיפור שכבר קראת</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="סגור"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-stone-500 hover:bg-stone-100 cursor-pointer dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-4 pt-3">
          <div className="flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950">
            <Search className="h-4 w-4 shrink-0 text-stone-400 dark:text-slate-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="חיפוש לפי כותרת או נושא"
              className="w-full bg-transparent text-sm text-stone-800 outline-none placeholder:text-stone-400 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
          </div>
          <p className="mt-2 text-[11px] text-stone-500 dark:text-slate-400">
            {readStories.length === 0
              ? 'עוד לא קראת סיפור. סיפור שתקרא יופיע כאן לחזרה.'
              : readStories.length === 1
              ? 'סיפור אחד שכבר קראת'
              : `${readStories.length} סיפורים שכבר קראת`}
          </p>
        </div>

        <div className="mt-2 flex-1 overflow-y-auto px-4 pb-4">
          {byLevel.map((group) => (
            <div key={group.level} className="mt-3">
              <p className="text-[11px] font-bold text-stone-500 dark:text-slate-400">
                {LEVEL_LABELS_HE[group.level]}
              </p>
              <div className="mt-1.5 space-y-1.5">
                {group.items.map((s) => {
                  const isCurrent = s.id === currentStoryId;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => onPick(s.id)}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-right transition-colors cursor-pointer ${
                        isCurrent
                          ? 'border-teal-600 bg-teal-50 dark:border-teal-500 dark:bg-teal-950/40'
                          : 'border-stone-200 bg-white hover:border-teal-500 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-teal-500'
                      }`}
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-stone-800 dark:text-slate-100">
                          {s.titleHe}
                        </span>
                        <span className="block truncate text-[11px] text-stone-500 dark:text-slate-400">
                          {s.categoryHe}
                          {isCurrent ? ' · הסיפור הנוכחי' : ''}
                        </span>
                      </span>
                      <span className="font-num shrink-0 text-[11px] text-stone-400 dark:text-slate-500">
                        {s.questions.length} שאלות
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
