/**
 * Beginner sentences ("משפטים"): 3-4 simple words, one meaning question.
 * To add a sentence, append an item. `clue` is the word (or words) in the
 * sentence that gives the answer. It is highlighted after the answer, so it
 * must appear in `en` exactly as written there.
 */
import type { BeginnerLevel } from '../../types/story';

export interface BeginnerSentence {
  /** Stable id, never reuse. */
  id: string;
  en: string;
  he: string;
  /** The question, in Hebrew. */
  questionHe: string;
  /** Correct answer, in Hebrew. */
  answerHe: string;
  /** Three wrong answers, in Hebrew. */
  wrongHe: [string, string, string];
  clue: string;
  /** 1 = very basic, 2 = everyday, 3 = harder. */
  lvl: BeginnerLevel;
}

/** Among the first 40 sentences, these are a little longer or use less common words. */
const LEVEL2_FIRST_40 = new Set([11, 12, 26, 32, 34, 35, 36, 37, 39, 40]);

const s = (
  n: number,
  en: string,
  he: string,
  questionHe: string,
  answerHe: string,
  wrongHe: [string, string, string],
  clue: string,
  lvl: BeginnerLevel = LEVEL2_FIRST_40.has(n) ? 2 : 1,
): BeginnerSentence => ({ id: `bs_${String(n).padStart(2, '0')}`, en, he, questionHe, answerHe, wrongHe, clue, lvl });

export const BEGINNER_SENTENCES: BeginnerSentence[] = [
  s(1, 'The dog is big.', 'הכלב גדול.', 'איך הכלב?', 'גדול', ['קטן', 'עצוב', 'קר'], 'big'),
  s(2, 'I see a cat.', 'אני רואה חתול.', 'מה אני רואה?', 'חתול', ['כלב', 'ציפור', 'דג'], 'cat'),
  s(3, 'The sun is hot.', 'השמש חמה.', 'איך השמש?', 'חמה', ['קרה', 'קטנה', 'עצובה'], 'hot'),
  s(4, 'She has a red hat.', 'יש לה כובע אדום.', 'מה הצבע של הכובע?', 'אדום', ['כחול', 'ירוק', 'צהוב'], 'red'),
  s(5, 'Dad can run.', 'אבא יכול לרוץ.', 'מה אבא יכול לעשות?', 'לרוץ', ['לשיר', 'לישון', 'לקרוא'], 'run'),
  s(6, 'The bird can sing.', 'הציפור יודעת לשיר.', 'מה הציפור יכולה לעשות?', 'לשיר', ['לשחות', 'לרוץ', 'לישון'], 'sing'),
  s(7, 'I eat an apple.', 'אני אוכל תפוח.', 'מה אני אוכל?', 'תפוח', ['לחם', 'ביצה', 'עוגה'], 'apple'),
  s(8, 'Mom has a book.', 'לאמא יש ספר.', 'מה יש לאמא?', 'ספר', ['כדור', 'תיק', 'כוס'], 'book'),
  s(9, 'The fish can swim.', 'הדג יודע לשחות.', 'מה הדג יכול לעשות?', 'לשחות', ['לרוץ', 'לשיר', 'לעוף'], 'swim'),
  s(10, 'The tree is tall.', 'העץ גבוה.', 'איך העץ?', 'גבוה', ['קטן', 'חם', 'חדש'], 'tall'),
  s(11, 'The boy is happy.', 'הילד שמח.', 'מי שמח?', 'הילד', ['הילדה', 'התינוק', 'המורה'], 'boy'),
  s(12, 'The girl is sad.', 'הילדה עצובה.', 'מי עצובה?', 'הילדה', ['הילד', 'התינוק', 'האמא'], 'girl'),
  s(13, 'The ball is blue.', 'הכדור כחול.', 'מה הצבע של הכדור?', 'כחול', ['אדום', 'ירוק', 'צהוב'], 'blue'),
  s(14, 'We play ball.', 'אנחנו משחקים בכדור.', 'מה אנחנו עושים?', 'משחקים', ['ישנים', 'אוכלים', 'קוראים'], 'play'),
  s(15, 'He reads a book.', 'הוא קורא ספר.', 'מה הוא עושה?', 'קורא', ['כותב', 'שר', 'ישן'], 'reads'),
  s(16, 'The milk is cold.', 'החלב קר.', 'איך החלב?', 'קר', ['חם', 'גדול', 'ירוק'], 'cold'),
  s(17, 'The sky is blue.', 'השמיים כחולים.', 'מה צבע השמיים?', 'כחול', ['אדום', 'שחור', 'ורוד'], 'blue'),
  s(18, 'Look at the moon.', 'תסתכל על הירח.', 'על מה מסתכלים?', 'ירח', ['שמש', 'כוכב', 'עץ'], 'moon'),
  s(19, 'I like cake.', 'אני אוהב עוגה.', 'מה אני אוהב?', 'עוגה', ['לחם', 'גבינה', 'מיץ'], 'cake'),
  s(20, 'Two dogs run.', 'שני כלבים רצים.', 'כמה כלבים?', 'שניים', ['אחד', 'שלושה', 'חמישה'], 'Two'),
  s(21, 'She can jump.', 'היא יודעת לקפוץ.', 'מה היא יכולה לעשות?', 'לקפוץ', ['לשיר', 'לישון', 'לשחות'], 'jump'),
  s(22, 'The car is fast.', 'המכונית מהירה.', 'איך המכונית?', 'מהירה', ['איטית', 'קטנה', 'כחולה'], 'fast'),
  s(23, 'The bus is yellow.', 'האוטובוס צהוב.', 'מה הצבע של האוטובוס?', 'צהוב', ['אדום', 'לבן', 'שחור'], 'yellow'),
  s(24, 'My bag is green.', 'התיק שלי ירוק.', 'מה הצבע של התיק?', 'ירוק', ['חום', 'כחול', 'ורוד'], 'green'),
  s(25, 'The baby sleeps.', 'התינוק ישן.', 'מה התינוק עושה?', 'ישן', ['אוכל', 'רץ', 'שר'], 'sleeps'),
  s(26, 'The lion is big.', 'האריה גדול.', 'מי גדול?', 'האריה', ['העכבר', 'הדג', 'הציפור'], 'lion'),
  s(27, 'The mouse is small.', 'העכבר קטן.', 'איך העכבר?', 'קטן', ['גדול', 'מהיר', 'חדש'], 'small'),
  s(28, 'I drink water.', 'אני שותה מים.', 'מה אני שותה?', 'מים', ['חלב', 'מיץ', 'קפה'], 'water'),
  s(29, 'Birds can fly.', 'ציפורים יכולות לעוף.', 'מה ציפורים יכולות לעשות?', 'לעוף', ['לשחות', 'לרוץ', 'לישון'], 'fly'),
  s(30, 'The door is open.', 'הדלת פתוחה.', 'איך הדלת?', 'פתוחה', ['סגורה', 'חדשה', 'קטנה'], 'open'),
  s(31, 'Dan has a dog.', 'לדן יש כלב.', 'מה יש לדן?', 'כלב', ['חתול', 'סוס', 'דג'], 'dog'),
  s(32, 'The frog is green.', 'הצפרדע ירוקה.', 'מה צבע הצפרדע?', 'ירוק', ['אדום', 'לבן', 'שחור'], 'green'),
  s(33, 'I want milk.', 'אני רוצה חלב.', 'מה אני רוצה?', 'חלב', ['מים', 'לחם', 'ביצה'], 'milk'),
  s(34, 'She is a teacher.', 'היא מורה.', 'מה היא?', 'מורה', ['תינוקת', 'חברה', 'אמא'], 'teacher'),
  s(35, 'It is night.', 'זה לילה.', 'מה הזמן ביום?', 'לילה', ['בוקר', 'צהריים', 'חג'], 'night'),
  s(36, 'The cat can sit.', 'החתול יודע לשבת.', 'מה החתול יכול לעשות?', 'לשבת', ['לשיר', 'לשחות', 'לקרוא'], 'sit'),
  s(37, 'The pig is pink.', 'החזיר ורוד.', 'מה צבע החזיר?', 'ורוד', ['שחור', 'כחול', 'צהוב'], 'pink'),
  s(38, 'He can write.', 'הוא יודע לכתוב.', 'מה הוא יכול לעשות?', 'לכתוב', ['לשחות', 'לקפוץ', 'לשיר'], 'write'),
  s(39, 'The bear is brown.', 'הדוב חום.', 'מה צבע הדוב?', 'חום', ['לבן', 'ירוק', 'אדום'], 'brown'),
  s(40, 'I have five books.', 'יש לי חמישה ספרים.', 'כמה ספרים יש לי?', 'חמישה', ['שניים', 'שלושה', 'ארבעה'], 'five'),
  // ---- level 2 additions
  s(41, 'The doctor helps sick people.', 'הרופא עוזר לאנשים חולים.', 'מי עוזר לאנשים חולים?', 'הרופא', ['המורה', 'החקלאי', 'המלך'], 'doctor', 2),
  s(42, 'My brother plays football.', 'אח שלי משחק כדורגל.', 'מי משחק כדורגל?', 'האח שלי', ['האחות שלי', 'אבא שלי', 'המורה'], 'brother', 2),
  s(43, 'It is cold in winter.', 'קר בחורף.', 'מתי קר?', 'בחורף', ['בקיץ', 'באביב', 'בחג'], 'winter', 2),
  s(44, 'The snake is long.', 'הנחש ארוך.', 'איך הנחש?', 'ארוך', ['קצר', 'כבד', 'מתוק'], 'long', 2),
  s(45, 'I put sugar in my tea.', 'אני שם סוכר בתה.', 'מה אני שם בתה?', 'סוכר', ['מלח', 'חמאה', 'גבינה'], 'sugar', 2),
  s(46, 'The river is wide.', 'הנהר רחב.', 'איך הנהר?', 'רחב', ['צר', 'יבש', 'קטן'], 'wide', 2),
  s(47, 'We go to school in the morning.', 'אנחנו הולכים לבית הספר בבוקר.', 'מתי הולכים לבית הספר?', 'בבוקר', ['בערב', 'בלילה', 'אתמול'], 'morning', 2),
  s(48, 'He is washing the car.', 'הוא שוטף את המכונית.', 'מה הוא עושה?', 'שוטף', ['מבשל', 'מצייר', 'בונה'], 'washing', 2),
  s(49, 'The soup is hot.', 'המרק חם.', 'איך המרק?', 'חם', ['קר', 'ריק', 'נקי'], 'hot', 2),
  s(50, 'The snow is white.', 'השלג לבן.', 'מה צבע השלג?', 'לבן', ['סגול', 'ירוק', 'חום'], 'white', 2),
  s(51, 'Mom cooks soup.', 'אמא מבשלת מרק.', 'מה אמא עושה?', 'מבשלת', ['שוטפת', 'מציירת', 'רוקדת'], 'cooks', 2),
  s(52, 'I have twenty books.', 'יש לי עשרים ספרים.', 'כמה ספרים יש לי?', 'עשרים', ['עשר', 'מאה', 'שלושים'], 'twenty', 2),
  // ---- level 3 additions
  s(53, 'The eagle flies over the mountain.', 'הנשר עף מעל ההר.', 'מה עף מעל ההר?', 'נשר', ['דולפין', 'תנין', 'סנאי'], 'eagle', 3),
  s(54, 'The brave pilot landed the plane.', 'הטייס האמיץ נחת עם המטוס.', 'איזה טייס?', 'אמיץ', ['עצלן', 'עצבני', 'חלש'], 'brave', 3),
  s(55, 'Close the window because of the storm.', 'סגור את החלון בגלל הסערה.', 'למה סוגרים את החלון?', 'בגלל הסערה', ['בגלל השלג', 'בגלל החום', 'בגלל הרעש'], 'storm', 3),
  s(56, 'She forgot her wallet at home.', 'היא שכחה את הארנק בבית.', 'מה היא שכחה?', 'ארנק', ['מפתח', 'כובע', 'תיק'], 'wallet', 3),
  s(57, 'My neighbor lent me a ladder.', 'השכן שלי השאיל לי סולם.', 'מי השאיל סולם?', 'השכן', ['האורח', 'הזר', 'הגנב'], 'neighbor', 3),
  s(58, 'This suitcase is too heavy.', 'המזוודה הזאת כבדה מדי.', 'מה הבעיה עם המזוודה?', 'היא כבדה', ['היא קטנה', 'היא ריקה', 'היא ישנה'], 'heavy', 3),
  s(59, 'The desert is dry and hot.', 'המדבר יבש וחם.', 'איך המדבר?', 'יבש וחם', ['רטוב וקר', 'ירוק וקר', 'קטן ורטוב'], 'dry', 3),
  s(60, 'He decided to repair the old chair.', 'הוא החליט לתקן את הכיסא הישן.', 'מה הוא החליט?', 'לתקן', ['לקנות', 'למכור', 'לזרוק'], 'repair', 3),
  s(61, 'Suddenly the lights went out.', 'פתאום האורות כבו.', 'מתי האורות כבו?', 'פתאום', ['תמיד', 'מחר', 'אף פעם'], 'Suddenly', 3),
  s(62, 'The giraffe is the tallest animal.', 'הג׳ירפה היא החיה הגבוהה ביותר.', 'איזו חיה גבוהה ביותר?', 'הג׳ירפה', ['הפיל', 'הגמל', 'האריה'], 'giraffe', 3),
  s(63, 'Please explain the answer to me.', 'בבקשה הסבר לי את התשובה.', 'מה מבקשים?', 'להסביר', ['לשכוח', 'להזמין', 'לתקן'], 'explain', 3),
  s(64, 'We arrived at the beach together.', 'הגענו יחד לחוף.', 'איך הגענו לחוף?', 'יחד', ['לבד', 'באיטיות', 'במהירות'], 'together', 3),
  s(65, 'He whispered a secret.', 'הוא לחש סוד.', 'מה הוא עשה?', 'לחש', ['צעק', 'צחק', 'שאל'], 'whispered', 3),
  s(66, 'The ring is very expensive.', 'הטבעת יקרה מאוד.', 'איך הטבעת?', 'יקרה', ['זולה', 'רכה', 'ישנה'], 'expensive', 3),
];
