// Validates all story data. Run with: npm run validate
import { ALL_STORIES } from '../src/data/stories';
import { BEGINNER_WORDS, BEGINNER_SENTENCES, buildWordExercise } from '../src/data/beginner';
import { SENTENCE_COMPLETIONS } from '../src/data/completions';
import { LEVEL_LABELS_HE } from '../src/types/story';
import { PRON_LESSONS, CATEGORIES, getPronLesson } from '../src/data/pronunciation';
import { COURSE_WEEKS, COURSE_FOUNDATIONS } from '../src/data/course';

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

// Sentence-completion exercises
const completionIds = new Set<string>();
const perLevel: Record<string, number> = {};
for (const c of SENTENCE_COMPLETIONS) {
  const w = `completion ${c.id}`;
  if (completionIds.has(c.id)) err(`${w}: duplicate id`);
  completionIds.add(c.id);
  if (!(c.level in LEVEL_LABELS_HE)) err(`${w}: unknown level ${c.level}`);
  perLevel[c.level] = (perLevel[c.level] ?? 0) + 1;
  if (c.sentence.split('___').length !== 2) err(`${w}: sentence must contain exactly one ___ blank`);
  if (!Array.isArray(c.options) || c.options.length < 3) err(`${w}: needs at least 3 options`);
  if (new Set(c.options.map((o) => o.trim().toLowerCase())).size !== c.options.length)
    err(`${w}: duplicate options`);
  if (c.options.some((o) => !o.trim())) err(`${w}: empty option`);
  if (!Number.isInteger(c.correctIndex) || c.correctIndex < 0 || c.correctIndex >= c.options.length)
    err(`${w}: correctIndex out of range`);
  if (!c.sentenceHe?.trim()) err(`${w}: empty sentenceHe`);
  if (!c.explanationHe?.trim()) err(`${w}: empty explanationHe`);
  if (!/[\u0590-\u05FF]/.test(c.explanationHe ?? '')) err(`${w}: explanationHe should be Hebrew`);
}
console.log(`Sentence completions: ${SENTENCE_COMPLETIONS.length}`);
for (const [level, n] of Object.entries(perLevel)) console.log(`  ${level}: ${n}`);
for (const level of Object.keys(LEVEL_LABELS_HE)) {
  if (!perLevel[level]) err(`no sentence completions for level ${level}`);
}

// Words and sentences tracks (each item has a difficulty level 1-3)
{
  const ids = new Set<string>();
  const heByGroup = new Set<string>();
  const wordsPerLevel: Record<number, number> = { 1: 0, 2: 0, 3: 0 };
  for (const w of BEGINNER_WORDS) {
    const where = `word ${w.id}`;
    if (ids.has(w.id)) err(`${where}: duplicate id`);
    ids.add(w.id);
    if (![1, 2, 3].includes(w.lvl)) err(`${where}: lvl must be 1, 2 or 3`);
    else wordsPerLevel[w.lvl]++;
    if (!w.en.trim() || !w.he.trim()) err(`${where}: empty en/he`);
    const key = `${w.group}|${w.he}`;
    if (heByGroup.has(key)) err(`${where}: Hebrew meaning "${w.he}" is used twice in group ${w.group}`);
    heByGroup.add(key);
  }
  const sentencesPerLevel: Record<number, number> = { 1: 0, 2: 0, 3: 0 };
  for (const x of BEGINNER_SENTENCES) {
    const where = `sentence ${x.id}`;
    if (ids.has(x.id)) err(`${where}: duplicate id`);
    ids.add(x.id);
    if (![1, 2, 3].includes(x.lvl)) err(`${where}: lvl must be 1, 2 or 3`);
    else sentencesPerLevel[x.lvl]++;
    if (!x.en.includes(x.clue)) err(`${where}: clue "${x.clue}" must appear in the sentence`);
    const options = [x.answerHe, ...x.wrongHe];
    if (new Set(options).size !== 4) err(`${where}: duplicate answers`);
  }
  for (const lvl of [1, 2, 3]) {
    if (wordsPerLevel[lvl] < 300) err(`words level ${lvl} has only ${wordsPerLevel[lvl]} items (need 300+)`);
    if (sentencesPerLevel[lvl] < 60) err(`sentences level ${lvl} has only ${sentencesPerLevel[lvl]} items (need 60+)`);
  }
  if (BEGINNER_WORDS.length < 1000) err(`only ${BEGINNER_WORDS.length} words (need 1000+)`);
  if (BEGINNER_SENTENCES.length < 200) err(`only ${BEGINNER_SENTENCES.length} sentences (need 200+)`);
  // Every word must be able to build a clean question: 4 different options, the right one first.
  for (const w of BEGINNER_WORDS) {
    const e = buildWordExercise(BEGINNER_WORDS.indexOf(w));
    if (new Set(e.options).size !== 4) err(`word ${w.id}: could not build 4 different options`);
    if (e.options[0] !== w.he) err(`word ${w.id}: correct option must be first`);
  }
  console.log(`Words per level: ${[1, 2, 3].map((l) => wordsPerLevel[l]).join(' / ')}`);
  console.log(`Sentences per level: ${[1, 2, 3].map((l) => sentencesPerLevel[l]).join(' / ')}`);
}

// Pronunciation and grammar lessons.
{
  const ids = new Set<string>();
  // Every sentence that already exists as a practice item: a lesson quiz must not reuse one.
  const norm = (t: string) => t.trim().toLowerCase().replace(/\s+/g, ' ');
  const practiceSentences = new Set<string>([
    ...SENTENCE_COMPLETIONS.map((c) => norm(c.sentence)),
    ...ALL_STORIES.flatMap((st) => st.questions.map((q) => norm(q.promptEn))),
    ...ALL_STORIES.flatMap((st) => st.sentences.map((x) => norm(x))),
  ]);
  let quizQuestions = 0;
  const cats = new Set(CATEGORIES.map((c) => c.id));
  let words = 0;
  let pairs = 0;
  const perCat: Record<string, number> = {};
  for (const l of PRON_LESSONS) {
    const w = `lesson ${l.id}`;
    if (ids.has(l.id)) err(`${w}: duplicate id`);
    ids.add(l.id);
    if (!cats.has(l.categoryId)) err(`${w}: unknown category`);
    perCat[l.categoryId] = (perCat[l.categoryId] ?? 0) + 1;
    if (!l.titleHe.trim() || !l.subtitleHe.trim()) err(`${w}: empty title or subtitle`);
    if (l.sections.length < 2) err(`${w}: needs at least 2 sections`);
    if (l.mistakesHe.length < 2) err(`${w}: needs at least 2 common mistakes`);
    const seen = new Set<string>();
    let lessonWords = 0;
    // No phonetic (IPA) notation or /slash/ transcriptions: lessons use Hebrew-letter hints only.
    const IPA = /[ɑɔɜəɪʊʃʒŋɛæʌðθˈː]|(?<![A-Za-z])\/[A-Za-z]{1,6}\/(?![A-Za-z])/;
    const lessonText = JSON.stringify(l);
    const bad = lessonText.match(IPA);
    if (bad) err(`${w}: contains IPA/slash notation "${bad[0]}"`);
    for (const s of l.sections) {
      if (!s.headingHe.trim() || s.bodyHe.length === 0 || s.bodyHe.some((t) => !t.trim())) err(`${w}: empty section text`);
      for (const grp of s.groups ?? []) {
        if (!grp.labelHe.trim() || grp.items.length < 2) err(`${w} / ${grp.labelHe}: group needs a label and 2+ words`);
        for (const e of grp.items) {
          lessonWords++;
          if (!/^[A-Za-z' .-]+$/.test(e.en)) err(`${w}: spoken text "${e.en}" must be plain English`);
          const key = e.en.toLowerCase();
          if (seen.has(key)) warnings.push(`${w}: "${e.en}" is listed twice`);
          seen.add(key);
          if (e.split && e.split.replace(/·/g, '').toLowerCase() !== e.en.toLowerCase()) err(`${w}: split "${e.split}" does not match "${e.en}"`);
        }
      }
      for (const pr of s.pairs ?? []) {
        pairs++;
        lessonWords += 2;
        if (!pr.a.en.trim() || !pr.b.en.trim()) err(`${w}: empty pair side`);
      }
    }
    if (lessonWords < 12) err(`${w}: only ${lessonWords} examples (need 12+)`);
    words += lessonWords;
    if (l.quiz) {
      if (l.quiz.length < 4) err(`${w}: quiz needs at least 4 questions`);
      for (const q of l.quiz) {
        quizQuestions++;
        if (!q.promptHe.trim()) err(`${w}: quiz question without a prompt`);
        if (q.options.length < 3) err(`${w}: quiz question needs 3+ options`);
        if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex >= q.options.length) {
          err(`${w}: quiz correctIndex out of range`);
        }
        // Case matters: a capitalization question can offer the same word in different case on purpose.
        if (new Set(q.options.map((o) => o.trim())).size !== q.options.length) {
          err(`${w}: quiz question has duplicate options`);
        }
        if (!q.explanationHe.trim()) err(`${w}: quiz question without an explanation`);
        const sentence = q.sentenceEn ? norm(q.sentenceEn) : '';
        if (sentence && practiceSentences.has(sentence)) {
          err(`${w}: quiz reuses a practice sentence "${q.sentenceEn}"`);
        }
      }
    }
  }
  for (const c of CATEGORIES) if (!perCat[c.id]) err(`category ${c.id} has no lessons`);
  // Course texts: a week that names a text must point at a story that carries all four
  // exam question types, and every story marked with a week must be linked from that week.
  for (const w of COURSE_WEEKS) {
    if (!w.textStoryId) continue;
    const st = ALL_STORIES.find((x) => x.id === w.textStoryId);
    if (!st) {
      err(`course week ${w.week}: unknown text "${w.textStoryId}"`);
      continue;
    }
    if (st.courseWeek !== w.week) err(`course week ${w.week}: text ${st.id} is marked as week ${st.courseWeek}`);
    if ((st.questions ?? []).length !== 4) err(`course text ${st.id}: expected 4 questions, found ${st.questions.length}`);
    const types = new Set((st.questions ?? []).map((q) => q.examType));
    for (const t of ['detail', 'cause_effect', 'main_idea', 'example']) {
      if (!types.has(t as never)) err(`course text ${st.id}: missing a ${t} question`);
    }
  }
  for (const st of ALL_STORIES) {
    if (st.courseWeek === undefined) continue;
    const w = COURSE_WEEKS.find((x) => x.week === st.courseWeek);
    if (!w || w.textStoryId !== st.id) err(`course text ${st.id}: week ${st.courseWeek} does not link back to it`);
  }

  // Course tab: every lesson it links to must exist, and every week needs topics and a text.
  const courseIds = new Set<string>([...COURSE_FOUNDATIONS, ...COURSE_WEEKS.flatMap((w) => w.lessonIds)]);
  for (const id of courseIds) if (!getPronLesson(id)) err(`course: unknown lesson id "${id}"`);
  if (COURSE_WEEKS.length !== 10) err(`course: expected 10 weeks, found ${COURSE_WEEKS.length}`);
  const seenWeeks = new Set<number>();
  for (const w of COURSE_WEEKS) {
    if (seenWeeks.has(w.week)) err(`course: duplicate week ${w.week}`);
    seenWeeks.add(w.week);
    if (w.topicsHe.length === 0 || w.topicsHe.some((t) => !t.trim())) err(`course week ${w.week}: empty topic`);
    if (!w.textHe.trim()) err(`course week ${w.week}: empty text name`);
  }

  console.log(`Pronunciation lessons: ${PRON_LESSONS.length} (${CATEGORIES.map((c) => perCat[c.id]).join(' / ')}), ${words} listening examples, ${pairs} contrast pairs, ${quizQuestions} authored quiz questions`);
}

for (const w of warnings) console.warn('WARN', w);
if (errors.length) {
  for (const e of errors) console.error('ERROR', e);
  console.error(`\nValidation FAILED: ${errors.length} error(s)`);
  process.exit(1);
}
console.log('Validation passed.');
