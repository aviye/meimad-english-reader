import { SentenceCompletion } from '../types/story';

/**
 * Fill-in-the-blank exercises shown between stories. Level matches story levels:
 * STARTER (simplest) to ADVANCED (psychometric style). The blank is written as ___.
 */
export const SENTENCE_COMPLETIONS: SentenceCompletion[] = [
  {
    id: 'sc_s_01',
    level: 'STARTER',
    sentence: 'I ___ to school every day.',
    options: ['gone', 'going', 'go', 'goes'],
    correctIndex: 2,
    sentenceHe: 'אני הולך לבית הספר כל יום.',
    explanationHe: 'אחרי I משתמשים ב-go ("I go"). goes מתאים רק ל-he/she/it.'
  },
  {
    id: 'sc_s_02',
    level: 'STARTER',
    sentence: 'She ___ a red hat.',
    options: ['wears', 'wear', 'to wear', 'wearing'],
    correctIndex: 0,
    sentenceHe: 'היא חובשת כובע אדום.',
    explanationHe: 'כשמדברים על she מוסיפים s לפועל: she wears.'
  },
  {
    id: 'sc_s_03',
    level: 'STARTER',
    sentence: 'The cat is ___ the table.',
    options: ['with', 'from', 'under', 'of'],
    correctIndex: 2,
    sentenceHe: 'החתול מתחת לשולחן.',
    explanationHe: 'under פירושו "מתחת". רק הוא מתאים למיקום של החתול ליד השולחן.'
  },
  {
    id: 'sc_s_04',
    level: 'STARTER',
    sentence: 'I drink ___ every morning.',
    options: ['chair', 'milk', 'shoe', 'door'],
    correctIndex: 1,
    sentenceHe: 'אני שותה חלב כל בוקר.',
    explanationHe: 'שותים milk (חלב). כיסא, נעל ודלת אי אפשר לשתות.'
  },
  {
    id: 'sc_s_05',
    level: 'STARTER',
    sentence: 'We ___ happy today.',
    options: ['be', 'is', 'are', 'am'],
    correctIndex: 2,
    sentenceHe: 'אנחנו שמחים היום.',
    explanationHe: 'עם we משתמשים ב-are: "we are".'
  },
  {
    id: 'sc_s_06',
    level: 'STARTER',
    sentence: 'The sun is ___.',
    options: ['hot', 'table', 'run', 'eat'],
    correctIndex: 0,
    sentenceHe: 'השמש חמה.',
    explanationHe: 'אחרי is בא תיאור. hot (חם) מתאר את השמש. run ו-eat הם פעולות.'
  },
  {
    id: 'sc_s_07',
    level: 'STARTER',
    sentence: 'He ___ a book every night.',
    options: ['readed', 'read', 'reading', 'reads'],
    correctIndex: 3,
    sentenceHe: 'הוא קורא ספר כל לילה.',
    explanationHe: 'עם he מוסיפים s לפועל: he reads. אין צורה readed.'
  },
  {
    id: 'sc_s_08',
    level: 'STARTER',
    sentence: 'I have two ___.',
    options: ['a sister', 'sisters', 'sistering', 'sister'],
    correctIndex: 1,
    sentenceHe: 'יש לי שתי אחיות.',
    explanationHe: 'אחרי המספר two מוסיפים s לשם העצם: two sisters.'
  },
  {
    id: 'sc_s_09',
    level: 'STARTER',
    sentence: 'The bird can ___.',
    options: ['flew', 'flying', 'fly', 'flies'],
    correctIndex: 2,
    sentenceHe: 'הציפור יכולה לעוף.',
    explanationHe: 'אחרי can משתמשים בפועל הבסיסי בלי שינוי: can fly.'
  },
  {
    id: 'sc_s_10',
    level: 'STARTER',
    sentence: 'My mom ___ dinner every day.',
    options: ['cooking', 'to cook', 'cook', 'cooks'],
    correctIndex: 3,
    sentenceHe: 'אמא שלי מכינה ארוחת ערב כל יום.',
    explanationHe: 'עם my mom (היא) מוסיפים s: she cooks.'
  },
  {
    id: 'sc_s_11',
    level: 'STARTER',
    sentence: 'It is ___ today, so I take an umbrella.',
    options: ['rainy', 'small', 'hot', 'sunny'],
    correctIndex: 0,
    sentenceHe: 'היום גשום, אז אני לוקח מטרייה.',
    explanationHe: 'לוקחים מטרייה (umbrella) כשיורד גשם, rainy.'
  },
  {
    id: 'sc_s_12',
    level: 'STARTER',
    sentence: 'Dad is in the ___.',
    options: ['kitchen', 'run', 'banana', 'happy'],
    correctIndex: 0,
    sentenceHe: 'אבא נמצא במטבח.',
    explanationHe: 'אחרי in the בא מקום. kitchen (מטבח) הוא מקום.'
  },
  {
    id: 'sc_s_13',
    level: 'STARTER',
    sentence: 'I want to ___ my teeth.',
    options: ['brushes', 'brushed', 'brush', 'brushing'],
    correctIndex: 2,
    sentenceHe: 'אני רוצה לצחצח את השיניים.',
    explanationHe: 'אחרי to משתמשים בפועל הבסיסי: to brush.'
  },
  {
    id: 'sc_s_14',
    level: 'STARTER',
    sentence: 'The dog ___ big.',
    options: ['be', 'am', 'is', 'are'],
    correctIndex: 2,
    sentenceHe: 'הכלב גדול.',
    explanationHe: 'עם the dog (הוא) משתמשים ב-is.'
  },
  {
    id: 'sc_s_15',
    level: 'STARTER',
    sentence: 'Tom ___ not like fish.',
    options: ['are', 'do', 'is', 'does'],
    correctIndex: 3,
    sentenceHe: 'טום לא אוהב דג.',
    explanationHe: 'עם Tom (הוא) אומרים does not like.'
  },
  {
    id: 'sc_s_16',
    level: 'STARTER',
    sentence: 'There ___ three apples on the table.',
    options: ['am', 'are', 'is', 'be'],
    correctIndex: 1,
    sentenceHe: 'יש שלושה תפוחים על השולחן.',
    explanationHe: 'three apples זה רבים, לכן are.'
  },
  {
    id: 'sc_s_17',
    level: 'STARTER',
    sentence: 'I ___ a bike.',
    options: ['have', 'having', 'haves', 'has'],
    correctIndex: 0,
    sentenceHe: 'יש לי אופניים.',
    explanationHe: 'עם I משתמשים ב-have.'
  },
  {
    id: 'sc_s_18',
    level: 'STARTER',
    sentence: 'She is my ___.',
    options: ['run', 'friend', 'eat', 'big'],
    correctIndex: 1,
    sentenceHe: 'היא החברה שלי.',
    explanationHe: 'אחרי my בא שם עצם. friend (חברה) הוא שם עצם.'
  },
  {
    id: 'sc_s_19',
    level: 'STARTER',
    sentence: 'We play ___ the park.',
    options: ['is', 'an', 'in', 'am'],
    correctIndex: 2,
    sentenceHe: 'אנחנו משחקים בפארק.',
    explanationHe: 'in the park פירושו "בפארק".'
  },
  {
    id: 'sc_s_20',
    level: 'STARTER',
    sentence: 'What ___ your name?',
    options: ['is', 'am', 'are', 'do'],
    correctIndex: 0,
    sentenceHe: 'מה השם שלך?',
    explanationHe: 'השאלה הנכונה: What is your name?'
  },
  {
    id: 'sc_s_21',
    level: 'STARTER',
    sentence: 'My name ___ Dan.',
    options: ['be', 'are', 'is', 'am'],
    correctIndex: 2,
    sentenceHe: 'השם שלי הוא דן.',
    explanationHe: 'עם my name (הוא) אומרים is: "My name is".'
  },
  {
    id: 'sc_s_22',
    level: 'STARTER',
    sentence: '___ you like pizza?',
    options: ['Are', 'Does', 'Is', 'Do'],
    correctIndex: 3,
    sentenceHe: 'אתה אוהב פיצה?',
    explanationHe: 'שאלה עם you פותחים ב-Do: "Do you like...?".'
  },
  {
    id: 'sc_s_23',
    level: 'STARTER',
    sentence: 'The boy ___ a ball.',
    options: ['having', 'have', 'has', 'haves'],
    correctIndex: 2,
    sentenceHe: 'לילד יש כדור.',
    explanationHe: 'עם the boy (הוא) אומרים has.'
  },
  {
    id: 'sc_s_24',
    level: 'STARTER',
    sentence: 'I see ___ elephant.',
    options: ['a', 'many', 'two', 'an'],
    correctIndex: 3,
    sentenceHe: 'אני רואה פיל.',
    explanationHe: 'elephant מתחילה בתנועה, לכן an.'
  },
  {
    id: 'sc_s_25',
    level: 'STARTER',
    sentence: 'We eat lunch ___ twelve.',
    options: ['at', 'to', 'on', 'in'],
    correctIndex: 0,
    sentenceHe: 'אנחנו אוכלים ארוחת צהריים בשתיים עשרה.',
    explanationHe: 'לפני שעה אומרים at: at twelve.'
  },
  {
    id: 'sc_s_26',
    level: 'STARTER',
    sentence: 'She ___ my sister.',
    options: ['are', 'is', 'be', 'am'],
    correctIndex: 1,
    sentenceHe: 'היא אחותי.',
    explanationHe: 'עם she משתמשים ב-is.'
  },
  {
    id: 'sc_s_27',
    level: 'STARTER',
    sentence: 'They ___ in the garden.',
    options: ['is', 'are', 'be', 'am'],
    correctIndex: 1,
    sentenceHe: 'הם בגינה.',
    explanationHe: 'עם they משתמשים ב-are.'
  },
  {
    id: 'sc_s_28',
    level: 'STARTER',
    sentence: 'Look at the ___ bird!',
    options: ['blue', 'in', 'run', 'eat'],
    correctIndex: 0,
    sentenceHe: 'תסתכל על הציפור הכחולה!',
    explanationHe: 'לפני שם עצם בא תיאור. blue (כחול) הוא תיאור.'
  },
  {
    id: 'sc_s_29',
    level: 'STARTER',
    sentence: 'I can ___ a song.',
    options: ['sing', 'sings', 'sang', 'singing'],
    correctIndex: 0,
    sentenceHe: 'אני יכול לשיר שיר.',
    explanationHe: 'אחרי can בא פועל בסיס: can sing.'
  },
  {
    id: 'sc_s_30',
    level: 'STARTER',
    sentence: 'My shoes are ___ the door.',
    options: ['big', 'eating', 'next to', 'happy'],
    correctIndex: 2,
    sentenceHe: 'הנעליים שלי ליד הדלת.',
    explanationHe: 'next to פירושו "ליד" ומתאים למיקום.'
  },
  {
    id: 'sc_s_31',
    level: 'STARTER',
    sentence: 'He ___ football on Friday.',
    options: ['play', 'plays', 'to play', 'playing'],
    correctIndex: 1,
    sentenceHe: 'הוא משחק כדורגל ביום שישי.',
    explanationHe: 'עם he מוסיפים s: plays.'
  },
  {
    id: 'sc_s_32',
    level: 'STARTER',
    sentence: 'There is a cat ___ the box.',
    options: ['big', 'in', 'are', 'is'],
    correctIndex: 1,
    sentenceHe: 'יש חתול בתוך הקופסה.',
    explanationHe: 'in the box פירושו "בתוך הקופסה".'
  },
  {
    id: 'sc_s_33',
    level: 'STARTER',
    sentence: 'I ___ eat fish.',
    options: ['are', 'is', 'do not', 'does not'],
    correctIndex: 2,
    sentenceHe: 'אני לא אוכל דג.',
    explanationHe: 'עם I שלילה נעשית ב-do not.'
  },
  {
    id: 'sc_s_34',
    level: 'STARTER',
    sentence: 'How ___ apples do you want?',
    options: ['old', 'many', 'big', 'much'],
    correctIndex: 1,
    sentenceHe: 'כמה תפוחים אתה רוצה?',
    explanationHe: 'תפוחים אפשר לספור, לכן how many.'
  },
  {
    id: 'sc_s_35',
    level: 'STARTER',
    sentence: 'Tomorrow is Monday. Today is ___.',
    options: ['Wednesday', 'Sunday', 'Friday', 'Tuesday'],
    correctIndex: 1,
    sentenceHe: 'מחר יום שני. היום יום ראשון.',
    explanationHe: 'היום שלפני יום שני הוא Sunday.'
  },
  {
    id: 'sc_s_36',
    level: 'STARTER',
    sentence: 'My father ___ a car.',
    options: ['driving', 'to drive', 'drive', 'drives'],
    correctIndex: 3,
    sentenceHe: 'אבא שלי נוהג במכונית.',
    explanationHe: 'עם my father (הוא) מוסיפים s: drives.'
  },
  {
    id: 'sc_s_37',
    level: 'STARTER',
    sentence: 'The water is very ___.',
    options: ['run', 'jump', 'sing', 'cold'],
    correctIndex: 3,
    sentenceHe: 'המים קרים מאוד.',
    explanationHe: 'אחרי very בא תיאור. cold (קר) הוא תיאור.'
  },
  {
    id: 'sc_s_38',
    level: 'STARTER',
    sentence: '___ is your birthday?',
    options: ['Who', 'Which', 'Where', 'When'],
    correctIndex: 3,
    sentenceHe: 'מתי יום ההולדת שלך?',
    explanationHe: 'שואלים על זמן עם When.'
  },
  {
    id: 'sc_s_39',
    level: 'STARTER',
    sentence: 'I am ___ years old.',
    options: ['eight', 'hot', 'fast', 'red'],
    correctIndex: 0,
    sentenceHe: 'אני בן שמונה.',
    explanationHe: 'גיל נאמר במספר. eight (שמונה) הוא מספר.'
  },
  {
    id: 'sc_s_40',
    level: 'STARTER',
    sentence: 'She ___ TV now.',
    options: ['watching', 'watch', 'watches', 'is watching'],
    correctIndex: 3,
    sentenceHe: 'היא צופה בטלוויזיה עכשיו.',
    explanationHe: 'now מראה שזה קורה כרגע: is watching.'
  },
  {
    id: 'sc_b_01',
    level: 'BASIC',
    sentence: 'The library is ___ on Sundays, so we cannot go inside.',
    options: ['early', 'noisy', 'round', 'closed'],
    correctIndex: 3,
    sentenceHe: 'הספרייה סגורה בימי ראשון, אז אי אפשר להיכנס.',
    explanationHe: 'המשפט אומר שאי אפשר להיכנס פנימה (so we cannot go inside), לכן הספרייה closed (סגורה).'
  },
  {
    id: 'sc_b_02',
    level: 'BASIC',
    sentence: 'Dana ___ her homework before dinner.',
    options: ['finish', 'to finish', 'finishing', 'finishes'],
    correctIndex: 3,
    sentenceHe: 'דנה מסיימת את שיעורי הבית לפני ארוחת הערב.',
    explanationHe: 'Dana היא "היא", לכן הפועל מקבל s: finishes.'
  },
  {
    id: 'sc_b_03',
    level: 'BASIC',
    sentence: 'I was very ___ because I did not eat all day.',
    options: ['busy', 'funny', 'angry', 'hungry'],
    correctIndex: 3,
    sentenceHe: 'הייתי מאוד רעב כי לא אכלתי כל היום.',
    explanationHe: 'מי שלא אכל כל היום הוא hungry (רעב).'
  },
  {
    id: 'sc_b_04',
    level: 'BASIC',
    sentence: 'My brother is taller ___ me.',
    options: ['then', 'than', 'as', 'that'],
    correctIndex: 1,
    sentenceHe: 'אח שלי גבוה ממני.',
    explanationHe: 'בהשוואה משתמשים ב-than: taller than. אל תתבלבל עם then (אז).'
  },
  {
    id: 'sc_b_05',
    level: 'BASIC',
    sentence: 'We ___ to the beach last summer.',
    options: ['going', 'went', 'goes', 'go'],
    correctIndex: 1,
    sentenceHe: 'נסענו לחוף בקיץ שעבר.',
    explanationHe: 'last summer הוא זמן עבר, לכן went (עבר של go).'
  },
  {
    id: 'sc_b_06',
    level: 'BASIC',
    sentence: 'She cannot find her keys. They are not ___.',
    options: ['everyone', 'nothing', 'always', 'anywhere'],
    correctIndex: 3,
    sentenceHe: 'היא לא מוצאת את המפתחות. הם לא בשום מקום.',
    explanationHe: 'not anywhere פירושו "בשום מקום".'
  },
  {
    id: 'sc_b_07',
    level: 'BASIC',
    sentence: 'It is cold today, so wear a warm ___.',
    options: ['sandwich', 'pencil', 'window', 'coat'],
    correctIndex: 3,
    sentenceHe: 'קר היום, אז תלבש מעיל חם.',
    explanationHe: 'לובשים coat (מעיל). את שאר המילים לא לובשים.'
  },
  {
    id: 'sc_b_08',
    level: 'BASIC',
    sentence: 'I like soccer, but my sister ___ it.',
    options: ['does not like', 'do not like', 'is not like', 'not like'],
    correctIndex: 0,
    sentenceHe: 'אני אוהב כדורגל, אבל אחותי לא אוהבת אותו.',
    explanationHe: 'עם my sister (היא) אומרים does not like.'
  },
  {
    id: 'sc_b_09',
    level: 'BASIC',
    sentence: 'He is always late ___ he wakes up slowly.',
    options: ['so', 'because', 'or', 'but'],
    correctIndex: 1,
    sentenceHe: 'הוא תמיד מאחר כי הוא מתעורר לאט.',
    explanationHe: 'because מסביר סיבה: הוא מאחר כי הוא מתעורר לאט.'
  },
  {
    id: 'sc_b_10',
    level: 'BASIC',
    sentence: 'The test was easy, ___ everyone finished early.',
    options: ['so', 'but', 'because', 'or'],
    correctIndex: 0,
    sentenceHe: 'המבחן היה קל, אז כולם סיימו מוקדם.',
    explanationHe: 'so מציג תוצאה: המבחן קל, ולכן כולם סיימו מוקדם.'
  },
  {
    id: 'sc_b_11',
    level: 'BASIC',
    sentence: 'Please ___ the door; it is cold.',
    options: ['closes', 'close', 'to close', 'closing'],
    correctIndex: 1,
    sentenceHe: 'בבקשה סגור את הדלת, קר.',
    explanationHe: 'אחרי please בא פועל בסיס: close.'
  },
  {
    id: 'sc_b_12',
    level: 'BASIC',
    sentence: 'My grandmother lives ___ a small village.',
    options: ['in', 'to', 'on', 'by'],
    correctIndex: 0,
    sentenceHe: 'סבתא שלי גרה בכפר קטן.',
    explanationHe: 'אומרים live in a village.'
  },
  {
    id: 'sc_b_13',
    level: 'BASIC',
    sentence: 'He ___ a letter when the phone rang.',
    options: ['write', 'wrote', 'was writing', 'writes'],
    correctIndex: 2,
    sentenceHe: 'הוא כתב מכתב כשהטלפון צלצל.',
    explanationHe: 'פעולה שהייתה באמצע כשמשהו קטע אותה: was writing.'
  },
  {
    id: 'sc_b_14',
    level: 'BASIC',
    sentence: 'I have ___ apple and a banana.',
    options: ['a', 'an', 'many', 'some'],
    correctIndex: 1,
    sentenceHe: 'יש לי תפוח ובננה.',
    explanationHe: 'לפני מילה שמתחילה בתנועה (apple) משתמשים ב-an.'
  },
  {
    id: 'sc_b_15',
    level: 'BASIC',
    sentence: 'There is not ___ milk in the fridge.',
    options: ['a', 'few', 'any', 'many'],
    correctIndex: 2,
    sentenceHe: 'אין חלב במקרר.',
    explanationHe: 'במשפט שלילי עם שם עצם שאי אפשר לספור (milk) משתמשים ב-any.'
  },
  {
    id: 'sc_b_16',
    level: 'BASIC',
    sentence: 'We were ___ about the game, so we practiced every day.',
    options: ['excite', 'excitedly', 'excited', 'excitement'],
    correctIndex: 2,
    sentenceHe: 'התרגשנו מהמשחק, אז התאמנו כל יום.',
    explanationHe: 'אחרי were בא תיאור של הרגשה: excited (מתרגשים).'
  },
  {
    id: 'sc_b_17',
    level: 'BASIC',
    sentence: 'Tal runs ___ than I do.',
    options: ['faster', 'more fast', 'fast', 'fastest'],
    correctIndex: 0,
    sentenceHe: 'טל רץ מהר ממני.',
    explanationHe: 'בהשוואה עם than מוסיפים er: faster.'
  },
  {
    id: 'sc_b_18',
    level: 'BASIC',
    sentence: 'If it ___ tomorrow, we will stay home.',
    options: ['rains', 'will rain', 'rain', 'rained'],
    correctIndex: 0,
    sentenceHe: 'אם ירד גשם מחר, נישאר בבית.',
    explanationHe: 'אחרי if מדברים בהווה גם על העתיד: if it rains.'
  },
  {
    id: 'sc_b_19',
    level: 'BASIC',
    sentence: 'The bus ___ at eight o clock every morning.',
    options: ['leaved', 'leaving', 'leaves', 'leave'],
    correctIndex: 2,
    sentenceHe: 'האוטובוס יוצא בשמונה כל בוקר.',
    explanationHe: 'The bus הוא "הוא", לכן leaves.'
  },
  {
    id: 'sc_b_20',
    level: 'BASIC',
    sentence: 'She asked me ___ I wanted tea or coffee.',
    options: ['that', 'who', 'if', 'what'],
    correctIndex: 2,
    sentenceHe: 'היא שאלה אותי אם אני רוצה תה או קפה.',
    explanationHe: 'if מתאים לשאלה של כן/לא או בחירה: "if I wanted tea or coffee".'
  },
  {
    id: 'sc_b_21',
    level: 'BASIC',
    sentence: 'I forgot my umbrella, so I got ___ in the rain.',
    options: ['wet', 'dry', 'tall', 'late'],
    correctIndex: 0,
    sentenceHe: 'שכחתי את המטרייה, אז נרטבתי בגשם.',
    explanationHe: 'בלי מטרייה בגשם נהיים wet (רטובים).'
  },
  {
    id: 'sc_b_22',
    level: 'BASIC',
    sentence: 'My mother is a ___; she helps sick people in the hospital.',
    options: ['nurse', 'driver', 'farmer', 'singer'],
    correctIndex: 0,
    sentenceHe: 'אמא שלי אחות; היא עוזרת לחולים בבית החולים.',
    explanationHe: 'מי שעוזר לחולים בבית חולים היא nurse (אחות).'
  },
  {
    id: 'sc_b_23',
    level: 'BASIC',
    sentence: 'We need to leave now, ___ we will miss the train.',
    options: ['or', 'because', 'and', 'so'],
    correctIndex: 0,
    sentenceHe: 'צריך לצאת עכשיו, אחרת נפספס את הרכבת.',
    explanationHe: 'or כאן פירושו "אחרת": צאו עכשיו, אחרת תפספסו.'
  },
  {
    id: 'sc_b_24',
    level: 'BASIC',
    sentence: 'There are ___ people in the room, so it is very crowded.',
    options: ['many', 'any', 'few', 'little'],
    correctIndex: 0,
    sentenceHe: 'יש הרבה אנשים בחדר, אז צפוף מאוד.',
    explanationHe: 'crowded (צפוף) מתאים ל-many (הרבה).'
  },
  {
    id: 'sc_b_25',
    level: 'BASIC',
    sentence: 'Yesterday I ___ a new friend at school.',
    options: ['met', 'meeting', 'meet', 'meets'],
    correctIndex: 0,
    sentenceHe: 'אתמול הכרתי חבר חדש בבית הספר.',
    explanationHe: 'yesterday הוא עבר. העבר של meet הוא met.'
  },
  {
    id: 'sc_b_26',
    level: 'BASIC',
    sentence: 'The soup is too ___, so I cannot eat it yet.',
    options: ['sweet', 'hot', 'cold', 'big'],
    correctIndex: 1,
    sentenceHe: 'המרק חם מדי, אז אני עוד לא יכול לאכול אותו.',
    explanationHe: 'לא אפשר לאכול עדיין כי הוא hot (חם מדי).'
  },
  {
    id: 'sc_b_27',
    level: 'BASIC',
    sentence: 'He is ___ good at math that he always gets 100.',
    options: ['much', 'so', 'very', 'too'],
    correctIndex: 1,
    sentenceHe: 'הוא כל כך טוב בחשבון שהוא תמיד מקבל 100.',
    explanationHe: 'התבנית: so + תואר + that.'
  },
  {
    id: 'sc_b_28',
    level: 'BASIC',
    sentence: 'My phone is not ___ the table. Maybe it is in my bag.',
    options: ['on', 'of', 'at', 'for'],
    correctIndex: 0,
    sentenceHe: 'הטלפון שלי לא על השולחן. אולי הוא בתיק.',
    explanationHe: 'on the table פירושו "על השולחן".'
  },
  {
    id: 'sc_b_29',
    level: 'BASIC',
    sentence: 'The children are ___ because they are watching a funny movie.',
    options: ['sitting', 'crying', 'sleeping', 'laughing'],
    correctIndex: 3,
    sentenceHe: 'הילדים צוחקים כי הם צופים בסרט מצחיק.',
    explanationHe: 'סרט מצחיק (funny) גורם לצחוק: laughing.'
  },
  {
    id: 'sc_b_30',
    level: 'BASIC',
    sentence: 'Would you like ___ more tea?',
    options: ['some', 'a', 'an', 'many'],
    correctIndex: 0,
    sentenceHe: 'רוצה עוד קצת תה?',
    explanationHe: 'tea אי אפשר לספור, לכן some.'
  },
  {
    id: 'sc_b_31',
    level: 'BASIC',
    sentence: 'My best friend lives ___ my street.',
    options: ['at', 'to', 'from', 'on'],
    correctIndex: 3,
    sentenceHe: 'החבר הכי טוב שלי גר ברחוב שלי.',
    explanationHe: 'אומרים live on a street.'
  },
  {
    id: 'sc_b_32',
    level: 'BASIC',
    sentence: 'I have ___ finished my homework, so I can play now.',
    options: ['still', 'tomorrow', 'already', 'never'],
    correctIndex: 2,
    sentenceHe: 'כבר סיימתי את שיעורי הבית, אז אני יכול לשחק עכשיו.',
    explanationHe: 'already פירושו "כבר".'
  },
  {
    id: 'sc_b_33',
    level: 'BASIC',
    sentence: 'The baby is sleeping, so please be ___.',
    options: ['quiet', 'loud', 'fast', 'angry'],
    correctIndex: 0,
    sentenceHe: 'התינוק ישן, אז בבקשה תהיו שקטים.',
    explanationHe: 'תינוק ישן ולכן צריך להיות quiet (שקט).'
  },
  {
    id: 'sc_b_34',
    level: 'BASIC',
    sentence: 'She runs very ___, so she always wins the race.',
    options: ['slow', 'slowly', 'slower', 'fast'],
    correctIndex: 3,
    sentenceHe: 'היא רצה מהר מאוד, ולכן תמיד מנצחת במרוץ.',
    explanationHe: 'מי שמנצחת במרוץ רצה fast (מהר).'
  },
  {
    id: 'sc_b_35',
    level: 'BASIC',
    sentence: 'We use ___ to cut paper.',
    options: ['scissors', 'a towel', 'a pillow', 'a spoon'],
    correctIndex: 0,
    sentenceHe: 'אנחנו משתמשים במספריים כדי לגזור נייר.',
    explanationHe: 'לגזור נייר עושים עם scissors (מספריים).'
  },
  {
    id: 'sc_b_36',
    level: 'BASIC',
    sentence: 'Last night I ___ a strange noise.',
    options: ['hears', 'heard', 'hear', 'hearing'],
    correctIndex: 1,
    sentenceHe: 'אמש שמעתי רעש מוזר.',
    explanationHe: 'last night הוא עבר. העבר של hear הוא heard.'
  },
  {
    id: 'sc_b_37',
    level: 'BASIC',
    sentence: 'He wants to be a pilot ___ he loves airplanes.',
    options: ['because', 'but', 'if', 'or'],
    correctIndex: 0,
    sentenceHe: 'הוא רוצה להיות טייס כי הוא אוהב מטוסים.',
    explanationHe: 'because מסביר את הסיבה.'
  },
  {
    id: 'sc_b_38',
    level: 'BASIC',
    sentence: 'There are twelve ___ in a year.',
    options: ['weeks', 'hours', 'days', 'months'],
    correctIndex: 3,
    sentenceHe: 'יש שנים עשר חודשים בשנה.',
    explanationHe: 'בשנה יש twelve months.'
  },
  {
    id: 'sc_b_39',
    level: 'BASIC',
    sentence: 'My sister is ___ than me, so she can reach the top shelf.',
    options: ['taller', 'smaller', 'younger', 'shorter'],
    correctIndex: 0,
    sentenceHe: 'אחותי גבוהה ממני, אז היא מגיעה למדף העליון.',
    explanationHe: 'מי שמגיעה למדף העליון היא taller (גבוהה יותר).'
  },
  {
    id: 'sc_b_40',
    level: 'BASIC',
    sentence: 'You should wash your hands ___ you eat.',
    options: ['under', 'but', 'before', 'after'],
    correctIndex: 2,
    sentenceHe: 'צריך לשטוף ידיים לפני שאוכלים.',
    explanationHe: 'before פירושו "לפני".'
  },
  {
    id: 'sc_b_41',
    level: 'BASIC',
    sentence: 'The shop ___ at nine and closes at six.',
    options: ['opens', 'opening', 'open', 'opened'],
    correctIndex: 0,
    sentenceHe: 'החנות נפתחת בתשע ונסגרת בשש.',
    explanationHe: 'The shop (היא) מקבלת s: opens, כמו closes.'
  },
  {
    id: 'sc_b_42',
    level: 'BASIC',
    sentence: 'I cannot play today because I ___ a cold.',
    options: ['have', 'am', 'do', 'take'],
    correctIndex: 0,
    sentenceHe: 'אני לא יכול לשחק היום כי יש לי הצטננות.',
    explanationHe: 'אומרים have a cold.'
  },
  {
    id: 'sc_b_43',
    level: 'BASIC',
    sentence: 'Do not touch the stove! It is very ___.',
    options: ['hot', 'polite', 'cheap', 'empty'],
    correctIndex: 0,
    sentenceHe: 'אל תיגע בכיריים! זה חם מאוד.',
    explanationHe: 'אזהרה "אל תיגע" מתאימה לדבר hot (חם).'
  },
  {
    id: 'sc_b_44',
    level: 'BASIC',
    sentence: 'We saw a ___ of birds flying south.',
    options: ['glass', 'piece', 'group', 'cup'],
    correctIndex: 2,
    sentenceHe: 'ראינו להקת ציפורים עפה דרומה.',
    explanationHe: 'a group of birds פירושו "קבוצת ציפורים".'
  },
  {
    id: 'sc_b_45',
    level: 'BASIC',
    sentence: 'Ben is ___ to the teacher about the trip right now.',
    options: ['talks', 'talk', 'talking', 'talked'],
    correctIndex: 2,
    sentenceHe: 'בן מדבר עם המורה על הטיול ברגע זה.',
    explanationHe: 'right now דורש is + ing: is talking.'
  },
  {
    id: 'sc_b_46',
    level: 'BASIC',
    sentence: 'My grandfather ___ a lot of stories about his childhood.',
    options: ['knows', 'to know', 'know', 'knowing'],
    correctIndex: 0,
    sentenceHe: 'סבא שלי מכיר הרבה סיפורים על הילדות שלו.',
    explanationHe: 'my grandfather (הוא) מקבל s: knows.'
  },
  {
    id: 'sc_b_47',
    level: 'BASIC',
    sentence: 'Please speak ___ so everyone can hear you.',
    options: ['slow', 'quiet', 'loudly', 'soft'],
    correctIndex: 2,
    sentenceHe: 'בבקשה דבר בקול רם כדי שכולם ישמעו אותך.',
    explanationHe: 'כדי שישמעו, מדברים loudly. אחרי פועל נדרש תואר פועל.'
  },
  {
    id: 'sc_b_48',
    level: 'BASIC',
    sentence: 'The cake was ___ delicious that we ate it all.',
    options: ['very', 'so', 'such', 'too'],
    correctIndex: 1,
    sentenceHe: 'העוגה הייתה כל כך טעימה שאכלנו אותה כולה.',
    explanationHe: 'so + תואר + that: so delicious that.'
  },
  {
    id: 'sc_b_49',
    level: 'BASIC',
    sentence: 'I was tired, ___ I went to bed early.',
    options: ['but', 'if', 'so', 'because'],
    correctIndex: 2,
    sentenceHe: 'הייתי עייף, אז הלכתי לישון מוקדם.',
    explanationHe: 'so מציג תוצאה של היותי עייף.'
  },
  {
    id: 'sc_b_50',
    level: 'BASIC',
    sentence: 'Mina has ___ homework today, so she can watch TV.',
    options: ['some', 'any', 'many', 'no'],
    correctIndex: 3,
    sentenceHe: 'למינה אין שיעורי בית היום, אז היא יכולה לצפות בטלוויזיה.',
    explanationHe: 'has no homework פירושו "אין לה שיעורי בית".'
  },
  {
    id: 'sc_b_51',
    level: 'BASIC',
    sentence: 'What time ___ the movie start?',
    options: ['is', 'does', 'are', 'do'],
    correctIndex: 1,
    sentenceHe: 'באיזו שעה הסרט מתחיל?',
    explanationHe: 'עם the movie (הוא) משתמשים ב-does בשאלה.'
  },
  {
    id: 'sc_b_52',
    level: 'BASIC',
    sentence: 'Dad is cooking in the kitchen. I can ___ the food.',
    options: ['kick', 'smell', 'hear', 'wear'],
    correctIndex: 1,
    sentenceHe: 'אבא מבשל במטבח. אני מריח את האוכל.',
    explanationHe: 'אוכל מריחים: smell.'
  },
  {
    id: 'sc_b_53',
    level: 'BASIC',
    sentence: 'They ___ football when it started to rain.',
    options: ['were playing', 'plays', 'play', 'played'],
    correctIndex: 0,
    sentenceHe: 'הם שיחקו כדורגל כשהתחיל לרדת גשם.',
    explanationHe: 'פעולה שהייתה באמצע כשמשהו קטע אותה: were playing.'
  },
  {
    id: 'sc_b_54',
    level: 'BASIC',
    sentence: 'I like winter ___ summer, because I love snow.',
    options: ['as', 'then', 'more than', 'so'],
    correctIndex: 2,
    sentenceHe: 'אני אוהב חורף יותר מקיץ, כי אני אוהב שלג.',
    explanationHe: 'like ... more than פירושו "אוהב יותר מ".'
  },
  {
    id: 'sc_b_55',
    level: 'BASIC',
    sentence: 'The ___ of this book is very interesting.',
    options: ['shoe', 'story', 'pencil', 'kitchen'],
    correctIndex: 1,
    sentenceHe: 'הסיפור של הספר הזה מעניין מאוד.',
    explanationHe: 'לספר יש story (סיפור) שיכול להיות מעניין.'
  },
  {
    id: 'sc_b_56',
    level: 'BASIC',
    sentence: 'He has ___ a car, so he walks to work.',
    options: ['don\'t', 'not', 'never', 'no'],
    correctIndex: 3,
    sentenceHe: 'אין לו מכונית, אז הוא הולך לעבודה ברגל.',
    explanationHe: 'has no car פירושו "אין לו מכונית".'
  },
  {
    id: 'sc_b_57',
    level: 'BASIC',
    sentence: 'We are going to the zoo ___ Saturday.',
    options: ['to', 'at', 'in', 'on'],
    correctIndex: 3,
    sentenceHe: 'אנחנו נוסעים לגן החיות ביום שבת.',
    explanationHe: 'לפני יום בשבוע אומרים on: on Saturday.'
  },
  {
    id: 'sc_b_58',
    level: 'BASIC',
    sentence: 'Be careful! The floor is ___.',
    options: ['sweet', 'thick', 'proud', 'wet'],
    correctIndex: 3,
    sentenceHe: 'היזהר! הרצפה רטובה.',
    explanationHe: 'אזהרה על הרצפה: wet (רטובה).'
  },
  {
    id: 'sc_b_59',
    level: 'BASIC',
    sentence: 'My little brother cannot ___ his shoes yet.',
    options: ['read', 'eat', 'drive', 'tie'],
    correctIndex: 3,
    sentenceHe: 'אחי הקטן עדיין לא יודע לקשור נעליים.',
    explanationHe: 'נעליים קושרים: tie.'
  },
  {
    id: 'sc_b_60',
    level: 'BASIC',
    sentence: 'There ___ any milk left, so I bought some.',
    options: ['are not', 'was', 'be', 'is not'],
    correctIndex: 3,
    sentenceHe: 'לא נשאר חלב, אז קניתי.',
    explanationHe: 'milk הוא יחיד, ולכן is not any milk.'
  },
  {
    id: 'sc_b_61',
    level: 'BASIC',
    sentence: 'She speaks English very ___.',
    options: ['gooder', 'best', 'good', 'well'],
    correctIndex: 3,
    sentenceHe: 'היא מדברת אנגלית טוב מאוד.',
    explanationHe: 'אחרי פועל (speaks) משתמשים בתואר הפועל well, לא ב-good.'
  },
  {
    id: 'sc_b_62',
    level: 'BASIC',
    sentence: 'The lesson begins at ten, so do not be ___.',
    options: ['tall', 'fast', 'early', 'late'],
    correctIndex: 3,
    sentenceHe: 'השיעור מתחיל בעשר, אז אל תאחר.',
    explanationHe: 'be late פירושו "לאחר".'
  },
  {
    id: 'sc_b_63',
    level: 'BASIC',
    sentence: 'We can see the stars ___ night.',
    options: ['to', 'in', 'at', 'on'],
    correctIndex: 2,
    sentenceHe: 'אפשר לראות את הכוכבים בלילה.',
    explanationHe: 'אומרים at night.'
  },
  {
    id: 'sc_b_64',
    level: 'BASIC',
    sentence: 'This is the ___ day of my life!',
    options: ['happiest', 'more happy', 'happier', 'happy'],
    correctIndex: 0,
    sentenceHe: 'זה היום הכי מאושר בחיי!',
    explanationHe: 'עם the ... of מקבלים צורת "הכי": happiest.'
  },
  {
    id: 'sc_b_65',
    level: 'BASIC',
    sentence: 'The boys ___ to school by bus every day.',
    options: ['went', 'going', 'go', 'goes'],
    correctIndex: 2,
    sentenceHe: 'הבנים נוסעים לבית הספר באוטובוס כל יום.',
    explanationHe: 'the boys (הם) לא מקבלים s: go. every day הוא הווה.'
  },
  {
    id: 'sc_b_66',
    level: 'BASIC',
    sentence: 'I need to buy a ___ of shoes.',
    options: ['cup', 'piece', 'bottle', 'pair'],
    correctIndex: 3,
    sentenceHe: 'אני צריך לקנות זוג נעליים.',
    explanationHe: 'נעליים נספרות בזוגות: a pair of shoes.'
  },
  {
    id: 'sc_b_67',
    level: 'BASIC',
    sentence: 'The film is long, ___ it is very good.',
    options: ['but', 'so', 'because', 'or'],
    correctIndex: 0,
    sentenceHe: 'הסרט ארוך, אבל הוא טוב מאוד.',
    explanationHe: 'but מציג ניגוד: ארוך אבל טוב.'
  },
  {
    id: 'sc_b_68',
    level: 'BASIC',
    sentence: 'She cannot swim, ___ she stays near the shore.',
    options: ['so', 'although', 'or', 'but'],
    correctIndex: 0,
    sentenceHe: 'היא לא יודעת לשחות, אז היא נשארת ליד החוף.',
    explanationHe: 'so מציג תוצאה.'
  },
  {
    id: 'sc_b_69',
    level: 'BASIC',
    sentence: 'Our team ___ the game yesterday, and everyone was happy.',
    options: ['winning', 'win', 'wins', 'won'],
    correctIndex: 3,
    sentenceHe: 'הקבוצה שלנו ניצחה במשחק אתמול וכולם שמחו.',
    explanationHe: 'yesterday הוא עבר. העבר של win הוא won.'
  },
  {
    id: 'sc_b_70',
    level: 'BASIC',
    sentence: 'The teacher asked us to ___ quietly and read.',
    options: ['sitting', 'sat', 'sit', 'sits'],
    correctIndex: 2,
    sentenceHe: 'המורה ביקש מאיתנו לשבת בשקט ולקרוא.',
    explanationHe: 'אחרי asked us to בא פועל בסיס: sit.'
  },
  {
    id: 'sc_b_71',
    level: 'BASIC',
    sentence: 'Do you know ___ the nearest bank is?',
    options: ['when', 'why', 'where', 'who'],
    correctIndex: 2,
    sentenceHe: 'אתה יודע איפה הבנק הכי קרוב?',
    explanationHe: 'שואלים על מקום עם where.'
  },
  {
    id: 'sc_b_72',
    level: 'BASIC',
    sentence: 'Do not forget to ___ off the lights when you leave.',
    options: ['make', 'turn', 'take', 'open'],
    correctIndex: 1,
    sentenceHe: 'אל תשכח לכבות את האורות כשאתה יוצא.',
    explanationHe: 'turn off the lights פירושו "לכבות את האורות".'
  },
  {
    id: 'sc_b_73',
    level: 'BASIC',
    sentence: 'My little sister is afraid ___ dogs.',
    options: ['of', 'to', 'in', 'at'],
    correctIndex: 0,
    sentenceHe: 'אחותי הקטנה מפחדת מכלבים.',
    explanationHe: 'afraid of פירושו "מפחד מ".'
  },
  {
    id: 'sc_b_74',
    level: 'BASIC',
    sentence: 'He eats fruit every day ___ he wants to be healthy.',
    options: ['because', 'or', 'but', 'so'],
    correctIndex: 0,
    sentenceHe: 'הוא אוכל פירות כל יום כי הוא רוצה להיות בריא.',
    explanationHe: 'because מציג סיבה.'
  },
  {
    id: 'sc_b_75',
    level: 'BASIC',
    sentence: 'It was a ___ day, so we went to the beach.',
    options: ['snowy', 'rainy', 'sunny', 'cloudy'],
    correctIndex: 2,
    sentenceHe: 'היה יום שמשי, אז הלכנו לחוף.',
    explanationHe: 'הולכים לחוף ביום sunny (שמשי).'
  },
  {
    id: 'sc_i_01',
    level: 'INTERMEDIATE',
    sentence: 'The museum was so ___ that we stayed there for three hours.',
    options: ['interesting', 'empty', 'boring', 'tired'],
    correctIndex: 0,
    sentenceHe: 'המוזיאון היה כל כך מעניין שנשארנו שם שלוש שעות.',
    explanationHe: 'נשארים שלוש שעות במקום שהוא interesting. מקום משעמם (boring) לא גורם לנו להישאר.'
  },
  {
    id: 'sc_i_02',
    level: 'INTERMEDIATE',
    sentence: 'Although it was raining, we ___ to the park.',
    options: ['did not go', 'stayed', 'were staying', 'went'],
    correctIndex: 3,
    sentenceHe: 'למרות שירד גשם, הלכנו לפארק.',
    explanationHe: 'Although מציג ניגוד: ירד גשם, ובכל זאת הלכנו.'
  },
  {
    id: 'sc_i_03',
    level: 'INTERMEDIATE',
    sentence: 'He did not pass the exam ___ he studied hard.',
    options: ['although', 'because', 'if', 'so'],
    correctIndex: 0,
    sentenceHe: 'הוא לא עבר את המבחן למרות שלמד קשה.',
    explanationHe: 'התוצאה מפתיעה, לכן צריך although (למרות ש).'
  },
  {
    id: 'sc_i_04',
    level: 'INTERMEDIATE',
    sentence: 'Our teacher gave us a lot of ___ about how to write an email.',
    options: ['adviced', 'advise', 'advice', 'advices'],
    correctIndex: 2,
    sentenceHe: 'המורה נתן לנו הרבה עצות איך לכתוב אימייל.',
    explanationHe: 'advice הוא שם עצם שאי אפשר לספור, ואין לו רבים.'
  },
  {
    id: 'sc_i_05',
    level: 'INTERMEDIATE',
    sentence: 'The shop is ___ than the one near my house.',
    options: ['cheap', 'cheapest', 'cheaper', 'more cheap'],
    correctIndex: 2,
    sentenceHe: 'החנות זולה יותר מזו שליד הבית שלי.',
    explanationHe: 'בהשוואה עם than משתמשים ב-er: cheaper.'
  },
  {
    id: 'sc_i_06',
    level: 'INTERMEDIATE',
    sentence: 'She apologized because she had ___ her friend\'s birthday.',
    options: ['forgotten', 'forgets', 'forget', 'forgetting'],
    correctIndex: 0,
    sentenceHe: 'היא התנצלה כי שכחה את יום ההולדת של חברתה.',
    explanationHe: 'אחרי had בא ההטיה השלישית: had forgotten.'
  },
  {
    id: 'sc_i_07',
    level: 'INTERMEDIATE',
    sentence: 'I am looking forward ___ you next week.',
    options: ['to seeing', 'to see', 'seeing', 'see'],
    correctIndex: 0,
    sentenceHe: 'אני מצפה לראות אותך בשבוע הבא.',
    explanationHe: 'look forward to מחייב שם פעולה עם ing: to seeing.'
  },
  {
    id: 'sc_i_08',
    level: 'INTERMEDIATE',
    sentence: 'The doctor told him to ___ more water.',
    options: ['drinking', 'drank', 'drinks', 'drink'],
    correctIndex: 3,
    sentenceHe: 'הרופא אמר לו לשתות יותר מים.',
    explanationHe: 'אחרי told him to בא פועל בסיס: to drink.'
  },
  {
    id: 'sc_i_09',
    level: 'INTERMEDIATE',
    sentence: 'It is ___ to cross the road without looking.',
    options: ['careful', 'dangerous', 'quiet', 'polite'],
    correctIndex: 1,
    sentenceHe: 'מסוכן לחצות כביש בלי להסתכל.',
    explanationHe: 'חציית כביש בלי להסתכל היא dangerous (מסוכנת).'
  },
  {
    id: 'sc_i_10',
    level: 'INTERMEDIATE',
    sentence: 'We could not hear the speaker because the room was too ___.',
    options: ['noisy', 'clean', 'narrow', 'empty'],
    correctIndex: 0,
    sentenceHe: 'לא שמענו את הדובר כי החדר היה רועש מדי.',
    explanationHe: 'הסיבה לכך שלא שומעים היא noisy (רועש).'
  },
  {
    id: 'sc_i_11',
    level: 'INTERMEDIATE',
    sentence: 'If I ___ more time, I would learn to play the guitar.',
    options: ['have', 'will have', 'has', 'had'],
    correctIndex: 3,
    sentenceHe: 'אילו היה לי יותר זמן, הייתי לומד לנגן בגיטרה.',
    explanationHe: 'במשפט תנאי דמיוני (would) משתמשים בזמן עבר: if I had.'
  },
  {
    id: 'sc_i_12',
    level: 'INTERMEDIATE',
    sentence: 'The new phone is expensive, but it is ___ it.',
    options: ['value', 'cost', 'worth', 'worthy'],
    correctIndex: 2,
    sentenceHe: 'הטלפון החדש יקר, אבל הוא שווה את זה.',
    explanationHe: 'be worth פירושו "שווה את".'
  },
  {
    id: 'sc_i_13',
    level: 'INTERMEDIATE',
    sentence: 'Noam is very ___; he always tells the truth.',
    options: ['selfish', 'honest', 'nervous', 'lazy'],
    correctIndex: 1,
    sentenceHe: 'נועם מאוד ישר; הוא תמיד אומר את האמת.',
    explanationHe: 'מי שתמיד אומר אמת הוא honest (ישר).'
  },
  {
    id: 'sc_i_14',
    level: 'INTERMEDIATE',
    sentence: 'She is the girl ___ won the race.',
    options: ['whose', 'what', 'which', 'who'],
    correctIndex: 3,
    sentenceHe: 'היא הילדה שניצחה במרוץ.',
    explanationHe: 'לאדם משתמשים ב-who.'
  },
  {
    id: 'sc_i_15',
    level: 'INTERMEDIATE',
    sentence: 'The movie was ___ long that some people fell asleep.',
    options: ['such', 'so', 'very', 'too'],
    correctIndex: 1,
    sentenceHe: 'הסרט היה כל כך ארוך שחלק מהאנשים נרדמו.',
    explanationHe: 'התבנית: so + תואר + that. כאן: so long that.'
  },
  {
    id: 'sc_i_16',
    level: 'INTERMEDIATE',
    sentence: 'Please ___ me when you arrive at the station.',
    options: ['call', 'calls', 'to call', 'calling'],
    correctIndex: 0,
    sentenceHe: 'בבקשה התקשר אליי כשאתה מגיע לתחנה.',
    explanationHe: 'אחרי please בא פועל בסיס: call.'
  },
  {
    id: 'sc_i_17',
    level: 'INTERMEDIATE',
    sentence: 'The weather forecast says it will be ___ tomorrow, so bring a jacket.',
    options: ['tiny', 'chilly', 'brave', 'thirsty'],
    correctIndex: 1,
    sentenceHe: 'התחזית אומרת שמחר יהיה קריר, אז תביא מעיל.',
    explanationHe: 'מביאים מעיל כשקריר, chilly.'
  },
  {
    id: 'sc_i_18',
    level: 'INTERMEDIATE',
    sentence: 'He ___ in London for ten years before he moved to Paris.',
    options: ['had lived', 'will live', 'is living', 'lives'],
    correctIndex: 0,
    sentenceHe: 'הוא חי בלונדון עשר שנים לפני שעבר לפריז.',
    explanationHe: 'פעולה שקרתה לפני פעולה אחרת בעבר: had lived.'
  },
  {
    id: 'sc_i_19',
    level: 'INTERMEDIATE',
    sentence: 'They decided to ___ the meeting until next week.',
    options: ['remember', 'collect', 'borrow', 'postpone'],
    correctIndex: 3,
    sentenceHe: 'הם החליטו לדחות את הפגישה לשבוע הבא.',
    explanationHe: 'postpone פירושו "לדחות".'
  },
  {
    id: 'sc_i_20',
    level: 'INTERMEDIATE',
    sentence: 'I would rather ___ at home than go out in the storm.',
    options: ['to stay', 'stayed', 'stay', 'staying'],
    correctIndex: 2,
    sentenceHe: 'אעדיף להישאר בבית מאשר לצאת בסערה.',
    explanationHe: 'אחרי would rather בא פועל בסיס: stay.'
  },
  {
    id: 'sc_i_21',
    level: 'INTERMEDIATE',
    sentence: 'The teacher was ___ with the students\' progress, so she gave them a prize.',
    options: ['satisfied', 'confused', 'worried', 'bored'],
    correctIndex: 0,
    sentenceHe: 'המורה הייתה מרוצה מההתקדמות של התלמידים, אז נתנה להם פרס.',
    explanationHe: 'נותנים פרס כשמרוצים: satisfied.'
  },
  {
    id: 'sc_i_22',
    level: 'INTERMEDIATE',
    sentence: 'He was ___ for the job because he had the right experience.',
    options: ['crowded', 'empty', 'suitable', 'guilty'],
    correctIndex: 2,
    sentenceHe: 'הוא התאים למשרה כי היה לו הניסיון הנכון.',
    explanationHe: 'suitable for a job פירושו "מתאים למשרה".'
  },
  {
    id: 'sc_i_23',
    level: 'INTERMEDIATE',
    sentence: 'We need to ___ a decision before the end of the week.',
    options: ['carry', 'do', 'make', 'spend'],
    correctIndex: 2,
    sentenceHe: 'אנחנו צריכים לקבל החלטה לפני סוף השבוע.',
    explanationHe: 'אומרים make a decision.'
  },
  {
    id: 'sc_i_24',
    level: 'INTERMEDIATE',
    sentence: 'The food was so ___ that we ordered a second plate.',
    options: ['delicious', 'tasteless', 'heavy', 'cold'],
    correctIndex: 0,
    sentenceHe: 'האוכל היה כל כך טעים שהזמנו צלחת נוספת.',
    explanationHe: 'מזמינים עוד כשטעים: delicious.'
  },
  {
    id: 'sc_i_25',
    level: 'INTERMEDIATE',
    sentence: 'She spoke so ___ that nobody could hear her at the back.',
    options: ['loudly', 'angrily', 'quietly', 'clearly'],
    correctIndex: 2,
    sentenceHe: 'היא דיברה כל כך חלש שאף אחד מאחור לא שמע אותה.',
    explanationHe: 'אם לא שומעים, דיברה quietly (בשקט).'
  },
  {
    id: 'sc_i_26',
    level: 'INTERMEDIATE',
    sentence: 'The company will ___ twenty new workers next month.',
    options: ['spread', 'hire', 'borrow', 'invent'],
    correctIndex: 1,
    sentenceHe: 'החברה תעסיק עשרים עובדים חדשים בחודש הבא.',
    explanationHe: 'hire פירושו "להעסיק, לשכור עובד".'
  },
  {
    id: 'sc_i_27',
    level: 'INTERMEDIATE',
    sentence: 'I ___ to the gym three times a week to stay in shape.',
    options: ['am going', 'went', 'go', 'goes'],
    correctIndex: 2,
    sentenceHe: 'אני הולך לחדר כושר שלוש פעמים בשבוע כדי להישאר בכושר.',
    explanationHe: 'three times a week הוא הרגל בהווה: I go.'
  },
  {
    id: 'sc_i_28',
    level: 'INTERMEDIATE',
    sentence: 'If you heat ice, it ___.',
    options: ['melts', 'grows', 'breaks', 'freezes'],
    correctIndex: 0,
    sentenceHe: 'אם מחממים קרח, הוא נמס.',
    explanationHe: 'חום גורם לקרח melt (להימס).'
  },
  {
    id: 'sc_i_29',
    level: 'INTERMEDIATE',
    sentence: 'The road was closed ___ of the heavy snow.',
    options: ['although', 'despite', 'because', 'instead'],
    correctIndex: 2,
    sentenceHe: 'הכביש נסגר בגלל השלג הכבד.',
    explanationHe: 'because of פירושו "בגלל".'
  },
  {
    id: 'sc_i_30',
    level: 'INTERMEDIATE',
    sentence: 'Despite ___ tired, she finished the whole project.',
    options: ['be', 'is', 'been', 'being'],
    correctIndex: 3,
    sentenceHe: 'למרות שהייתה עייפה, היא סיימה את כל הפרויקט.',
    explanationHe: 'אחרי Despite בא שם פעולה: being.'
  },
  {
    id: 'sc_i_31',
    level: 'INTERMEDIATE',
    sentence: 'The meeting was ___ because the manager was ill.',
    options: ['invented', 'measured', 'repaired', 'cancelled'],
    correctIndex: 3,
    sentenceHe: 'הפגישה בוטלה כי המנהל היה חולה.',
    explanationHe: 'אם המנהל חולה, הפגישה cancelled (בוטלה).'
  },
  {
    id: 'sc_i_32',
    level: 'INTERMEDIATE',
    sentence: 'He ___ his bike when he fell and hurt his knee.',
    options: ['rides', 'has ridden', 'rode', 'was riding'],
    correctIndex: 3,
    sentenceHe: 'הוא רכב על האופניים כשנפל ופצע את הברך.',
    explanationHe: 'פעולה שהייתה באמצע כשמשהו קרה: was riding.'
  },
  {
    id: 'sc_i_33',
    level: 'INTERMEDIATE',
    sentence: 'This bag is ___ heavy for me to carry.',
    options: ['so', 'too', 'very', 'enough'],
    correctIndex: 1,
    sentenceHe: 'התיק הזה כבד מדי בשבילי לשאת.',
    explanationHe: 'too + תואר + to פירושו "מדי כדי": too heavy to carry.'
  },
  {
    id: 'sc_i_34',
    level: 'INTERMEDIATE',
    sentence: 'The students were asked to ___ their answers before handing in the test.',
    options: ['arrange', 'spill', 'lend', 'check'],
    correctIndex: 3,
    sentenceHe: 'התלמידים התבקשו לבדוק את התשובות לפני שהגישו את המבחן.',
    explanationHe: 'check פירושו "לבדוק".'
  },
  {
    id: 'sc_i_35',
    level: 'INTERMEDIATE',
    sentence: 'My cousin is good ___ drawing; his pictures are beautiful.',
    options: ['for', 'on', 'at', 'in'],
    correctIndex: 2,
    sentenceHe: 'בן הדוד שלי מצטיין בציור; התמונות שלו יפות.',
    explanationHe: 'אומרים good at.'
  },
  {
    id: 'sc_i_36',
    level: 'INTERMEDIATE',
    sentence: 'We stayed at a hotel ___ was near the sea.',
    options: ['what', 'whose', 'who', 'which'],
    correctIndex: 3,
    sentenceHe: 'התאכסנו במלון שהיה ליד הים.',
    explanationHe: 'לדבר (hotel) משתמשים ב-which.'
  },
  {
    id: 'sc_i_37',
    level: 'INTERMEDIATE',
    sentence: 'Everybody in the class ___ the answer.',
    options: ['knowing', 'are knowing', 'know', 'knows'],
    correctIndex: 3,
    sentenceHe: 'כולם בכיתה יודעים את התשובה.',
    explanationHe: 'Everybody הוא יחיד ולכן מקבל s: knows.'
  },
  {
    id: 'sc_i_38',
    level: 'INTERMEDIATE',
    sentence: 'She felt ___ when she heard that she had won the prize.',
    options: ['lonely', 'delighted', 'furious', 'ashamed'],
    correctIndex: 1,
    sentenceHe: 'היא שמחה מאוד כששמעה שזכתה בפרס.',
    explanationHe: 'זכייה בפרס גורמת ל-delighted (שמחה).'
  },
  {
    id: 'sc_i_39',
    level: 'INTERMEDIATE',
    sentence: 'The tickets are ___ for only two weeks, so buy them soon.',
    options: ['gentle', 'careful', 'familiar', 'available'],
    correctIndex: 3,
    sentenceHe: 'הכרטיסים זמינים רק לשבועיים, אז כדאי לקנות בקרוב.',
    explanationHe: 'available פירושו "זמין".'
  },
  {
    id: 'sc_i_40',
    level: 'INTERMEDIATE',
    sentence: 'The more you practice, the ___ you become.',
    options: ['best', 'well', 'better', 'good'],
    correctIndex: 2,
    sentenceHe: 'ככל שתתאמן יותר, כך תשתפר.',
    explanationHe: 'התבנית: The more..., the better.'
  },
  {
    id: 'sc_i_41',
    level: 'INTERMEDIATE',
    sentence: 'He asked me where I ___ the day before.',
    options: ['am', 'will be', 'had been', 'was being'],
    correctIndex: 2,
    sentenceHe: 'הוא שאל אותי איפה הייתי יום קודם.',
    explanationHe: 'בדיווח על העבר משתמשים ב-had been.'
  },
  {
    id: 'sc_i_42',
    level: 'INTERMEDIATE',
    sentence: 'We could not ___ the noise any longer, so we left.',
    options: ['keep', 'carry', 'stand', 'hold'],
    correctIndex: 2,
    sentenceHe: 'לא יכולנו לסבול את הרעש יותר, אז עזבנו.',
    explanationHe: 'can not stand פירושו "לא יכול לסבול".'
  },
  {
    id: 'sc_i_43',
    level: 'INTERMEDIATE',
    sentence: 'The weather was terrible; ___, the match was played.',
    options: ['therefore', 'besides', 'meanwhile', 'nevertheless'],
    correctIndex: 3,
    sentenceHe: 'מזג האוויר היה נורא; ובכל זאת המשחק התקיים.',
    explanationHe: 'nevertheless פירושו "בכל זאת", וזה מתאים לניגוד.'
  },
  {
    id: 'sc_i_44',
    level: 'INTERMEDIATE',
    sentence: 'There was ___ traffic this morning, so I was late.',
    options: ['many', 'a few', 'a lot of', 'several'],
    correctIndex: 2,
    sentenceHe: 'הייתה הרבה תנועה הבוקר, אז איחרתי.',
    explanationHe: 'traffic אי אפשר לספור, לכן a lot of.'
  },
  {
    id: 'sc_i_45',
    level: 'INTERMEDIATE',
    sentence: 'My brother promised ___ me with my homework.',
    options: ['help', 'helped', 'to help', 'helping'],
    correctIndex: 2,
    sentenceHe: 'אחי הבטיח לעזור לי בשיעורי הבית.',
    explanationHe: 'אחרי promised בא to + פועל: to help.'
  },
  {
    id: 'sc_i_46',
    level: 'INTERMEDIATE',
    sentence: 'The old man ___ across the street slowly with his stick.',
    options: ['has walking', 'is walk', 'walked', 'walks to'],
    correctIndex: 2,
    sentenceHe: 'הזקן חצה את הרחוב לאט עם המקל שלו.',
    explanationHe: 'בסיפור על העבר משתמשים ב-walked.'
  },
  {
    id: 'sc_i_47',
    level: 'INTERMEDIATE',
    sentence: 'It was an ___ story, so everybody listened carefully.',
    options: ['amazing', 'amaze', 'amazingly', 'amazed'],
    correctIndex: 0,
    sentenceHe: 'זה היה סיפור מדהים, אז כולם הקשיבו בקשב.',
    explanationHe: 'כדי לתאר את הסיפור משתמשים ב-amazing.'
  },
  {
    id: 'sc_i_48',
    level: 'INTERMEDIATE',
    sentence: 'She is not only smart ___ also very kind.',
    options: ['so', 'or', 'but', 'and'],
    correctIndex: 2,
    sentenceHe: 'היא לא רק חכמה אלא גם מאוד טובת לב.',
    explanationHe: 'התבנית: not only ... but also.'
  },
  {
    id: 'sc_i_49',
    level: 'INTERMEDIATE',
    sentence: 'I have been waiting for you ___ two hours!',
    options: ['from', 'during', 'since', 'for'],
    correctIndex: 3,
    sentenceHe: 'אני מחכה לך כבר שעתיים!',
    explanationHe: 'כשמציינים משך זמן אומרים for two hours.'
  },
  {
    id: 'sc_i_50',
    level: 'INTERMEDIATE',
    sentence: 'They ___ the room before the guests arrived.',
    options: ['will clean', 'had cleaned', 'are cleaning', 'clean'],
    correctIndex: 1,
    sentenceHe: 'הם ניקו את החדר לפני שהאורחים הגיעו.',
    explanationHe: 'פעולה שקדמה לפעולה אחרת בעבר: had cleaned.'
  },
  {
    id: 'sc_i_51',
    level: 'INTERMEDIATE',
    sentence: 'The scientist made an important ___ last year.',
    options: ['discovering', 'discovery', 'discover', 'discovered'],
    correctIndex: 1,
    sentenceHe: 'המדען עשה גילוי חשוב בשנה שעברה.',
    explanationHe: 'אחרי an important בא שם עצם: discovery.'
  },
  {
    id: 'sc_i_52',
    level: 'INTERMEDIATE',
    sentence: 'Because he was in a hurry, he ___ his breakfast.',
    options: ['skips', 'will skip', 'skipped', 'skipping'],
    correctIndex: 2,
    sentenceHe: 'מכיוון שמיהר, הוא דילג על ארוחת הבוקר.',
    explanationHe: 'הפועל בעבר: skipped.'
  },
  {
    id: 'sc_i_53',
    level: 'INTERMEDIATE',
    sentence: 'I am sorry, but you cannot park here. It is ___.',
    options: ['possible', 'popular', 'allowed', 'forbidden'],
    correctIndex: 3,
    sentenceHe: 'סליחה, אבל אסור לחנות כאן. זה אסור.',
    explanationHe: 'cannot park מרמז ש-forbidden (אסור).'
  },
  {
    id: 'sc_i_54',
    level: 'INTERMEDIATE',
    sentence: 'The hotel offers a free ___ to the airport every hour.',
    options: ['storm', 'shuttle', 'harbor', 'weather'],
    correctIndex: 1,
    sentenceHe: 'המלון מציע הסעה חינם לשדה התעופה בכל שעה.',
    explanationHe: 'shuttle הוא הסעה קבועה.'
  },
  {
    id: 'sc_i_55',
    level: 'INTERMEDIATE',
    sentence: 'Her English has ___ a lot since she moved to London.',
    options: ['improved', 'improving', 'improve', 'improves'],
    correctIndex: 0,
    sentenceHe: 'האנגלית שלה השתפרה מאוד מאז שעברה ללונדון.',
    explanationHe: 'since מחייב הווה מושלם: has improved.'
  },
  {
    id: 'sc_i_56',
    level: 'INTERMEDIATE',
    sentence: 'The boy was ___ to tell his parents about the broken window.',
    options: ['pleased', 'proud', 'eager', 'afraid'],
    correctIndex: 3,
    sentenceHe: 'הילד פחד לספר להוריו על החלון השבור.',
    explanationHe: 'מי ששבר חלון חושש לספר: afraid.'
  },
  {
    id: 'sc_i_57',
    level: 'INTERMEDIATE',
    sentence: 'We ran ___ the park to get to school faster.',
    options: ['between', 'above', 'through', 'against'],
    correctIndex: 2,
    sentenceHe: 'רצנו דרך הפארק כדי להגיע מהר יותר לבית הספר.',
    explanationHe: 'through the park פירושו "דרך הפארק".'
  },
  {
    id: 'sc_i_58',
    level: 'INTERMEDIATE',
    sentence: 'He is ___ the best player in the team, so everyone wants him.',
    options: ['rarely', 'hardly', 'easily', 'seldom'],
    correctIndex: 2,
    sentenceHe: 'הוא בבירור השחקן הכי טוב בקבוצה, אז כולם רוצים אותו.',
    explanationHe: 'easily the best פירושו "בבירור הכי טוב".'
  },
  {
    id: 'sc_i_59',
    level: 'INTERMEDIATE',
    sentence: 'You ___ wear a seat belt when you drive. It is the law.',
    options: ['could', 'may', 'would', 'must'],
    correctIndex: 3,
    sentenceHe: 'חובה לחגור חגורת בטיחות בנהיגה. זה החוק.',
    explanationHe: 'must מביע חובה.'
  },
  {
    id: 'sc_i_60',
    level: 'INTERMEDIATE',
    sentence: 'The streets were empty ___ the heavy rain.',
    options: ['but', 'although', 'because of', 'so that'],
    correctIndex: 2,
    sentenceHe: 'הרחובות היו ריקים בגלל הגשם הכבד.',
    explanationHe: 'because of + שם עצם פירושו "בגלל".'
  },
  {
    id: 'sc_i_61',
    level: 'INTERMEDIATE',
    sentence: 'My uncle is ___ in collecting old coins.',
    options: ['interests', 'interested', 'interesting', 'interest'],
    correctIndex: 1,
    sentenceHe: 'הדוד שלי מתעניין באיסוף מטבעות ישנים.',
    explanationHe: 'אדם הוא interested in, והדבר הוא interesting.'
  },
  {
    id: 'sc_i_62',
    level: 'INTERMEDIATE',
    sentence: 'The pizza was ___, so I ate only one slice.',
    options: ['plain', 'thin', 'tiny', 'enormous'],
    correctIndex: 3,
    sentenceHe: 'הפיצה הייתה ענקית, אז אכלתי רק משולש אחד.',
    explanationHe: 'אוכלים רק משולש אחד כשהפיצה enormous (ענקית).'
  },
  {
    id: 'sc_i_63',
    level: 'INTERMEDIATE',
    sentence: 'The bank manager asked him to ___ a form.',
    options: ['fill in', 'fall in', 'fill with', 'fill on'],
    correctIndex: 0,
    sentenceHe: 'מנהל הבנק ביקש ממנו למלא טופס.',
    explanationHe: 'fill in a form פירושו "למלא טופס".'
  },
  {
    id: 'sc_i_64',
    level: 'INTERMEDIATE',
    sentence: 'The weather was so bad that the flight was ___.',
    options: ['scored', 'delayed', 'invented', 'chosen'],
    correctIndex: 1,
    sentenceHe: 'מזג האוויר היה כל כך גרוע שהטיסה התעכבה.',
    explanationHe: 'טיסה במזג אוויר גרוע delayed (מתעכבת).'
  },
  {
    id: 'sc_i_65',
    level: 'INTERMEDIATE',
    sentence: 'I have never ___ sushi before. Is it tasty?',
    options: ['tried', 'tries', 'try', 'trying'],
    correctIndex: 0,
    sentenceHe: 'מעולם לא ניסיתי סושי. האם זה טעים?',
    explanationHe: 'עם have never בא ההטיה השלישית: tried.'
  },
  {
    id: 'sc_i_66',
    level: 'INTERMEDIATE',
    sentence: 'The cat jumped ___ the fence and ran away.',
    options: ['among', 'between', 'over', 'under'],
    correctIndex: 2,
    sentenceHe: 'החתול קפץ מעל הגדר ורץ.',
    explanationHe: 'over the fence פירושו "מעל הגדר".'
  },
  {
    id: 'sc_i_67',
    level: 'INTERMEDIATE',
    sentence: 'My parents are ___ me to study medicine, but I want to be an artist.',
    options: ['refusing', 'avoiding', 'encouraging', 'preventing'],
    correctIndex: 2,
    sentenceHe: 'ההורים שלי מעודדים אותי ללמוד רפואה, אבל אני רוצה להיות אמן.',
    explanationHe: 'encourage someone to פירושו "לעודד".'
  },
  {
    id: 'sc_i_68',
    level: 'INTERMEDIATE',
    sentence: 'You can borrow my book if you ___ it back tomorrow.',
    options: ['bring', 'brought', 'will bring', 'bringing'],
    correctIndex: 0,
    sentenceHe: 'אתה יכול לשאול את הספר שלי אם תחזיר אותו מחר.',
    explanationHe: 'אחרי if משתמשים בהווה גם לעתיד: bring.'
  },
  {
    id: 'sc_i_69',
    level: 'INTERMEDIATE',
    sentence: 'The bus driver ___ us to get off at the next stop.',
    options: ['said', 'explained', 'asked', 'spoke'],
    correctIndex: 2,
    sentenceHe: 'נהג האוטובוס ביקש מאיתנו לרדת בתחנה הבאה.',
    explanationHe: 'asked us to פירושו "ביקש מאיתנו".'
  },
  {
    id: 'sc_i_70',
    level: 'INTERMEDIATE',
    sentence: 'It is ___ important to drink water when it is hot.',
    options: ['too', 'much', 'very', 'enough'],
    correctIndex: 2,
    sentenceHe: 'חשוב מאוד לשתות מים כשחם.',
    explanationHe: 'very important פירושו "חשוב מאוד".'
  },
  {
    id: 'sc_i_71',
    level: 'INTERMEDIATE',
    sentence: 'The film was based ___ a true story.',
    options: ['in', 'by', 'at', 'on'],
    correctIndex: 3,
    sentenceHe: 'הסרט התבסס על סיפור אמיתי.',
    explanationHe: 'אומרים based on.'
  },
  {
    id: 'sc_a_01',
    level: 'ADVANCED',
    sentence: 'Although the proposal sounded ___ at first, further research revealed serious flaws.',
    options: ['inconclusive', 'promising', 'punctual', 'generous'],
    correctIndex: 1,
    sentenceHe: 'למרות שההצעה נשמעה מבטיחה בהתחלה, מחקר נוסף חשף ליקויים חמורים.',
    explanationHe: 'Although מציג ניגוד. אחרי "revealed serious flaws" צריך משהו חיובי בהתחלה: promising (מבטיח).'
  },
  {
    id: 'sc_a_02',
    level: 'ADVANCED',
    sentence: 'Because the evidence was ___, the judge refused to reach a verdict.',
    options: ['punctual', 'affordable', 'generous', 'inconclusive'],
    correctIndex: 3,
    sentenceHe: 'מכיוון שהראיות לא היו חותכות, השופט סירב לפסוק.',
    explanationHe: 'Because מסביר סיבה. ראיות לא חותכות (inconclusive) מסבירות למה אין פסק דין.'
  },
  {
    id: 'sc_a_03',
    level: 'ADVANCED',
    sentence: 'The company\'s prices are ___, so even students can buy its products.',
    options: ['reluctant', 'inconclusive', 'affordable', 'fragile'],
    correctIndex: 2,
    sentenceHe: 'המחירים של החברה סבירים, כך שגם סטודנטים יכולים לקנות.',
    explanationHe: 'so מציג תוצאה: גם סטודנטים קונים, לכן המחירים affordable (בהישג יד).'
  },
  {
    id: 'sc_a_04',
    level: 'ADVANCED',
    sentence: 'Despite his reputation for being ___, Dan arrived at the meeting twenty minutes early.',
    options: ['generous', 'unreliable', 'ambitious', 'punctual'],
    correctIndex: 1,
    sentenceHe: 'למרות שיצא לו שם של לא אמין, דן הגיע לפגישה עשרים דקות מוקדם.',
    explanationHe: 'Despite מציג ניגוד: הוא הגיע מוקדם, לכן שמו היה ההפך, unreliable.'
  },
  {
    id: 'sc_a_05',
    level: 'ADVANCED',
    sentence: 'She was ___ to admit her mistake, even though everyone already knew about it.',
    options: ['reluctant', 'pleased', 'eager', 'capable'],
    correctIndex: 0,
    sentenceHe: 'היא היססה להודות בטעות, למרות שכולם כבר ידעו עליה.',
    explanationHe: 'even though מרמז שהיא לא רצתה להודות: reluctant (מסרבת, מהססת).'
  },
  {
    id: 'sc_a_06',
    level: 'ADVANCED',
    sentence: 'The manager praised the team for its ___ effort, which saved the project.',
    options: ['fragile', 'tireless', 'hostile', 'trivial'],
    correctIndex: 1,
    sentenceHe: 'המנהל שיבח את הצוות על המאמץ הבלתי נלאה שהציל את הפרויקט.',
    explanationHe: 'משבחים על מאמץ שהציל פרויקט, tireless (בלתי נלאה). trivial זניח ולא מתאים לשבח.'
  },
  {
    id: 'sc_a_07',
    level: 'ADVANCED',
    sentence: 'Scientists remain ___ about the results until the experiment is repeated.',
    options: ['careless', 'obvious', 'delighted', 'skeptical'],
    correctIndex: 3,
    sentenceHe: 'המדענים נשארים ספקנים לגבי התוצאות עד שהניסוי יחזור על עצמו.',
    explanationHe: 'until the experiment is repeated מרמז על זהירות: skeptical (ספקן).'
  },
  {
    id: 'sc_a_08',
    level: 'ADVANCED',
    sentence: 'The old bridge was so ___ that engineers closed it to traffic.',
    options: ['generous', 'spacious', 'punctual', 'fragile'],
    correctIndex: 3,
    sentenceHe: 'הגשר הישן היה שביר כל כך שהמהנדסים סגרו אותו לתנועה.',
    explanationHe: 'סוגרים גשר אם הוא שביר (fragile) ומסוכן.'
  },
  {
    id: 'sc_a_09',
    level: 'ADVANCED',
    sentence: 'Not only ___ the film win an award, but it also broke box-office records.',
    options: ['did', 'was', 'does', 'is'],
    correctIndex: 0,
    sentenceHe: 'הסרט לא רק זכה בפרס, אלא גם שבר שיאי קופות.',
    explanationHe: 'אחרי Not only בראש המשפט הפועל מקדים את הנושא, ובעבר: did the film win.'
  },
  {
    id: 'sc_a_10',
    level: 'ADVANCED',
    sentence: 'Unless the government ___ new measures, pollution will continue to rise.',
    options: ['is introduce', 'will introduce', 'introduces', 'would introduce'],
    correctIndex: 2,
    sentenceHe: 'אלא אם הממשלה תנקוט צעדים חדשים, הזיהום ימשיך לעלות.',
    explanationHe: 'אחרי Unless (כמו if) משתמשים בהווה גם לעתיד: introduces.'
  },
  {
    id: 'sc_a_11',
    level: 'ADVANCED',
    sentence: 'The speaker\'s argument was so ___ that nobody could find a single flaw in it.',
    options: ['vague', 'redundant', 'coherent', 'hesitant'],
    correctIndex: 2,
    sentenceHe: 'הטיעון של הדובר היה כל כך עקבי שאיש לא מצא בו פגם.',
    explanationHe: 'אם אי אפשר למצוא פגם, הטיעון coherent (עקבי, מגובש). vague (מעורפל) הוא ההפך.'
  },
  {
    id: 'sc_a_12',
    level: 'ADVANCED',
    sentence: 'Although the candidate had little experience, he was ___ about his ability to lead.',
    options: ['ashamed', 'doubtful', 'indifferent', 'confident'],
    correctIndex: 3,
    sentenceHe: 'למרות שלמועמד היה מעט ניסיון, הוא היה בטוח ביכולתו להנהיג.',
    explanationHe: 'Although מציג ניגוד לחוסר הניסיון: confident (בטוח בעצמו).'
  },
  {
    id: 'sc_a_13',
    level: 'ADVANCED',
    sentence: 'Rather than ___ the problem, the manager tried to ignore it.',
    options: ['escape', 'confront', 'deny', 'ignore'],
    correctIndex: 1,
    sentenceHe: 'במקום להתמודד עם הבעיה, המנהל ניסה להתעלם ממנה.',
    explanationHe: 'Rather than מציג את ההפך מ-tried to ignore: confront (להתעמת, להתמודד).'
  },
  {
    id: 'sc_a_14',
    level: 'ADVANCED',
    sentence: 'The new law is intended to ___ small businesses from unfair competition.',
    options: ['resemble', 'exhaust', 'protect', 'restrict'],
    correctIndex: 2,
    sentenceHe: 'החוק החדש נועד להגן על עסקים קטנים מתחרות לא הוגנת.',
    explanationHe: 'from unfair competition מתחבר ל-protect (להגן).'
  },
  {
    id: 'sc_a_15',
    level: 'ADVANCED',
    sentence: 'It is ___ that prices will fall this year, since demand keeps growing.',
    options: ['unlikely', 'urgent', 'certain', 'typical'],
    correctIndex: 0,
    sentenceHe: 'לא סביר שהמחירים ירדו השנה, כי הביקוש ממשיך לגדול.',
    explanationHe: 'ביקוש שגדל מעלה מחירים, לכן ירידה היא unlikely (לא סבירה).'
  },
  {
    id: 'sc_a_16',
    level: 'ADVANCED',
    sentence: 'The CEO\'s ___ remarks offended many employees, and she later apologized.',
    options: ['cautious', 'tactless', 'sincere', 'humble'],
    correctIndex: 1,
    sentenceHe: 'דבריה חסרי הטאקט של המנכ"לית פגעו בעובדים רבים, והיא התנצלה אחר כך.',
    explanationHe: 'הערות שפוגעות ואחריהן התנצלות הן tactless (חסרות טאקט).'
  },
  {
    id: 'sc_a_17',
    level: 'ADVANCED',
    sentence: 'Because the road was ___ with snow, drivers had to proceed slowly.',
    options: ['covered', 'consisted', 'equipped', 'composed'],
    correctIndex: 0,
    sentenceHe: 'מכיוון שהכביש היה מכוסה בשלג, הנהגים נאלצו לנסוע לאט.',
    explanationHe: 'covered with פירושו "מכוסה ב". שאר המילים לא מתחברות ל-with snow.'
  },
  {
    id: 'sc_a_18',
    level: 'ADVANCED',
    sentence: 'The two brothers are so ___ that strangers often mistake one for the other.',
    options: ['opposite', 'distinct', 'alike', 'apart'],
    correctIndex: 2,
    sentenceHe: 'שני האחים כל כך דומים שזרים מתבלבלים ביניהם.',
    explanationHe: 'אם מתבלבלים ביניהם, הם alike (דומים). שאר האפשרויות מתארות הבדל.'
  },
  {
    id: 'sc_a_19',
    level: 'ADVANCED',
    sentence: 'Her ___ to the cause was clear: she gave up her weekends to volunteer.',
    options: ['resistance', 'reluctance', 'hesitation', 'dedication'],
    correctIndex: 3,
    sentenceHe: 'המסירות שלה למטרה הייתה ברורה: היא ויתרה על סופי שבוע כדי להתנדב.',
    explanationHe: 'מי שמוותר על סופי שבוע בשביל מטרה מראה dedication (מסירות).'
  },
  {
    id: 'sc_a_20',
    level: 'ADVANCED',
    sentence: 'Hardly had we left the building ___ the alarm went off.',
    options: ['until', 'than', 'as if', 'when'],
    correctIndex: 3,
    sentenceHe: 'בקושי יצאנו מהבניין כשהאזעקה התחילה לצלצל.',
    explanationHe: 'התבנית הקבועה: Hardly had ... when. (than שייך ל-No sooner).'
  },
  {
    id: 'sc_a_21',
    level: 'ADVANCED',
    sentence: 'The politician\'s speech was full of ___ promises that no one believed.',
    options: ['vital', 'empty', 'tangible', 'modest'],
    correctIndex: 1,
    sentenceHe: 'נאום הפוליטיקאי היה מלא הבטחות ריקות שאיש לא האמין להן.',
    explanationHe: 'promises שאיש לא מאמין להן הן empty (ריקות).'
  },
  {
    id: 'sc_a_22',
    level: 'ADVANCED',
    sentence: 'The athlete\'s ___ recovery surprised the doctors, who expected months of treatment.',
    options: ['doubtful', 'partial', 'swift', 'gradual'],
    correctIndex: 2,
    sentenceHe: 'ההחלמה המהירה של הספורטאי הפתיעה את הרופאים, שציפו לחודשי טיפול.',
    explanationHe: 'ציפו לחודשים והופתעו, לכן ההחלמה swift (מהירה).'
  },
  {
    id: 'sc_a_23',
    level: 'ADVANCED',
    sentence: 'Her ___ remarks made it clear that she was not interested in the offer.',
    options: ['enthusiastic', 'generous', 'sincere', 'dismissive'],
    correctIndex: 3,
    sentenceHe: 'דבריה המזלזלים הבהירו שהיא לא מעוניינת בהצעה.',
    explanationHe: 'הערות שמראות חוסר עניין הן dismissive (מזלזלות).'
  },
  {
    id: 'sc_a_24',
    level: 'ADVANCED',
    sentence: 'The experiment was ___ because the researchers had not followed the correct procedure.',
    options: ['flawed', 'flawless', 'balanced', 'repeated'],
    correctIndex: 0,
    sentenceHe: 'הניסוי היה פגום כי החוקרים לא פעלו לפי הנוהל הנכון.',
    explanationHe: 'אם לא עקבו אחרי הנוהל, הניסוי flawed (פגום).'
  },
  {
    id: 'sc_a_25',
    level: 'ADVANCED',
    sentence: 'Although the film received ___ reviews, it was a huge commercial success.',
    options: ['identical', 'private', 'mixed', 'flawless'],
    correctIndex: 2,
    sentenceHe: 'למרות שהסרט קיבל ביקורות מעורבות, הוא זכה להצלחה מסחרית גדולה.',
    explanationHe: 'Although מרמז על ניגוד להצלחה: mixed (מעורבות).'
  },
  {
    id: 'sc_a_26',
    level: 'ADVANCED',
    sentence: 'The ___ of the evidence left no doubt about the suspect\'s guilt.',
    options: ['rarity', 'shortage', 'absence', 'abundance'],
    correctIndex: 3,
    sentenceHe: 'שפע הראיות לא הותיר ספק לגבי אשמת החשוד.',
    explanationHe: 'כשאין ספק יש abundance (שפע) של ראיות.'
  },
  {
    id: 'sc_a_27',
    level: 'ADVANCED',
    sentence: 'Her ___ attitude toward work earned her a promotion within a year.',
    options: ['fragile', 'arrogant', 'careless', 'diligent'],
    correctIndex: 3,
    sentenceHe: 'יחסה החרוץ לעבודה זיכה אותה בקידום בתוך שנה.',
    explanationHe: 'קידום מגיע בזכות diligent (חרוץ).'
  },
  {
    id: 'sc_a_28',
    level: 'ADVANCED',
    sentence: 'The company decided to ___ its operations abroad because costs at home were too high.',
    options: ['revise', 'expand', 'resume', 'postpone'],
    correctIndex: 1,
    sentenceHe: 'החברה החליטה להרחיב את פעילותה בחו"ל כי העלויות בבית גבוהות מדי.',
    explanationHe: 'expand מתאים להרחבה בחו"ל.'
  },
  {
    id: 'sc_a_29',
    level: 'ADVANCED',
    sentence: 'Since the manager was ___ to criticism, she rarely changed her decisions.',
    options: ['sensitive', 'resistant', 'vulnerable', 'grateful'],
    correctIndex: 1,
    sentenceHe: 'מכיוון שהמנהלת עמידה בפני ביקורת, היא כמעט לא שינתה החלטות.',
    explanationHe: 'rarely changed מרמז על resistant (עמידה, סרבנית).'
  },
  {
    id: 'sc_a_30',
    level: 'ADVANCED',
    sentence: 'The journalist refused to ___ the identity of her source.',
    options: ['praise', 'repair', 'invent', 'reveal'],
    correctIndex: 3,
    sentenceHe: 'העיתונאית סירבה לחשוף את זהות מקורה.',
    explanationHe: 'refused to reveal פירושו "סירבה לחשוף".'
  },
  {
    id: 'sc_a_31',
    level: 'ADVANCED',
    sentence: 'The two theories are not ___; both could explain the results.',
    options: ['mutually exclusive', 'closely resembling', 'equally exciting', 'highly regarded'],
    correctIndex: 0,
    sentenceHe: 'שתי התיאוריות אינן סותרות זו את זו; שתיהן יכולות להסביר את התוצאות.',
    explanationHe: 'both could explain מרמז ש-not mutually exclusive (לא סותרות).'
  },
  {
    id: 'sc_a_32',
    level: 'ADVANCED',
    sentence: 'Few people were ___ enough to question the leader\'s decision openly.',
    options: ['humble', 'proud', 'shy', 'bold'],
    correctIndex: 3,
    sentenceHe: 'מעטים היו נועזים מספיק כדי לערער בגלוי על החלטת המנהיג.',
    explanationHe: 'לערער בגלוי דורש bold (נועז).'
  },
  {
    id: 'sc_a_33',
    level: 'ADVANCED',
    sentence: 'The city has taken steps to ___ traffic congestion in the downtown area.',
    options: ['recall', 'generate', 'invite', 'alleviate'],
    correctIndex: 3,
    sentenceHe: 'העירייה נקטה צעדים להקל על עומסי התנועה במרכז העיר.',
    explanationHe: 'alleviate פירושו "להקל".'
  },
  {
    id: 'sc_a_34',
    level: 'ADVANCED',
    sentence: 'Having ___ all his savings, he had no choice but to look for a job.',
    options: ['exhausted', 'gathered', 'borrowed', 'replaced'],
    correctIndex: 0,
    sentenceHe: 'לאחר שמיצה את כל חסכונותיו, לא נותרה לו ברירה אלא לחפש עבודה.',
    explanationHe: 'אין ברירה אלא לחפש עבודה כי חסכונותיו exhausted (אזלו).'
  },
  {
    id: 'sc_a_35',
    level: 'ADVANCED',
    sentence: 'The more ___ the instructions are, the less likely people are to make mistakes.',
    options: ['vague', 'explicit', 'lengthy', 'optional'],
    correctIndex: 1,
    sentenceHe: 'ככל שההוראות מפורשות יותר, כך פחות סביר שאנשים יטעו.',
    explanationHe: 'פחות טעויות מגיעות מהוראות explicit (מפורשות).'
  },
  {
    id: 'sc_a_36',
    level: 'ADVANCED',
    sentence: 'It was ___ that the experiment would succeed, given how carefully it had been planned.',
    options: ['almost certain', 'barely possible', 'mildly doubtful', 'highly unlikely'],
    correctIndex: 0,
    sentenceHe: 'כמעט בטוח היה שהניסוי יצליח, בהתחשב בכמה בקפידה תוכנן.',
    explanationHe: 'תכנון קפדני מעלה את הסיכוי: almost certain.'
  },
  {
    id: 'sc_a_37',
    level: 'ADVANCED',
    sentence: 'The shop assistant was so ___ that customers kept coming back.',
    options: ['careless', 'hostile', 'distracted', 'courteous'],
    correctIndex: 3,
    sentenceHe: 'המוכר היה כה אדיב שהלקוחות המשיכו לחזור.',
    explanationHe: 'לקוחות חוזרים בגלל courteous (אדיב).'
  },
  {
    id: 'sc_a_38',
    level: 'ADVANCED',
    sentence: 'The article ___ the dangers of spending too much time on social media.',
    options: ['replaces', 'highlights', 'conceals', 'relieves'],
    correctIndex: 1,
    sentenceHe: 'המאמר מדגיש את הסכנות שבשהייה ארוכה מדי ברשתות חברתיות.',
    explanationHe: 'highlights פירושו "מדגיש".'
  },
  {
    id: 'sc_a_39',
    level: 'ADVANCED',
    sentence: 'The director was criticized for failing to ___ the interests of the staff.',
    options: ['discard', 'ignore', 'consider', 'replace'],
    correctIndex: 2,
    sentenceHe: 'המנהל זכה לביקורת על שלא התחשב באינטרסים של העובדים.',
    explanationHe: 'ביקורת על ש-failed to consider (לא התחשב).'
  },
  {
    id: 'sc_a_40',
    level: 'ADVANCED',
    sentence: 'Despite the ___ weather, the marathon went on as planned.',
    options: ['mild', 'pleasant', 'adverse', 'favorable'],
    correctIndex: 2,
    sentenceHe: 'למרות מזג האוויר הקשה, המרתון התקיים כמתוכנן.',
    explanationHe: 'Despite מציג ניגוד: adverse (שלילי, קשה).'
  },
  {
    id: 'sc_a_41',
    level: 'ADVANCED',
    sentence: 'Most employees were ___ with the new schedule, although a few complained.',
    options: ['furious', 'content', 'bewildered', 'amused'],
    correctIndex: 1,
    sentenceHe: 'רוב העובדים היו מרוצים מלוח הזמנים החדש, אף שמעטים התלוננו.',
    explanationHe: 'although a few complained רומז שהרוב content (מרוצים).'
  },
  {
    id: 'sc_a_42',
    level: 'ADVANCED',
    sentence: 'The principal was known for being ___; she never changed her mind once a rule was set.',
    options: ['tolerant', 'inflexible', 'adaptable', 'lenient'],
    correctIndex: 1,
    sentenceHe: 'המנהלת הייתה ידועה כנוקשה; היא לא שינתה דעה אחרי שנקבע כלל.',
    explanationHe: 'לא משנה דעה: inflexible (נוקשה).'
  },
  {
    id: 'sc_a_43',
    level: 'ADVANCED',
    sentence: 'The company was ___ for polluting the river, and had to pay a large fine.',
    options: ['hired', 'congratulated', 'insured', 'penalized'],
    correctIndex: 3,
    sentenceHe: 'החברה נענשה על זיהום הנהר והייתה חייבת לשלם קנס גדול.',
    explanationHe: 'קנס הוא עונש: penalized.'
  },
  {
    id: 'sc_a_44',
    level: 'ADVANCED',
    sentence: 'Their friendship has ___ many difficulties over the years.',
    options: ['avoided', 'delivered', 'endured', 'resembled'],
    correctIndex: 2,
    sentenceHe: 'החברות ביניהם עמדה בקשיים רבים לאורך השנים.',
    explanationHe: 'endured פירושו "החזיקה מעמד מול".'
  },
  {
    id: 'sc_a_45',
    level: 'ADVANCED',
    sentence: 'The new policy will ___ affect people on low incomes, who will pay more.',
    options: ['casually', 'nearly', 'adversely', 'barely'],
    correctIndex: 2,
    sentenceHe: 'המדיניות החדשה תשפיע לרעה על בעלי הכנסה נמוכה, שישלמו יותר.',
    explanationHe: 'שישלמו יותר: adversely (לרעה).'
  },
  {
    id: 'sc_a_46',
    level: 'ADVANCED',
    sentence: 'The detective noticed a ___ detail that everyone else had overlooked.',
    options: ['massive', 'obvious', 'common', 'subtle'],
    correctIndex: 3,
    sentenceHe: 'הבלש הבחין בפרט עדין שכולם פספסו.',
    explanationHe: 'כולם פספסו, לכן subtle (עדין, בלתי בולט).'
  },
  {
    id: 'sc_a_47',
    level: 'ADVANCED',
    sentence: 'The ___ of the new phone surprised us; we expected a much bigger device.',
    options: ['heaviness', 'popularity', 'price', 'compactness'],
    correctIndex: 3,
    sentenceHe: 'קומפקטיות הטלפון החדש הפתיעה אותנו; ציפינו להתקן גדול בהרבה.',
    explanationHe: 'ציפינו למכשיר גדול, לכן ההפתעה היא compactness.'
  },
  {
    id: 'sc_a_48',
    level: 'ADVANCED',
    sentence: 'He is a ___ speaker; the audience always listens without moving.',
    options: ['monotonous', 'forgettable', 'captivating', 'hesitant'],
    correctIndex: 2,
    sentenceHe: 'הוא דובר מרתק; הקהל תמיד מקשיב בלי לזוז.',
    explanationHe: 'קהל שלא זז: captivating (מרתק).'
  },
  {
    id: 'sc_a_49',
    level: 'ADVANCED',
    sentence: 'The patient\'s condition remained ___ after the surgery; it neither improved nor worsened.',
    options: ['alarming', 'critical', 'stable', 'unclear'],
    correctIndex: 2,
    sentenceHe: 'מצבו של החולה נשאר יציב אחרי הניתוח; הוא לא השתפר ולא החמיר.',
    explanationHe: 'לא השתפר ולא החמיר: stable (יציב).'
  },
  {
    id: 'sc_a_50',
    level: 'ADVANCED',
    sentence: 'The jury was asked to remain ___ and to ignore the media coverage.',
    options: ['anxious', 'hostile', 'impartial', 'biased'],
    correctIndex: 2,
    sentenceHe: 'המושבעים התבקשו להישאר חסרי פניות ולהתעלם מסיקור התקשורת.',
    explanationHe: 'להתעלם מהתקשורת: impartial (חסרי פניות).'
  },
  {
    id: 'sc_a_51',
    level: 'ADVANCED',
    sentence: 'Her ___ of the situation helped her avoid a costly mistake.',
    options: ['accurate assessment', 'sudden refusal', 'blind faith', 'casual remark'],
    correctIndex: 0,
    sentenceHe: 'ההערכה המדויקת שלה את המצב עזרה לה להימנע מטעות יקרה.',
    explanationHe: 'כדי להימנע מטעות נדרשת accurate assessment.'
  },
  {
    id: 'sc_a_52',
    level: 'ADVANCED',
    sentence: 'It was ___ of him to lend us his car at such short notice.',
    options: ['careless', 'considerate', 'awkward', 'typical'],
    correctIndex: 1,
    sentenceHe: 'זה היה מתחשב מצדו להשאיל לנו את המכונית בהתראה קצרה כל כך.',
    explanationHe: 'מי שעוזר בהתראה קצרה הוא considerate (מתחשב).'
  },
  {
    id: 'sc_a_53',
    level: 'ADVANCED',
    sentence: 'The ___ increase in prices left many families unable to pay their bills.',
    options: ['slight', 'steep', 'temporary', 'brief'],
    correctIndex: 1,
    sentenceHe: 'העלייה התלולה במחירים הותירה משפחות רבות בלי יכולת לשלם חשבונות.',
    explanationHe: 'משפחות לא יכולות לשלם בגלל steep (תלולה, חדה).'
  },
  {
    id: 'sc_a_54',
    level: 'ADVANCED',
    sentence: 'Only after the results were published ___ the scientists realize their mistake.',
    options: ['were', 'had', 'do', 'did'],
    correctIndex: 3,
    sentenceHe: 'רק אחרי שהתוצאות פורסמו הבינו המדענים את טעותם.',
    explanationHe: 'אחרי Only after בראש המשפט הפועל מקדים את הנושא: did the scientists realize.'
  },
  {
    id: 'sc_a_55',
    level: 'ADVANCED',
    sentence: 'The manager insisted that every employee ___ the safety course.',
    options: ['attended', 'will attend', 'attends', 'attend'],
    correctIndex: 3,
    sentenceHe: 'המנהל התעקש שכל עובד ישתתף בקורס הבטיחות.',
    explanationHe: 'אחרי insisted that בא פועל בסיס (subjunctive): attend.'
  },
  {
    id: 'sc_a_56',
    level: 'ADVANCED',
    sentence: 'Had he known about the traffic, he ___ earlier.',
    options: ['left', 'would have left', 'had left', 'will leave'],
    correctIndex: 1,
    sentenceHe: 'אילו ידע על הפקק, היה יוצא קודם.',
    explanationHe: 'במשפט תנאי על העבר: would have left.'
  },
  {
    id: 'sc_a_57',
    level: 'ADVANCED',
    sentence: 'The more ___ the demand, the higher the price tends to be.',
    options: ['intense', 'minor', 'casual', 'weak'],
    correctIndex: 0,
    sentenceHe: 'ככל שהביקוש עז יותר, המחיר נוטה להיות גבוה יותר.',
    explanationHe: 'ביקוש חזק מעלה מחיר: intense.'
  },
  {
    id: 'sc_a_58',
    level: 'ADVANCED',
    sentence: 'The report was ___; it contained no errors and covered every detail.',
    options: ['sloppy', 'outdated', 'brief', 'thorough'],
    correctIndex: 3,
    sentenceHe: 'הדו"ח היה יסודי; הוא לא הכיל טעויות וכיסה כל פרט.',
    explanationHe: 'בלי טעויות ועם כל הפרטים: thorough.'
  },
  {
    id: 'sc_a_59',
    level: 'ADVANCED',
    sentence: 'Her ___ toward her colleagues made her popular with everyone in the office.',
    options: ['indifference', 'hostility', 'generosity', 'arrogance'],
    correctIndex: 2,
    sentenceHe: 'הנדיבות שלה כלפי עמיתיה הפכה אותה לפופולרית אצל כולם במשרד.',
    explanationHe: 'פופולרית בגלל generosity (נדיבות).'
  },
  {
    id: 'sc_a_60',
    level: 'ADVANCED',
    sentence: 'The merger is expected to ___ in thousands of job losses.',
    options: ['lead', 'result', 'cause', 'bring'],
    correctIndex: 1,
    sentenceHe: 'המיזוג צפוי להסתיים באלפי פיטורים.',
    explanationHe: 'result in פירושו "להסתיים ב", "לגרום ל".'
  }
];
