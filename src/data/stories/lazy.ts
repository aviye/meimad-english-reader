import type { Story } from '../../types/story';

/**
 * The story bank is the biggest data in the app (~900 KB of source). It is
 * loaded as its own chunk, after the shell is on screen, so the first paint no
 * longer waits for it. Node scripts and tests keep importing the eager
 * `ALL_STORIES` from './index' directly.
 */
let cache: Story[] | null = null;
let pending: Promise<Story[]> | null = null;

export function loadStoryBank(): Promise<Story[]> {
  if (cache) return Promise.resolve(cache);
  if (!pending) {
    pending = import('./index').then((m) => {
      cache = m.ALL_STORIES;
      return cache;
    });
  }
  return pending;
}

/** Already-loaded stories, or null while the chunk is still in flight. */
export function getStoryBankSync(): Story[] | null {
  return cache;
}
