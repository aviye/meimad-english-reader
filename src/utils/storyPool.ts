import type { LevelFilter, Story } from '../types/story';

/**
 * The pool a story is drawn from: the chosen level (or everything when the
 * filter is ALL), narrowed to one topic, with a safe fallback so a filter that
 * matches nothing still serves practice instead of an empty screen.
 */
export function getStoriesByLevel(
  stories: Story[],
  levelFilter: LevelFilter,
  categoryFilter: string = 'ALL'
): Story[] {
  const byLevel =
    levelFilter === 'ALL' ? stories : stories.filter((s) => s.level === levelFilter);
  const levelPool = byLevel.length > 0 ? byLevel : stories;
  if (categoryFilter === 'ALL') return levelPool;
  const byCat = levelPool.filter((s) => s.categoryHe === categoryFilter);
  return byCat.length > 0 ? byCat : levelPool;
}

/**
 * Picks the next story: an unseen one when there is one, never the story on
 * screen when the pool has alternatives, and a repeat only when the user allowed
 * repeats. `cycleCompleted` tells the caller that the unseen pool is empty and
 * repeats are off, which is what opens the "you finished the cycle" modal.
 */
export function pickRandomStory(
  stories: Story[],
  seenIds: string[],
  allowRepeats: boolean,
  levelFilter: LevelFilter,
  excludeStoryId?: string,
  categoryFilter: string = 'ALL'
): { story: Story | null; cycleCompleted: boolean } {
  const poolByLevel = getStoriesByLevel(stories, levelFilter, categoryFilter);
  const seenSet = new Set(seenIds);
  const unseen = poolByLevel.filter((s) => !seenSet.has(s.id));

  if (unseen.length > 0) {
    const candidates =
      unseen.length > 1 && excludeStoryId
        ? unseen.filter((s) => s.id !== excludeStoryId)
        : unseen;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    return { story: chosen, cycleCompleted: false };
  }

  if (!allowRepeats) {
    return { story: null, cycleCompleted: true };
  }

  const pool =
    poolByLevel.length > 1 && excludeStoryId
      ? poolByLevel.filter((s) => s.id !== excludeStoryId)
      : poolByLevel;
  const chosen = pool[Math.floor(Math.random() * pool.length)] ?? null;
  return { story: chosen, cycleCompleted: false };
}
