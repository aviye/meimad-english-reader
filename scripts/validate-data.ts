// Validates all story data. Run with: npm run validate
import { ALL_STORIES } from '../src/data/stories';
import { LEVEL_LABELS_HE } from '../src/types/story';

const errors: string[] = [];
const warnings: string[] = [];
const err = (m: string) => errors.push(m);

const storyIds = new Set<string>();
const questionIds = new Set<string>();
let questionCount = 0;
const stats: Record<string, { stories: number; words: number }> = {};

for (const s of ALL_STORIES) {
  const where = `story ${s.id}`;
  if (storyIds.has(s.id)) err(`${where}: duplicate story id`);
  storyIds.add(s.id);
  if (!s.titleHe?.trim()) err(`${where}: empty titleHe`);
  if (!s.instructionHe?.trim()) err(`${where}: empty instructionHe`);
  if (!s.categoryHe?.trim()) err(`${where}: empty categoryHe`);
  if (!(s.level in LEVEL_LABELS_HE)) err(`${where}: unknown level ${s.level}`);
  if (!Array.isArray(s.sentences) || s.sentences.length === 0) err(`${where}: no sentences`);
  if (s.sentences.some((x) => !x.trim())) err(`${where}: empty sentence`);
  if (!s.wordBank?.length) err(`${where}: empty wordBank`);
  for (const w of s.wordBank ?? []) {
    if (!w.en?.trim() || !w.he?.trim()) err(`${where}: wordBank item with empty en/he`);
  }
  if (!s.questions?.length) err(`${where}: no questions`);

  const st = (stats[s.level] ??= { stories: 0, words: 0 });
  st.stories++;
  st.words += s.sentences.join(' ').split(/\s+/).length;

  for (const q of s.questions ?? []) {
    questionCount++;
    const qw = `${where} / ${q.id}`;
    if (questionIds.has(q.id)) err(`${qw}: duplicate question id`);
    questionIds.add(q.id);
    if (!q.promptEn?.trim()) err(`${qw}: empty promptEn`);
    if (!q.explanationHe?.trim()) err(`${qw}: empty explanationHe`);
    if (!Array.isArray(q.options) || q.options.length < 2) err(`${qw}: needs at least 2 options`);
    if (new Set(q.options.map((o) => o.trim().toLowerCase())).size !== q.options.length)
      err(`${qw}: duplicate options`);
    if (q.options.some((o) => !o.trim())) err(`${qw}: empty option`);
    if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex >= q.options.length)
      err(`${qw}: correctIndex out of range`);
    if (!q.evidenceSentenceIndices?.length) err(`${qw}: no evidenceSentenceIndices`);
    for (const i of q.evidenceSentenceIndices ?? []) {
      if (!Number.isInteger(i) || i < 0 || i >= s.sentences.length)
        err(`${qw}: evidence index ${i} out of range`);
    }
  }
}

console.log(`Stories: ${ALL_STORIES.length}, questions: ${questionCount}`);
for (const [level, v] of Object.entries(stats)) {
  console.log(`  ${level}: ${v.stories} stories, avg ${(v.words / v.stories).toFixed(1)} words`);
}
if (stats.STARTER && stats.BASIC && stats.STARTER.words / stats.STARTER.stories >= stats.BASIC.words / stats.BASIC.stories)
  err('STARTER stories must be shorter than BASIC on average');

for (const w of warnings) console.warn('WARN', w);
if (errors.length) {
  for (const e of errors) console.error('ERROR', e);
  console.error(`\nValidation FAILED: ${errors.length} error(s)`);
  process.exit(1);
}
console.log('Validation passed.');
