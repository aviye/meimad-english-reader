import { PronLesson, g, p } from './types';

export const LETTER_LESSONS: PronLesson[] = [
  {
    id: 'letter-c',
    categoryId: 'letters',
    titleHe: 'האות C: צליל S או צליל K',
    subtitleHe: 'ל-C אין צליל משלה. האות שאחריה מחליטה.',
    sections: [
      {
        headingHe: 'הכלל',
        bodyHe: [
          'האות C לא המציאה צליל משלה. היא שואלת צליל מאות אחרת: או /s/ כמו ב-sun, או /k/ כמו ב-kite.',
          'מי שמחליט הוא האות שבאה מיד אחרי ה-C. אם זו e, i או y, ה-C רכה ונשמעת /s/. בכל מקרה אחר (a, o, u, עיצור, או סוף מילה) ה-C קשה ונשמעת /k/.',
          'דרך קלה לזכור: e, i, y הן "האותיות הרכות". אחריהן ה-C מתרככת.',
        ],
        groups: [
          g('C רכה = /s/ (אחרי e, i, y)', 'city; cent; center; circle; cycle; bicycle; face; nice; place; ice; juice; fancy'),
          g('C קשה = /k/ (אחרי a, o, u, עיצור)', 'cat; cold; cup; camera; candy; clean; cry; picture; scary; cute'),
        ],
        tipHe: 'שים לב שהכלל תלוי רק באות שבאה מיד אחרי ה-C. ב-face אחרי ה-C באה e ולכן היא רכה. ב-fact אחריה באה t ולכן היא קשה.',
      },
      {
        headingHe: 'שתי C באותה מילה',
        bodyHe: ['במילים עם שתי אותיות C כל אחת מתנהגת לפי האות שאחריה. במילה circus ה-C הראשונה (לפני i) רכה, והשנייה (לפני u) קשה. במילה accept ה-cc נשמע /ks/, כי הראשונה קשה והשנייה רכה.'],
        groups: [g('כל C לפי האות שאחריה', 'circus=/ˈsɜːrkəs/, שני הצלילים באותה מילה; accept=/əkˈsept/, נשמע ks; success=/səkˈses/; accident=/ˈæksɪdənt/; cancel=/ˈkænsəl/; concert=/ˈkɑːnsərt/')],
      },
      {
        headingHe: 'צירופים שמשנים את הצליל',
        bodyHe: [
          'ch הוא לרוב /tʃ/ כמו בעברית "צ\'". ck הוא פשוט /k/ בסוף מילה. ובמילים שבאו מיוונית, ch נשמע /k/. ו-ci לפני תנועה נשמע לפעמים /ʃ/.',
        ],
        groups: [
          g('ch = /tʃ/', 'chair; check; teacher; lunch'),
          g('ch = /k/ (מילים מיווניות)', 'school; chemistry; Christmas; echo'),
          g('ck = /k/', 'duck; black; clock; pocket'),
          g('ci / ce לפני תנועה = /ʃ/', 'special; delicious; musician; ocean'),
        ],
      },
    ],
    mistakesHe: [
      'לקרוא "c" תמיד כ"ק". במילים כמו city ו-nice ה-C נשמעת "ס".',
      'לקרוא ch כמו ח. ב-chair זה /tʃ/ ("צ\'").',
      'לשכוח שגם סוף מילה משנה: ב-music ה-C האחרונה קשה, כי אין אחריה e, i או y. אבל ב-nice יש e, ולכן היא רכה.',
    ],
  },
  {
    id: 'letter-g',
    categoryId: 'letters',
    titleHe: 'האות G: רכה (/dʒ/) וקשה (/g/)',
    subtitleHe: 'אותו כלל כמו ב-C, אבל עם חריגים נפוצים שחייבים להכיר.',
    sections: [
      {
        headingHe: 'הכלל והחריגים',
        bodyHe: [
          'G עובדת כמו C. לפני a, o, u או עיצור היא תמיד קשה: /g/ כמו ב-go. לפני e, i, y היא לרוב רכה: /dʒ/ כמו "ג\'" ב-giant.',
          'אבל בניגוד ל-C, הכלל כאן הוא "לרוב". יש הרבה מילים נפוצות מאוד שבהן G לפני e או i נשארת קשה, ועדיף ללמוד אותן בעל פה.',
        ],
        groups: [
          g('G קשה /g/ (לפני a, o, u או עיצור)', 'game; go; green; gold; gum; garden; glad; grow; big; goat'),
          g('G רכה /dʒ/ (לפני e, i, y)', 'giant; gym; page; giraffe; change; energy; magic; orange; danger; gentle'),
          g('חריגים: G קשה אף שאחריה e או i', 'get; girl; give; gift; tiger; begin; together; forget; target; giggle'),
        ],
        tipHe: 'רוב החריגים הם מילים קצרות ויומיומיות: get, give, girl, gift. אם המילה קצרה ושגורה והאות אחרי ה-G היא e או i, כדאי לחשוד שה-G קשה.',
      },
      {
        headingHe: 'dge, gu, gn, ng',
        bodyHe: [
          'dge בסוף מילה תמיד נשמע /dʒ/, וה-d שותקת (judge, bridge). ב-gu ה-u לא נשמעת, והיא שם כדי לשמור על G קשה: guess, guitar. ב-gn בתחילת או בסוף מילה ה-g שותקת: sign, gnome. וב-ng ביחד נשמע צליל אחד חדש, כמו "נ" אחורית, ללא g נפרדת: sing, long.',
        ],
        groups: [
          g('dge = /dʒ/', 'judge; bridge; badge; fridge'),
          g('gu = /g/ (ה-u שותקת)', 'guess; guitar; guide; guard'),
          g('gn = g שותקת', 'sign; design; gnome; foreign'),
          g('ng = צליל אחד /ŋ/', 'sing; long; strong; morning'),
        ],
      },
      {
        headingHe: 'זוגות לניגוד',
        bodyHe: ['שמע את ההבדל בין G קשה לרכה בזוגות דומים:'],
        pairs: [
          p('gear=/gɪr/, קשה', 'jeer=/dʒɪr/, ג\'', 'דומות בכתיבה בערך, שונות בצליל'),
          p('gust=/gʌst/', 'just=/dʒʌst/'),
          p('gem=/dʒem/, רכה', 'get=/get/, קשה', 'שתיהן עם e אחרי ה-g, אבל שני צלילים שונים'),
        ],
      },
    ],
    mistakesHe: [
      'להחיל את הכלל "e, i, y = רכה" בלי חריגים: get, give, girl נשארות קשות.',
      'לקרוא את ה-u ב-guess או guitar. היא שותקת.',
      'לקרוא sing כ-"סינג" עם g ברורה בסוף. זה "סינ" אחורית בלי g.',
    ],
  },
  {
    id: 'letter-y',
    categoryId: 'letters',
    titleHe: 'האות Y בסוף מילה',
    subtitleHe: 'אותה אות, שני צלילים: /aɪ/ או /i/.',
    sections: [
      {
        headingHe: 'מילה של הברה אחת או יותר',
        bodyHe: [
          'כש-Y נמצאת בסוף מילה היא פועלת כתנועה. במילה של הברה אחת היא נשמעת /aɪ/ כמו "אי" ב-my. במילה של שתי הברות או יותר, בדרך כלל היא נשמעת /i/ כמו "י" קצרה ב-happy.',
          'ההבדל מתאים לדגש: ב-happy הדגש על ה-HAP, וה-Y האחרונה חלשה. ב-my אין הברה אחרת, ולכן ה-Y חזקה.',
        ],
        groups: [
          g('הברה אחת = /aɪ/', 'my; fly; cry; try; sky; why'),
          g('שתי הברות או יותר = /i/', 'happy; baby; city; sunny; family; funny; party; lady; candy; story'),
        ],
      },
      {
        headingHe: 'חריג חשוב: דגש על ההברה האחרונה',
        bodyHe: [
          'במילים רבות-הברות שהדגש בהן נופל על ה-Y עצמה (בדרך כלל פעלים, אחרי תחילית) הצליל חוזר ל-/aɪ/: reply, supply, apply, deny, rely.',
          'כלומר, הכלל המדויק הוא: Y מודגשת = /aɪ/, Y לא מודגשת = /i/.',
        ],
        groups: [g('Y מודגשת בסוף = /aɪ/', 'reply; supply; apply; deny; rely; defy')],
      },
      {
        headingHe: 'Y באמצע ובתחילת מילה, ועוד צירופים',
        bodyHe: ['בתחילת מילה Y היא עיצור /j/ כמו "י". באמצע מילה היא נשמעת בדרך כלל /ɪ/. ועם תנועה לפניה היא בונה צירוף אחר:'],
        groups: [
          g('Y בתחילת מילה = /j/', 'yes; yellow; year; young'),
          g('Y באמצע מילה = /ɪ/', 'gym; system; myth; symbol'),
          g('ay = /eɪ/, oy = /ɔɪ/, ey = /i/', 'day; play; boy; toy; key; money; monkey'),
        ],
      },
      {
        headingHe: 'ריבוי וסיומות',
        bodyHe: ['כש-Y אחרי עיצור והמילה הופכת לרבים, Y הופכת ל-ies: baby לרבים babies, fly לרבים flies. אחרי תנועה היא נשארת: boy ו-boys.'],
        groups: [g('Y אחרי עיצור: ies', 'babies; flies; cities; stories')],
      },
    ],
    mistakesHe: [
      'לקרוא happy עם אי בסוף ("האפאי"). הצליל האחרון הוא י קצרה.',
      'לקרוא my כ"מי" או cry כ"קרי". זה /aɪ/.',
      'לשכוח שבמילים כמו reply הדגש בסוף, ולכן הצליל /aɪ/.',
    ],
  },
  {
    id: 'magic-e',
    categoryId: 'letters',
    titleHe: 'Magic E: ה-e השקטה',
    subtitleHe: 'e בסוף מילה לא נשמעת, אבל משנה את התנועה שלפניה.',
    sections: [
      {
        headingHe: 'איך זה עובד',
        bodyHe: [
          'כשיש e בסוף מילה, והיא אחרי תנועה ועיצור אחד, ה-e שותקת. אבל היא "קופצת" מעל העיצור וגורמת לתנועה לומר את השם שלה (תנועה ארוכה).',
          'a נשמעת /eɪ/ ("איי"), i נשמעת /aɪ/ ("אַי"), o נשמעת /oʊ/ ("אוֹ"), u נשמעת /juː/ או /uː/ ("יוּ").',
          'בלי ה-e התנועה קצרה: hat. עם e: hate.',
        ],
        pairs: [
          p('hat', 'hate', 'a קצרה מול /eɪ/'),
          p('kit', 'kite', 'i קצרה מול /aɪ/'),
          p('cap', 'cape'),
          p('pin', 'pine'),
          p('not', 'note', 'o קצרה מול /oʊ/'),
          p('cut', 'cute', 'u קצרה מול /juː/'),
          p('tub', 'tube'),
          p('mad', 'made'),
          p('hop', 'hope'),
          p('plan', 'plane'),
          p('bit', 'bite'),
          p('rob', 'robe'),
        ],
      },
      {
        headingHe: 'עוד דוגמאות',
        bodyHe: ['הכלל עובד גם כשהמילה ארוכה יותר, כל עוד יש עיצור אחד בלבד בין התנועה ל-e:'],
        groups: [
          g('a_e', 'cake; game; name; late; make; snake'),
          g('i_e', 'time; bike; five; smile; white; drive'),
          g('o_e', 'home; stone; phone; nose; those; close'),
          g('u_e', 'flute; rule; huge; June; use; mule'),
          g('e_e (נדיר)', 'these; theme; Pete; complete'),
        ],
        tipHe: 'שני עיצורים בין התנועה ל-e חוסמים את הקסם: ב-hotter או ב-happen התנועה קצרה. בגלל זה מכפילים עיצורים. ראה שיעור "הכפלת עיצור".',
      },
      {
        headingHe: 'חריגים',
        bodyHe: ['יש כמה מילים נפוצות מאוד שה-e בהן שותקת, אבל התנועה נשארת קצרה. את אלה פשוט צריך לזכור:'],
        groups: [
          g('e שותקת, תנועה קצרה', 'have; give; love; come; some; done; gone; one; glove; live=הפועל, נשמע lɪv'),
        ],
      },
    ],
    mistakesHe: [
      'לקרוא את ה-e בסוף מילה (cake ← "קייקי"). היא שותקת.',
      'להחיל את הכלל על have, give, love, come. אלה חריגים.',
      'לשכוח שקסם עובד רק עם עיצור אחד: tape אבל tapping.',
    ],
  },
  {
    id: 'bossy-r',
    categoryId: 'letters',
    titleHe: 'Bossy R: ה-R שמשנה את התנועה',
    subtitleHe: 'כש-r באה אחרי תנועה, היא "שולטת" ומשנה את הצליל.',
    sections: [
      {
        headingHe: 'שלושה צלילים עיקריים',
        bodyHe: [
          'ב-ar, or, ו-er/ir/ur הצליל של התנועה כבר לא רגיל. ה-r "משתלטת" עליו, ושני האותיות נשמעות כצליל אחד.',
          'ar נשמעת /ɑːr/ כמו "אר" פתוחה ב-car. or נשמעת /ɔːr/ כמו "אור" ב-fork. ושלוש האותיות er, ir, ur נשמעות כמעט אותו צליל /ɜːr/, כמו "ר" עם תנועה סתומה, ב-her, bird, turn.',
        ],
        groups: [
          g('ar = /ɑːr/', 'car; star; farm; park; dark; card; garden'),
          g('or = /ɔːr/', 'fork; born; corn; horse; short; sport; morning'),
          g('er / ir / ur = /ɜːr/', 'her; bird; turn; girl; nurse; fern; shirt; burn; teacher'),
        ],
        tipHe: 'ר באנגלית לא גרונית ולא מגולגלת. הלשון מתכופפת לאחור ולא נוגעת בכלום. לכן "car" לא נשמעת כמו "קאר" עם ר עברית חזקה.',
      },
      {
        headingHe: 'W משנה את הכלל',
        bodyHe: ['אחרי w הצליל של ar ושל or מתהפך: war ו-warm נשמעות /ɔːr/ ולא /ɑːr/, ו-word, work ו-world נשמעות /ɜːr/ ולא /ɔːr/.'],
        groups: [
          g('w + ar = /wɔːr/', 'war; warm; wardrobe; towards'),
          g('w + or = /wɜːr/', 'word; work; world; worm; worse'),
        ],
      },
      {
        headingHe: 'R אחרי e בסוף מילה ובצירופים נוספים',
        bodyHe: ['עם e שותקת בסוף וכן בצירופי air ו-ear הצלילים משתנים שוב. הכי מועיל להכיר את המשפחות:'],
        groups: [
          g('are / air / ear = /er/', 'care; share; hair; chair; bear; pear'),
          g('ore / oor / our = /ɔːr/', 'more; store; shore; before; door; four'),
          g('ere / eer / ear = /ɪr/', 'here; beer; hear; near; year; clear'),
          g('ire = /aɪr/', 'fire; tire; wire; hire'),
        ],
      },
    ],
    mistakesHe: [
      'לקרוא את התנועה והאות r בנפרד: bird ← "בֶּ-רד". זה צליל אחד.',
      'לקרוא ר עברית גרונית או מגולגלת.',
      'לקרוא word כ-"ורד" (/ɔːr/). אחרי w זה /ɜːr/.',
    ],
  },
  {
    id: 'word-families',
    categoryId: 'letters',
    titleHe: 'משפחות מילים: זיהוי תבניות',
    subtitleHe: 'ללמוד סיומת אחת ולקרוא עשר מילים.',
    sections: [
      {
        headingHe: 'איך משתמשים בזה',
        bodyHe: [
          'כל מילה בת הברה אחת מורכבת משני חלקים: ההתחלה (onset) והסיומת (rime). ב-night ההתחלה היא n והסיומת היא ight. כשמכירים את הסיומת, מחליפים רק את ההתחלה וקוראים מילה חדשה: n-ight, l-ight, r-ight, f-ight.',
          'משפחות מילים הן מהדרכים המהירות ביותר להגדיל קריאה, כי אנחנו מזהים תבנית ולא קוראים אות אחרי אות. שמע כל משפחה, אמור אותה בקול, ושים לב שכולן מתחרזות.',
        ],
        groups: [
          g('-ight = /aɪt/ (gh שותקת)', 'night; light; right; fight; might; sight; tight; flight; bright'),
          g('-ake = /eɪk/', 'cake; make; take; lake; bake; shake; snake; wake'),
          g('-all = /ɔːl/', 'ball; call; fall; hall; tall; wall; small; mall'),
          g('-ing = /ɪŋ/', 'king; ring; sing; wing; bring; spring; swing; thing'),
          g('-ay = /eɪ/', 'day; play; say; way; stay; gray; today'),
          g('-ain = /eɪn/', 'rain; train; brain; chain; pain; plain'),
        ],
      },
      {
        headingHe: 'משפחות עם תנועה קצרה',
        bodyHe: ['כאן התנועה קצרה, ואחריה עיצור או שניים. אלה הסיומות שהכי שימושיות לקריאה ראשונה:'],
        groups: [
          g('-ell = /el/', 'bell; tell; sell; well; smell; shell'),
          g('-ick = /ɪk/', 'kick; pick; sick; quick; trick; stick'),
          g('-ink = /ɪŋk/', 'drink; think; pink; sink; wink'),
          g('-op = /ɑːp/', 'hop; stop; shop; top; drop; mop'),
          g('-ock = /ɑːk/', 'clock; rock; sock; block; knock'),
          g('-and = /ænd/', 'hand; sand; land; band; stand'),
          g('-ound = /aʊnd/', 'sound; round; found; ground; around'),
        ],
      },
      {
        headingHe: 'ow: שתי משפחות באותו כתיב',
        bodyHe: ['הצירוף ow מופיע בשני צלילים שונים. שים לב ששתי הקבוצות נראות זהות בכתיב ולכן צריך לשמוע ולהכיר את המילים:'],
        groups: [
          g('ow = /oʊ/', 'snow; slow; grow; show; low; blow; throw; yellow'),
          g('ow = /aʊ/', 'cow; how; now; brown; down; town; clown; crown'),
        ],
      },
      {
        headingHe: 'מתחרזות בכתיב שונה',
        bodyHe: ['לא כל החרוזים נכתבים אותו דבר. כדאי לשמוע אותם כקבוצה, כי הצליל זהה והכתיב משתנה:'],
        groups: [
          g('/eɪt/', 'eight; late; wait; great; weight'),
          g('/uː/', 'two; blue; new; who; shoe'),
          g('/oʊ/', 'no; go; know; toe; though'),
          g('/ɔːt/', 'bought; thought; fought; brought; caught'),
        ],
      },
      {
        headingHe: 'משפחות שלא תמיד מתחרזות',
        bodyHe: ['חלק מהסיומות מתנהגות בשני אופנים. אל תסמוך על תבנית אחת בלי לשמוע:'],
        pairs: [
          p('bear=/ber/', 'hear=/hɪr/', 'ear: שני צלילים'),
          p('bread=/bred/', 'bead=/biːd/', 'ead: שני צלילים'),
          p('love=/lʌv/', 'stove=/stoʊv/', 'ove: שלושה צלילים (גם move)'),
          p('cough=/kɔːf/', 'though=/ðoʊ/', 'ough: כמעט כל פעם צליל אחר'),
          p('great=/greɪt/', 'treat=/triːt/', 'eat: אחד חריג'),
        ],
      },
    ],
    mistakesHe: [
      'לקרוא אות אחרי אות במקום לזהות את הסיומת כיחידה.',
      'להניח שכל מילה שנראית דומה גם מתחרזת: love/stove, bear/hear.',
      'לקרוא את ה-gh ב-night כ-"ג" או "ח". היא שותקת.',
    ],
  },
];
