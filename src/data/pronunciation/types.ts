/** Pronunciation help-lessons: reading and pronunciation rules with listening examples. */
export interface Ex {
  en: string;
  /** Syllable split shown under the word, e.g. "win·dow". */
  split?: string;
  noteHe?: string;
}
export interface Pair {
  a: Ex;
  b: Ex;
  noteHe?: string;
}
export interface ExGroup {
  labelHe: string;
  items: Ex[];
}
export interface Section {
  headingHe: string;
  bodyHe: string[];
  groups?: ExGroup[];
  pairs?: Pair[];
  tipHe?: string;
}
export type CategoryId = 'grammar' | 'letters' | 'endings' | 'advanced';

/** One authored question for a grammar lesson quiz. */
export interface LessonQuizQuestion {
  /** Hebrew instruction shown above the options. */
  promptHe: string;
  /** English sentence shown LTR, with ___ marking the gap. Empty when the question is about a word. */
  sentenceEn?: string;
  options: string[];
  correctIndex: number;
  explanationHe: string;
}

export interface PronLesson {
  id: string;
  categoryId: CategoryId;
  titleHe: string;
  subtitleHe: string;
  sections: Section[];
  mistakesHe: string[];
  /**
   * Authored quiz. Grammar lessons write their own questions (each one a fresh
   * sentence, never a practice item); pronunciation lessons leave this empty and
   * get the generated listening quiz instead.
   */
  quiz?: LessonQuizQuestion[];
}

export const CATEGORIES: { id: CategoryId; titleHe: string; subtitleHe: string }[] = [
  { id: 'grammar', titleHe: 'דקדוק ומבנה המשפט', subtitleHe: 'אותיות גדולות, חלקי דיבר, מילון, מילות שאלה, כינויים, משפחות מילים, תחיליות וסיומות, BE, HAVE וזמנים' },
  { id: 'letters', titleHe: 'כללי אותיות וצלילים', subtitleHe: 'C ו-G, Y בסוף מילה, Magic E, Bossy R, צמדי אותיות ומשפחות מילים' },
  { id: 'endings', titleHe: 'סיומות והגייה', subtitleHe: 's כ-ס׳ או ז׳, סיומת ed, תחיליות וסיומות' },
  { id: 'advanced', titleHe: 'קריאה מתקדמת', subtitleHe: 'אותיות שותקות, הברות, מילים מחוברות, דגש והגייה טבעית' },
];

/**
 * Compact authoring helpers. A word is written "en", "en=note" or "en|split=note":
 *   g('label', 'city=סִיטִי; window|win·dow')
 */
function ex(spec: string): Ex {
  const [head, ...noteParts] = spec.split('=');
  const [en, split] = head.split('|');
  const out: Ex = { en: en.trim() };
  if (split) out.split = split.trim();
  const note = noteParts.join('=').trim();
  if (note) out.noteHe = note;
  return out;
}
/** Items are separated by ";" so phrases and notes may contain commas. */
export function g(labelHe: string, specs: string): ExGroup {
  return { labelHe, items: specs.split(';').map((s) => ex(s.trim())).filter((e) => e.en) };
}
export function p(a: string, b: string, noteHe?: string): Pair {
  return { a: ex(a), b: ex(b), noteHe };
}
