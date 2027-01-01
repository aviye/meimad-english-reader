// Core logic unit tests. Run with: npm run test:core
import assert from 'node:assert/strict';
import {
  activeDayStreak,
  advanceMistakes,
  BEGINNER_MASTERY_CORRECT,
  bucketAccuracy,
  COMPLETION_STORY_ID,
  localDateKey,
  nextLevel,
  recordBeginnerResult,
  recordCompletionMistake,
  resetSeenForPool,
  shouldSuggestLevelUp,
  toggleSavedWord,
  trackAnswer,
} from '../src/utils/progress';
import { DEFAULT_PERSISTED_STATE, normalizePersistedState, type PersistedState } from '../src/utils/storage';
import { parseBackup, serializeBackup } from '../src/utils/backupCore';
import { BEGINNER_WORDS, buildWordExercise } from '../src/data/beginner';
import { getStoriesByLevel, pickRandomStory } from '../src/utils/storyPool';
import type { MistakeRecord } from '../src/types/story';

const DAY_MS = 24 * 60 * 60 * 1000;
const NOW = new Date('2026-12-31T10:00:00').getTime();

// 1. resetSeenForPool must only remove IDs in the target pool.
{
  const seen = ['bw_1', 'bw_2', 'bs_1', 'comp_1', 'comp_2'];
  const after = resetSeenForPool(seen, ['comp_1', 'comp_2']);
  assert.deepEqual(after, ['bw_1', 'bw_2', 'bs_1']);
}

// 2. Completion mistakes are tracked and advance via spaced repetition.
{
  const ex = {
    id: 'comp_10',
    sentence: 'She ___ to school.',
    options: ['goes', 'go', 'going', 'gone'],
    correctIndex: 0,
    explanationHe: 'גוף שלישי יחיד.',
  };
  const added = recordCompletionMistake([], ex, 'go', false, NOW);
  assert.equal(added.length, 1);
  assert.equal(added[0].kind, 'completion');
  assert.equal(added[0].storyId, COMPLETION_STORY_ID);
  assert.equal(added[0].box, 0);

  const b1 = recordCompletionMistake(added, ex, '', true, NOW);
  assert.equal(b1[0].box, 1);
  const b2 = recordCompletionMistake(b1, ex, '', true, NOW + DAY_MS);
  assert.equal(b2[0].box, 2);
  const b3 = recordCompletionMistake(b2, ex, '', true, NOW + 4 * DAY_MS);
  assert.equal(b3[0].box, 3);
  const mastered = recordCompletionMistake(b3, ex, '', true, NOW + 12 * DAY_MS);
  assert.equal(mastered.length, 0);
}

// 3. Story mistakes advance through boxes 1->2->3->removed.
{
  let list: MistakeRecord[] = [
    {
      storyId: 's1',
      storyTitleHe: 'סיפור',
      questionId: 'q1',
      promptEn: 'Who?',
      wrongOptionText: 'A',
      correctOptionText: 'B',
      explanationHe: 'הסבר',
      timestamp: NOW,
      box: 0,
      dueAt: NOW,
    },
  ];
  list = advanceMistakes(list, 's1', 'q1', NOW);
  assert.equal(list[0].box, 1);
  list = advanceMistakes(list, 's1', 'q1', NOW);
  assert.equal(list[0].box, 2);
  list = advanceMistakes(list, 's1', 'q1', NOW);
  assert.equal(list[0].box, 3);
  list = advanceMistakes(list, 's1', 'q1', NOW);
  assert.equal(list.length, 0);
}

// 4. Beginner mastery closes mistake after BEGINNER_MASTERY_CORRECT in a row.
{
  let state = { ...DEFAULT_PERSISTED_STATE };
  const word = { id: 'bw_1', kind: 'word' as const };
  state = recordBeginnerResult(state, word, false, NOW);
  assert.equal(state.beginnerMistakes.bw_1.wrongCount, 1);
  for (let i = 0; i < BEGINNER_MASTERY_CORRECT - 1; i++) {
    state = recordBeginnerResult(state, word, true, NOW);
    assert.ok(state.beginnerMistakes.bw_1);
  }
  state = recordBeginnerResult(state, word, true, NOW);
  assert.equal(state.beginnerMistakes.bw_1, undefined);
  assert.equal(state.beginnerMastered, 1);
}

// 5. Daily streak + analytics buckets.
{
  let state: PersistedState = {
    ...DEFAULT_PERSISTED_STATE,
    settings: { ...DEFAULT_PERSISTED_STATE.settings, dailyGoal: 2, selectedLevel: 'BASIC' },
  };
  state = trackAnswer(state, true, NOW, 'STORIES', 5000, { storyLevel: 'BASIC', category: 'טבע' });
  assert.equal(activeDayStreak(state.daily, NOW), 0);
  state = trackAnswer(state, false, NOW, 'STORIES', 3000, { storyLevel: 'BASIC', category: 'טבע' });
  assert.equal(activeDayStreak(state.daily, NOW), 1);
  assert.equal(state.daily.lastGoalDate, localDateKey(NOW));
  assert.equal(bucketAccuracy(state.statsByStoryLevel.BASIC), 50);
  assert.equal(bucketAccuracy(state.statsByCategory['טבע']), 50);
  assert.equal(activeDayStreak(state.daily, NOW + 2 * DAY_MS), 0);

  // Level-up suggestion triggers after 9/10 correct.
  let lp: PersistedState = {
    ...DEFAULT_PERSISTED_STATE,
    settings: { ...DEFAULT_PERSISTED_STATE.settings, selectedLevel: 'STARTER' },
  };
  for (let i = 0; i < 9; i++) lp = trackAnswer(lp, true, NOW, 'STORIES');
  lp = trackAnswer(lp, false, NOW, 'STORIES');
  assert.equal(shouldSuggestLevelUp(lp), 'BASIC');
  assert.equal(nextLevel('ADVANCED'), null);
}

// 6. Saved words toggle is case-insensitive.
{
  let list = toggleSavedWord([], { en: 'Apple', he: 'תפוח', storyId: 's1' }, NOW);
  assert.equal(list.length, 1);
  list = toggleSavedWord(list, { en: 'apple', he: 'תפוח' }, NOW);
  assert.equal(list.length, 0);
}

// 7. Storage migration from legacy saves + backup round-trip validation.
{
  const legacy = { settings: { darkMode: true, timerSeconds: 120 }, stats: { score: 42 } };
  const norm = normalizePersistedState(legacy);
  assert.equal(norm.settings.themeMode, 'dark');
  assert.equal(norm.settings.storyCategoryFilter, 'ALL');
  assert.equal(norm.stats.score, 42);
  assert.deepEqual(norm.savedWords, []);

  const json = serializeBackup(norm);
  const parsed = parseBackup(json);
  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    assert.equal(parsed.state.stats.score, 42);
  }
  assert.equal(parseBackup('not json').ok, false);
  assert.equal(parseBackup(JSON.stringify({ format: 'other', version: 1, state: {} })).ok, false);
}

// 8. Word exercise distractor integrity across a sample.
{
  for (let i = 0; i < Math.min(50, BEGINNER_WORDS.length); i++) {
    const ex = buildWordExercise(i);
    assert.equal(ex.options.length, 4);
    assert.equal(new Set(ex.options).size, 4);
  }
}

// 9. Story pool: level and topic fallbacks, unseen first, no immediate repeat.
{
  const mk = (id: string, level: 'STARTER' | 'ADVANCED', categoryHe: string) =>
    ({
      id,
      titleHe: id,
      instructionHe: '',
      categoryHe,
      level,
      sentences: ['a'],
      wordBank: [],
      questions: [],
    }) as never;
  const pool = [mk('s1', 'STARTER', 'A'), mk('s2', 'STARTER', 'B'), mk('a1', 'ADVANCED', 'A')];

  assert.deepEqual(
    getStoriesByLevel(pool, 'STARTER').map((s) => s.id),
    ['s1', 's2']
  );
  // A level that matches nothing falls back to the whole bank.
  assert.equal(getStoriesByLevel([], 'ADVANCED').length, 0);
  assert.deepEqual(
    getStoriesByLevel(pool, 'STARTER', 'B').map((s) => s.id),
    ['s2']
  );
  // A topic that matches nothing inside the level falls back to the level pool.
  assert.deepEqual(
    getStoriesByLevel(pool, 'STARTER', 'missing').map((s) => s.id),
    ['s1', 's2']
  );

  // Unseen stories win over seen ones.
  const first = pickRandomStory(pool, [], false, 'ALL');
  assert.equal(first.cycleCompleted, false);
  assert.ok(first.story);
  // With every story seen and repeats off, the caller is told the cycle ended.
  const done = pickRandomStory(pool, ['s1', 's2', 'a1'], false, 'ALL');
  assert.equal(done.story, null);
  assert.equal(done.cycleCompleted, true);
  // With repeats allowed it serves one, and never the story on screen.
  for (let i = 0; i < 20; i++) {
    const again = pickRandomStory(pool, ['s1', 's2', 'a1'], true, 'ALL', 's1');
    assert.equal(again.cycleCompleted, false);
    assert.notEqual(again.story?.id, 's1');
  }
  // The only unseen story is never skipped in favour of the current one.
  const only = pickRandomStory(pool, ['s1', 's2'], false, 'ALL', 'a1');
  assert.equal(only.story?.id, 'a1');
}

console.log('Core tests passed (9 suites).');
