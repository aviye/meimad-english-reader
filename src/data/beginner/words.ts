/**
 * Beginner word list ("מילים"). One item per word. To add words, append a line
 * to the right group: the app builds the answer options by itself, picking
 * wrong meanings from the same group. Keep each Hebrew meaning unique and
 * avoid synonyms in the same group, so only one answer can be right.
 * Verbs are written in the infinitive.
 */
export type WordGroup =
  | 'animals'
  | 'people'
  | 'things'
  | 'food'
  | 'nature'
  | 'colors'
  | 'numbers'
  | 'describing'
  | 'actions'
  | 'other';

export interface BeginnerWord {
  /** Stable id, never reuse. */
  id: string;
  en: string;
  he: string;
  group: WordGroup;
}

const w = (en: string, he: string, group: WordGroup): BeginnerWord => ({
  id: `bw_${en.replace(/\s+/g, '_')}`,
  en,
  he,
  group,
});

export const BEGINNER_WORDS: BeginnerWord[] = [
  // animals
  w('cat', 'חתול', 'animals'),
  w('dog', 'כלב', 'animals'),
  w('bird', 'ציפור', 'animals'),
  w('fish', 'דג', 'animals'),
  w('cow', 'פרה', 'animals'),
  w('horse', 'סוס', 'animals'),
  w('pig', 'חזיר', 'animals'),
  w('duck', 'ברווז', 'animals'),
  w('frog', 'צפרדע', 'animals'),
  w('lion', 'אריה', 'animals'),
  w('bear', 'דוב', 'animals'),
  w('rabbit', 'ארנב', 'animals'),
  w('sheep', 'כבשה', 'animals'),
  w('monkey', 'קוף', 'animals'),
  // people
  w('mom', 'אמא', 'people'),
  w('dad', 'אבא', 'people'),
  w('boy', 'ילד', 'people'),
  w('girl', 'ילדה', 'people'),
  w('baby', 'תינוק', 'people'),
  w('man', 'גבר', 'people'),
  w('woman', 'אישה', 'people'),
  w('friend', 'חבר', 'people'),
  w('teacher', 'מורה', 'people'),
  // things
  w('house', 'בית', 'things'),
  w('door', 'דלת', 'things'),
  w('bed', 'מיטה', 'things'),
  w('table', 'שולחן', 'things'),
  w('chair', 'כיסא', 'things'),
  w('book', 'ספר', 'things'),
  w('pen', 'עט', 'things'),
  w('bag', 'תיק', 'things'),
  w('cup', 'כוס', 'things'),
  w('ball', 'כדור', 'things'),
  w('car', 'מכונית', 'things'),
  w('bus', 'אוטובוס', 'things'),
  w('hat', 'כובע', 'things'),
  w('shoe', 'נעל', 'things'),
  w('box', 'קופסה', 'things'),
  w('key', 'מפתח', 'things'),
  w('window', 'חלון', 'things'),
  w('clock', 'שעון', 'things'),
  // food
  w('apple', 'תפוח', 'food'),
  w('bread', 'לחם', 'food'),
  w('milk', 'חלב', 'food'),
  w('egg', 'ביצה', 'food'),
  w('water', 'מים', 'food'),
  w('cake', 'עוגה', 'food'),
  w('rice', 'אורז', 'food'),
  w('banana', 'בננה', 'food'),
  w('cheese', 'גבינה', 'food'),
  w('juice', 'מיץ', 'food'),
  // nature
  w('sun', 'שמש', 'nature'),
  w('moon', 'ירח', 'nature'),
  w('star', 'כוכב', 'nature'),
  w('tree', 'עץ', 'nature'),
  w('flower', 'פרח', 'nature'),
  w('rain', 'גשם', 'nature'),
  w('sea', 'ים', 'nature'),
  w('fire', 'אש', 'nature'),
  w('sky', 'שמיים', 'nature'),
  // colors
  w('red', 'אדום', 'colors'),
  w('blue', 'כחול', 'colors'),
  w('green', 'ירוק', 'colors'),
  w('yellow', 'צהוב', 'colors'),
  w('black', 'שחור', 'colors'),
  w('white', 'לבן', 'colors'),
  w('brown', 'חום', 'colors'),
  w('pink', 'ורוד', 'colors'),
  // numbers
  w('one', 'אחד', 'numbers'),
  w('two', 'שניים', 'numbers'),
  w('three', 'שלושה', 'numbers'),
  w('four', 'ארבעה', 'numbers'),
  w('five', 'חמישה', 'numbers'),
  w('ten', 'עשרה', 'numbers'),
  // describing
  w('big', 'גדול', 'describing'),
  w('small', 'קטן', 'describing'),
  w('hot', 'חם', 'describing'),
  w('cold', 'קר', 'describing'),
  w('happy', 'שמח', 'describing'),
  w('sad', 'עצוב', 'describing'),
  w('new', 'חדש', 'describing'),
  w('fast', 'מהיר', 'describing'),
  w('slow', 'איטי', 'describing'),
  w('good', 'טוב', 'describing'),
  w('bad', 'רע', 'describing'),
  w('tall', 'גבוה', 'describing'),
  // actions
  w('run', 'לרוץ', 'actions'),
  w('jump', 'לקפוץ', 'actions'),
  w('eat', 'לאכול', 'actions'),
  w('drink', 'לשתות', 'actions'),
  w('sit', 'לשבת', 'actions'),
  w('stand', 'לעמוד', 'actions'),
  w('sleep', 'לישון', 'actions'),
  w('read', 'לקרוא', 'actions'),
  w('write', 'לכתוב', 'actions'),
  w('walk', 'ללכת', 'actions'),
  w('play', 'לשחק', 'actions'),
  w('sing', 'לשיר', 'actions'),
  w('swim', 'לשחות', 'actions'),
  w('open', 'לפתוח', 'actions'),
  w('see', 'לראות', 'actions'),
  w('give', 'לתת', 'actions'),
  // other
  w('yes', 'כן', 'other'),
  w('no', 'לא', 'other'),
  w('hello', 'שלום', 'other'),
  w('day', 'יום', 'other'),
  w('night', 'לילה', 'other'),
  w('up', 'למעלה', 'other'),
  w('down', 'למטה', 'other'),
];
