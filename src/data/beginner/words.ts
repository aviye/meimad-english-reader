/**
 * Beginner word list ("מילים"). One item per word. To add words, append a line
 * to the right group: the app builds the answer options by itself, picking
 * wrong meanings from the same group. Keep each Hebrew meaning unique and
 * avoid synonyms in the same group, so only one answer can be right.
 * Verbs are written in the infinitive.
 * `lvl` splits the list by how common and how complex the word is:
 * 1 very basic, 2 everyday, 3 harder. New words go to the end, under their level.
 */
import type { BeginnerLevel } from '../../types/story';
import { LEVEL1_SPECS } from './wordsLevel1';
import { LEVEL2_SPECS } from './wordsLevel2';
import { LEVEL3_SPECS } from './wordsLevel3';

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
  | 'other'
  | 'body'
  | 'clothes'
  | 'home'
  | 'places'
  | 'school'
  | 'feelings'
  | 'jobs'
  | 'transport'
  | 'time'
  | 'weather'
  | 'sports'
  | 'music'
  | 'money'
  | 'tech'
  | 'society'
  | 'health';

/** Bulk entry: a group and "english|hebrew;english|hebrew" pairs. */
export type WordSpec = [WordGroup, string];

export interface BeginnerWord {
  /** Stable id, never reuse. */
  id: string;
  en: string;
  he: string;
  group: WordGroup;
  /** 1 = very basic, 2 = everyday, 3 = harder. */
  lvl: BeginnerLevel;
}

const w = (en: string, he: string, group: WordGroup, lvl: BeginnerLevel): BeginnerWord => ({
  id: `bw_${en.replace(/\s+/g, '_')}`,
  en,
  he,
  group,
  lvl,
});

export const BEGINNER_WORDS: BeginnerWord[] = [
  // animals
  w('cat', 'חתול', 'animals', 1),
  w('dog', 'כלב', 'animals', 1),
  w('bird', 'ציפור', 'animals', 1),
  w('fish', 'דג', 'animals', 1),
  w('cow', 'פרה', 'animals', 1),
  w('horse', 'סוס', 'animals', 1),
  w('pig', 'חזיר', 'animals', 2),
  w('duck', 'ברווז', 'animals', 2),
  w('frog', 'צפרדע', 'animals', 2),
  w('lion', 'אריה', 'animals', 2),
  w('bear', 'דוב', 'animals', 2),
  w('rabbit', 'ארנב', 'animals', 2),
  w('sheep', 'כבשה', 'animals', 2),
  w('monkey', 'קוף', 'animals', 2),
  // people
  w('mom', 'אמא', 'people', 1),
  w('dad', 'אבא', 'people', 1),
  w('boy', 'ילד', 'people', 1),
  w('girl', 'ילדה', 'people', 1),
  w('baby', 'תינוק', 'people', 1),
  w('man', 'גבר', 'people', 1),
  w('woman', 'אישה', 'people', 2),
  w('friend', 'חבר', 'people', 2),
  w('teacher', 'מורה', 'people', 2),
  // things
  w('house', 'בית', 'things', 1),
  w('door', 'דלת', 'things', 1),
  w('bed', 'מיטה', 'things', 1),
  w('table', 'שולחן', 'things', 1),
  w('chair', 'כיסא', 'things', 1),
  w('book', 'ספר', 'things', 1),
  w('pen', 'עט', 'things', 1),
  w('bag', 'תיק', 'things', 1),
  w('cup', 'כוס', 'things', 1),
  w('ball', 'כדור', 'things', 1),
  w('car', 'מכונית', 'things', 1),
  w('bus', 'אוטובוס', 'things', 1),
  w('hat', 'כובע', 'things', 1),
  w('shoe', 'נעל', 'things', 2),
  w('box', 'קופסה', 'things', 1),
  w('key', 'מפתח', 'things', 2),
  w('window', 'חלון', 'things', 2),
  w('clock', 'שעון', 'things', 2),
  // food
  w('apple', 'תפוח', 'food', 1),
  w('bread', 'לחם', 'food', 1),
  w('milk', 'חלב', 'food', 1),
  w('egg', 'ביצה', 'food', 1),
  w('water', 'מים', 'food', 1),
  w('cake', 'עוגה', 'food', 1),
  w('rice', 'אורז', 'food', 2),
  w('banana', 'בננה', 'food', 2),
  w('cheese', 'גבינה', 'food', 2),
  w('juice', 'מיץ', 'food', 2),
  // nature
  w('sun', 'שמש', 'nature', 1),
  w('moon', 'ירח', 'nature', 1),
  w('star', 'כוכב', 'nature', 1),
  w('tree', 'עץ', 'nature', 1),
  w('flower', 'פרח', 'nature', 1),
  w('rain', 'גשם', 'nature', 1),
  w('sea', 'ים', 'nature', 1),
  w('fire', 'אש', 'nature', 2),
  w('sky', 'שמיים', 'nature', 2),
  // colors
  w('red', 'אדום', 'colors', 1),
  w('blue', 'כחול', 'colors', 1),
  w('green', 'ירוק', 'colors', 1),
  w('yellow', 'צהוב', 'colors', 1),
  w('black', 'שחור', 'colors', 1),
  w('white', 'לבן', 'colors', 1),
  w('brown', 'חום', 'colors', 2),
  w('pink', 'ורוד', 'colors', 2),
  // numbers
  w('one', 'אחד', 'numbers', 1),
  w('two', 'שניים', 'numbers', 1),
  w('three', 'שלושה', 'numbers', 1),
  w('four', 'ארבעה', 'numbers', 1),
  w('five', 'חמישה', 'numbers', 1),
  w('ten', 'עשרה', 'numbers', 1),
  // describing
  w('big', 'גדול', 'describing', 1),
  w('small', 'קטן', 'describing', 1),
  w('hot', 'חם', 'describing', 1),
  w('cold', 'קר', 'describing', 1),
  w('happy', 'שמח', 'describing', 1),
  w('sad', 'עצוב', 'describing', 1),
  w('new', 'חדש', 'describing', 1),
  w('fast', 'מהיר', 'describing', 1),
  w('slow', 'איטי', 'describing', 2),
  w('good', 'טוב', 'describing', 1),
  w('bad', 'רע', 'describing', 1),
  w('tall', 'גבוה', 'describing', 2),
  // actions
  w('run', 'לרוץ', 'actions', 1),
  w('jump', 'לקפוץ', 'actions', 2),
  w('eat', 'לאכול', 'actions', 1),
  w('drink', 'לשתות', 'actions', 1),
  w('sit', 'לשבת', 'actions', 1),
  w('stand', 'לעמוד', 'actions', 1),
  w('sleep', 'לישון', 'actions', 1),
  w('read', 'לקרוא', 'actions', 1),
  w('write', 'לכתוב', 'actions', 2),
  w('walk', 'ללכת', 'actions', 1),
  w('play', 'לשחק', 'actions', 1),
  w('sing', 'לשיר', 'actions', 2),
  w('swim', 'לשחות', 'actions', 2),
  w('open', 'לפתוח', 'actions', 1),
  w('see', 'לראות', 'actions', 1),
  w('give', 'לתת', 'actions', 1),
  // other
  w('yes', 'כן', 'other', 1),
  w('no', 'לא', 'other', 1),
  w('hello', 'שלום', 'other', 1),
  w('day', 'יום', 'other', 1),
  w('night', 'לילה', 'other', 1),
  w('up', 'למעלה', 'other', 1),
  w('down', 'למטה', 'other', 1),

  // ---- level 2 additions (everyday words)
  w('turtle', 'צב', 'animals', 2), w('snake', 'נחש', 'animals', 2), w('elephant', 'פיל', 'animals', 2),
  w('tiger', 'נמר', 'animals', 2), w('mouse', 'עכבר', 'animals', 2), w('spider', 'עכביש', 'animals', 2),
  w('goat', 'עז', 'animals', 2), w('chicken', 'תרנגולת', 'animals', 2),
  w('doctor', 'רופא', 'people', 2), w('brother', 'אח', 'people', 2), w('sister', 'אחות', 'people', 2),
  w('uncle', 'דוד', 'people', 2), w('student', 'תלמיד', 'people', 2), w('king', 'מלך', 'people', 2),
  w('farmer', 'חקלאי', 'people', 2),
  w('phone', 'טלפון', 'things', 2), w('computer', 'מחשב', 'things', 2), w('paper', 'נייר', 'things', 2),
  w('umbrella', 'מטרייה', 'things', 2), w('mirror', 'מראה', 'things', 2), w('lamp', 'מנורה', 'things', 2),
  w('ticket', 'כרטיס', 'things', 2), w('ring', 'טבעת', 'things', 2), w('bicycle', 'אופניים', 'things', 2),
  w('train', 'רכבת', 'things', 2), w('boat', 'סירה', 'things', 2),
  w('soup', 'מרק', 'food', 2), w('salad', 'סלט', 'food', 2), w('butter', 'חמאה', 'food', 2),
  w('sugar', 'סוכר', 'food', 2), w('salt', 'מלח', 'food', 2), w('potato', 'תפוח אדמה', 'food', 2),
  w('tomato', 'עגבנייה', 'food', 2), w('orange', 'תפוז', 'food', 2), w('lemon', 'לימון', 'food', 2),
  w('honey', 'דבש', 'food', 2),
  w('river', 'נהר', 'nature', 2), w('mountain', 'הר', 'nature', 2), w('grass', 'דשא', 'nature', 2),
  w('snow', 'שלג', 'nature', 2), w('wind', 'רוח', 'nature', 2), w('cloud', 'ענן', 'nature', 2),
  w('beach', 'חוף', 'nature', 2), w('forest', 'יער', 'nature', 2), w('island', 'אי', 'nature', 2),
  w('gray', 'אפור', 'colors', 2), w('purple', 'סגול', 'colors', 2),
  w('twenty', 'עשרים', 'numbers', 2), w('hundred', 'מאה', 'numbers', 2), w('thousand', 'אלף', 'numbers', 2),
  w('zero', 'אפס', 'numbers', 2),
  w('heavy', 'כבד', 'describing', 2), w('dirty', 'מלוכלך', 'describing', 2), w('clean', 'נקי', 'describing', 2),
  w('empty', 'ריק', 'describing', 2), w('full', 'מלא', 'describing', 2), w('soft', 'רך', 'describing', 2),
  w('sweet', 'מתוק', 'describing', 2), w('wet', 'רטוב', 'describing', 2), w('dry', 'יבש', 'describing', 2),
  w('young', 'צעיר', 'describing', 2), w('strong', 'חזק', 'describing', 2), w('weak', 'חלש', 'describing', 2),
  w('rich', 'עשיר', 'describing', 2),
  w('climb', 'לטפס', 'actions', 2), w('throw', 'לזרוק', 'actions', 2), w('catch', 'לתפוס', 'actions', 2),
  w('cook', 'לבשל', 'actions', 2), w('wash', 'לשטוף', 'actions', 2), w('draw', 'לצייר', 'actions', 2),
  w('dance', 'לרקוד', 'actions', 2), w('laugh', 'לצחוק', 'actions', 2), w('cry', 'לבכות', 'actions', 2),
  w('ask', 'לשאול', 'actions', 2), w('wait', 'לחכות', 'actions', 2), w('build', 'לבנות', 'actions', 2),
  w('buy', 'לקנות', 'actions', 2), w('sell', 'למכור', 'actions', 2), w('carry', 'לשאת', 'actions', 2),
  w('push', 'לדחוף', 'actions', 2), w('pull', 'למשוך', 'actions', 2),
  w('today', 'היום', 'other', 2), w('tomorrow', 'מחר', 'other', 2), w('yesterday', 'אתמול', 'other', 2),
  w('morning', 'בוקר', 'other', 2), w('evening', 'ערב', 'other', 2), w('always', 'תמיד', 'other', 2),
  w('never', 'אף פעם', 'other', 2), w('maybe', 'אולי', 'other', 2), w('because', 'כי', 'other', 2),
  w('without', 'בלי', 'other', 2),

  // ---- level 3 additions (harder words)
  w('dolphin', 'דולפין', 'animals', 3), w('eagle', 'נשר', 'animals', 3), w('butterfly', 'פרפר', 'animals', 3),
  w('squirrel', 'סנאי', 'animals', 3), w('crocodile', 'תנין', 'animals', 3), w('giraffe', 'ג׳ירפה', 'animals', 3),
  w('owl', 'ינשוף', 'animals', 3), w('whale', 'לווייתן', 'animals', 3), w('camel', 'גמל', 'animals', 3),
  w('neighbor', 'שכן', 'people', 3), w('stranger', 'זר', 'people', 3), w('guest', 'אורח', 'people', 3),
  w('judge', 'שופט', 'people', 3), w('soldier', 'חייל', 'people', 3), w('pilot', 'טייס', 'people', 3),
  w('artist', 'אמן', 'people', 3), w('engineer', 'מהנדס', 'people', 3), w('thief', 'גנב', 'people', 3),
  w('ladder', 'סולם', 'things', 3), w('blanket', 'שמיכה', 'things', 3), w('envelope', 'מעטפה', 'things', 3),
  w('scissors', 'מספריים', 'things', 3), w('wallet', 'ארנק', 'things', 3), w('suitcase', 'מזוודה', 'things', 3),
  w('candle', 'נר', 'things', 3), w('hammer', 'פטיש', 'things', 3), w('button', 'כפתור', 'things', 3),
  w('passport', 'דרכון', 'things', 3),
  w('vegetable', 'ירק', 'food', 3), w('flour', 'קמח', 'food', 3), w('pepper', 'פלפל', 'food', 3),
  w('cucumber', 'מלפפון', 'food', 3), w('garlic', 'שום', 'food', 3), w('onion', 'בצל', 'food', 3),
  w('grape', 'ענב', 'food', 3), w('peach', 'אפרסק', 'food', 3), w('pumpkin', 'דלעת', 'food', 3),
  w('valley', 'עמק', 'nature', 3), w('desert', 'מדבר', 'nature', 3), w('storm', 'סערה', 'nature', 3),
  w('lightning', 'ברק', 'nature', 3), w('waterfall', 'מפל', 'nature', 3), w('volcano', 'הר געש', 'nature', 3),
  w('rainbow', 'קשת', 'nature', 3), w('earthquake', 'רעידת אדמה', 'nature', 3), w('shadow', 'צל', 'nature', 3),
  w('brave', 'אמיץ', 'describing', 3), w('honest', 'ישר', 'describing', 3), w('lazy', 'עצלן', 'describing', 3),
  w('curious', 'סקרן', 'describing', 3), w('dangerous', 'מסוכן', 'describing', 3),
  w('expensive', 'יקר', 'describing', 3), w('cheap', 'זול', 'describing', 3), w('narrow', 'צר', 'describing', 3),
  w('gentle', 'עדין', 'describing', 3), w('generous', 'נדיב', 'describing', 3),
  w('nervous', 'עצבני', 'describing', 3), w('ancient', 'עתיק', 'describing', 3),
  w('fragile', 'שביר', 'describing', 3),
  w('borrow', 'ללוות', 'actions', 3), w('explain', 'להסביר', 'actions', 3), w('decide', 'להחליט', 'actions', 3),
  w('remember', 'לזכור', 'actions', 3), w('forget', 'לשכוח', 'actions', 3), w('repair', 'לתקן', 'actions', 3),
  w('invite', 'להזמין', 'actions', 3), w('arrive', 'להגיע', 'actions', 3), w('enjoy', 'ליהנות', 'actions', 3),
  w('discover', 'לגלות', 'actions', 3), w('protect', 'להגן', 'actions', 3), w('whisper', 'ללחוש', 'actions', 3),
  w('suddenly', 'פתאום', 'other', 3), w('almost', 'כמעט', 'other', 3), w('together', 'יחד', 'other', 3),
  w('instead', 'במקום', 'other', 3), w('already', 'כבר', 'other', 3), w('usually', 'בדרך כלל', 'other', 3),
  w('however', 'אולם', 'other', 3), w('during', 'במהלך', 'other', 3), w('between', 'בין', 'other', 3),
];

function expand(specs: WordSpec[], lvl: BeginnerLevel): BeginnerWord[] {
  const out: BeginnerWord[] = [];
  for (const [group, list] of specs) {
    for (const pair of list.split(';')) {
      const [en, he] = pair.split('|');
      out.push(w(en.trim(), he.trim(), group, lvl));
    }
  }
  return out;
}

BEGINNER_WORDS.push(...expand(LEVEL1_SPECS, 1), ...expand(LEVEL2_SPECS, 2), ...expand(LEVEL3_SPECS, 3));
