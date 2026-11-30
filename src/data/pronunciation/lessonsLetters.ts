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
          'האות C לא המציאה צליל משלה. היא שואלת צליל מאות אחרת: או "ס" כמו ב-sun, או "ק" כמו ב-kite.',
          'מי שמחליט הוא האות שבאה מיד אחרי ה-C. אם זו e, i או y, ה-C רכה ונשמעת "ס". בכל מקרה אחר (a, o, u, עיצור, או סוף מילה) ה-C קשה ונשמעת "ק".',
          'דרך קלה לזכור: e, i, y הן "האותיות הרכות". אחריהן ה-C מתרככת.',
        ],
        groups: [
          g('C רכה = "ס" (אחרי e, i, y)', 'city; cent; center; circle; cycle; bicycle; face; nice; place; ice; juice; fancy'),
          g('C קשה = "ק" (אחרי a, o, u, עיצור)', 'cat; cold; cup; camera; candy; clean; cry; picture; scary; cute'),
        ],
        tipHe: 'שים לב שהכלל תלוי רק באות שבאה מיד אחרי ה-C. ב-face אחרי ה-C באה e ולכן היא רכה. ב-fact אחריה באה t ולכן היא קשה.',
      },
      {
        headingHe: 'שתי C באותה מילה',
        bodyHe: ['במילים עם שתי אותיות C כל אחת מתנהגת לפי האות שאחריה. במילה circus ה-C הראשונה (לפני i) רכה, והשנייה (לפני u) קשה. במילה accept ה-cc נשמע "קס", כי הראשונה קשה והשנייה רכה.'],
        groups: [g('כל C לפי האות שאחריה', 'circus="סֶרקס", שני הצלילים באותה מילה; accept="אקסֶפט", נשמע ks; success="סקסֶס"; accident="אֶקסידנט"; cancel="קֶנסל"; concert="קָנסרט"')],
      },
      {
        headingHe: 'צירופים שמשנים את הצליל',
        bodyHe: [
          'ch הוא לרוב "צ׳" כמו ב"צ׳יפס". ck הוא פשוט "ק" בסוף מילה. ובמילים שבאו מיוונית, ch נשמע "ק". ו-ci לפני תנועה נשמע לפעמים "ש".',
        ],
        groups: [
          g('ch = "צ׳"', 'chair; check; teacher; lunch'),
          g('ch = "ק" (מילים מיווניות)', 'school; chemistry; Christmas; echo'),
          g('ck = "ק"', 'duck; black; clock; pocket'),
          g('ci / ce לפני תנועה = "ש"', 'special; delicious; musician; ocean'),
        ],
      },
    ],
    mistakesHe: [
      'לקרוא "c" תמיד כ"ק". במילים כמו city ו-nice ה-C נשמעת "ס".',
      'לקרוא ch כמו ח. ב-chair זה "צ׳".',
      'לשכוח שגם סוף מילה משנה: ב-music ה-C האחרונה קשה, כי אין אחריה e, i או y. אבל ב-nice יש e, ולכן היא רכה.',
    ],
  },
  {
    id: 'letter-g',
    categoryId: 'letters',
    titleHe: 'האות G: רכה ("ג׳") וקשה ("ג")',
    subtitleHe: 'אותו כלל כמו ב-C, אבל עם חריגים נפוצים שחייבים להכיר.',
    sections: [
      {
        headingHe: 'הכלל והחריגים',
        bodyHe: [
          'G עובדת כמו C. לפני a, o, u או עיצור היא תמיד קשה: "ג" כמו ב-go. לפני e, i, y היא לרוב רכה: "ג׳" כמו ב-giant.',
          'אבל בניגוד ל-C, הכלל כאן הוא "לרוב". יש הרבה מילים נפוצות מאוד שבהן G לפני e או i נשארת קשה, ועדיף ללמוד אותן בעל פה.',
        ],
        groups: [
          g('G קשה "ג" (לפני a, o, u או עיצור)', 'game; go; green; gold; gum; garden; glad; grow; big; goat'),
          g('G רכה "ג׳" (לפני e, i, y)', 'giant; gym; page; giraffe; change; energy; magic; orange; danger; gentle'),
          g('חריגים: G קשה אף שאחריה e או i', 'get; girl; give; gift; tiger; begin; together; forget; target; giggle'),
        ],
        tipHe: 'רוב החריגים הם מילים קצרות ויומיומיות: get, give, girl, gift. אם המילה קצרה ושגורה והאות אחרי ה-G היא e או i, כדאי לחשוד שה-G קשה.',
      },
      {
        headingHe: 'dge, gu, gn, ng',
        bodyHe: [
          'dge בסוף מילה תמיד נשמע "ג׳", וה-d שותקת (judge, bridge). ב-gu ה-u לא נשמעת, והיא שם כדי לשמור על G קשה: guess, guitar. ב-gn בתחילת או בסוף מילה ה-g שותקת: sign, gnome. וב-ng ביחד נשמע צליל אחד חדש, כמו "נ" אחורית, בלי g נפרדת: sing, long.',
        ],
        groups: [
          g('dge = "ג׳"', 'judge; bridge; badge; fridge'),
          g('gu = "ג" (ה-u שותקת)', 'guess; guitar; guide; guard'),
          g('gn = g שותקת', 'sign; design; gnome; foreign'),
          g('ng = צליל אחד "נ אחורית"', 'sing; long; strong; morning'),
        ],
      },
      {
        headingHe: 'זוגות לניגוד',
        bodyHe: ['שמע את ההבדל בין G קשה לרכה בזוגות דומים:'],
        pairs: [
          p('gear="גִר", קשה', 'jeer="ג׳ִר", ג׳', 'דומות בכתיבה בערך, שונות בצליל'),
          p('gust="גַסט"', 'just="ג׳ַסט"'),
          p('gem="ג׳ֶם", רכה', 'get="גֶט", קשה', 'שתיהן עם e אחרי ה-g, אבל שני צלילים שונים'),
        ],
      },
    ],
    mistakesHe: [
      'להחיל את הכלל "e, i, y = רכה" בלי חריגים: get, give, girl נשארות קשות.',
      'לקרוא את ה-u ב-guess או guitar. היא שותקת.',
      'לקרוא sing כ-"סינג" עם g ברורה בסוף. זה "סי" ואז "נ" אחורית, בלי g.',
    ],
  },
  {
    id: 'letter-y',
    categoryId: 'letters',
    titleHe: 'האות Y בסוף מילה',
    subtitleHe: 'אותה אות, שני צלילים: "אַי" או "אִי".',
    sections: [
      {
        headingHe: 'מילה של הברה אחת או יותר',
        bodyHe: [
          'כש-Y נמצאת בסוף מילה היא פועלת כתנועה. במילה של הברה אחת היא נשמעת "אַי", כמו ב-my. במילה של שתי הברות או יותר, בדרך כלל היא נשמעת "אִי" קצרה, כמו ב-happy.',
          'ההבדל מתאים לדגש: ב-happy הדגש על ה-HAP, וה-Y האחרונה חלשה. ב-my אין הברה אחרת, ולכן ה-Y חזקה.',
        ],
        groups: [
          g('הברה אחת = "אַי"', 'my; fly; cry; try; sky; why'),
          g('שתי הברות או יותר = "אִי"', 'happy; baby; city; sunny; family; funny; party; lady; candy; story'),
        ],
      },
      {
        headingHe: 'חריג חשוב: דגש על ההברה האחרונה',
        bodyHe: [
          'במילים רבות-הברות שהדגש בהן נופל על ה-Y עצמה (בדרך כלל פעלים, אחרי תחילית) הצליל חוזר ל-"אַי": reply, supply, apply, deny, rely.',
          'כלומר, הכלל המדויק הוא: Y מודגשת = "אַי", Y לא מודגשת = "אִי".',
        ],
        groups: [g('Y מודגשת בסוף = "אַי"', 'reply; supply; apply; deny; rely; defy')],
      },
      {
        headingHe: 'Y באמצע ובתחילת מילה, ועוד צירופים',
        bodyHe: ['בתחילת מילה Y היא עיצור, כמו "י" בעברית. באמצע מילה היא נשמעת בדרך כלל "אִ". ועם תנועה לפניה היא בונה צירוף אחר:'],
        groups: [
          g('Y בתחילת מילה = "י"', 'yes; yellow; year; young'),
          g('Y באמצע מילה = "אִ"', 'gym; system; myth; symbol'),
          g('ay = "אֵי", oy = "אוֹי", ey = "אִי"', 'day; play; boy; toy; key; money; monkey'),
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
      'לקרוא my כ"מי" או cry כ"קרי". זה "אַי".',
      'לשכוח שבמילים כמו reply הדגש בסוף, ולכן הצליל "אַי".',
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
          'a נשמעת "אֵי", i נשמעת "אַי", o נשמעת "אוֹ", u נשמעת "יוּ" או "אוּ".',
          'בלי ה-e התנועה קצרה: hat. עם e: hate.',
        ],
        pairs: [
          p('hat', 'hate', 'a קצרה מול "אֵי"'),
          p('kit', 'kite', 'i קצרה מול "אַי"'),
          p('cap', 'cape'),
          p('pin', 'pine'),
          p('not', 'note', 'o קצרה מול "אוֹ"'),
          p('cut', 'cute', 'u קצרה מול "יוּ"'),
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
          g('e שותקת, תנועה קצרה', 'have; give; love; come; some; done; gone; one; glove; live=הפועל, נשמע "ליב"'),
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
          'ar נשמעת "אָר", כמו ב-car. or נשמעת "אוֹר", כמו ב-fork. ושלוש האותיות er, ir, ur נשמעות כמעט אותו צליל "אֶר", כמו "ר" עם תנועה סתומה, ב-her, bird, turn.',
        ],
        groups: [
          g('ar = "אָר"', 'car; star; farm; park; dark; card; garden'),
          g('or = "אוֹר"', 'fork; born; corn; horse; short; sport; morning'),
          g('er / ir / ur = "אֶר"', 'her; bird; turn; girl; nurse; fern; shirt; burn; teacher'),
        ],
        tipHe: 'ר באנגלית לא גרונית ולא מגולגלת. הלשון מתכופפת לאחור ולא נוגעת בכלום. לכן "car" לא נשמעת כמו "קאר" עם ר עברית חזקה.',
      },
      {
        headingHe: 'W משנה את הכלל',
        bodyHe: ['אחרי w הצליל של ar ושל or מתהפך: war ו-warm נשמעות "אוֹר" ולא "אָר", ו-word, work ו-world נשמעות "אֶר" ולא "אוֹר".'],
        groups: [
          g('w + ar = "וואוֹר"', 'war; warm; wardrobe; towards'),
          g('w + or = "וֶר"', 'word; work; world; worm; worse'),
        ],
      },
      {
        headingHe: 'R אחרי e בסוף מילה ובצירופים נוספים',
        bodyHe: ['עם e שותקת בסוף וכן בצירופי air ו-ear הצלילים משתנים שוב. הכי מועיל להכיר את המשפחות:'],
        groups: [
          g('are / air / ear = "אֶר"', 'care; share; hair; chair; bear; pear'),
          g('ore / oor / our = "אוֹר"', 'more; store; shore; before; door; four'),
          g('ere / eer / ear = "אִיר"', 'here; beer; hear; near; year; clear'),
          g('ire = "אַייר"', 'fire; tire; wire; hire'),
        ],
      },
    ],
    mistakesHe: [
      'לקרוא את התנועה והאות r בנפרד: bird ← "בֶּ-רד". זה צליל אחד.',
      'לקרוא ר עברית גרונית או מגולגלת.',
      'לקרוא word כ-"ורד" ("אוֹר"). אחרי w זה "אֶר".',
    ],
  },
  {
    id: 'vowel-teams',
    categoryId: 'letters',
    titleHe: 'צמדי אותיות: oo, au/aw, al, oi/oy, ou/ow, ea',
    subtitleHe: 'שתי אותיות תנועה שביחד נשמעות כצליל אחד.',
    sections: [
      {
        headingHe: 'oo: שני צלילים',
        bodyHe: [
          'הצמד oo נשמע בשתי דרכים. הנפוצה היא ארוכה: "אוּ" כמו ב-moon. השנייה קצרה: "אֻ" כמו ב-book, כמעט כמו "אוּ" שנחתכה באמצע.',
          'אין כלל מושלם, אבל יש עזר: oo לפני k הוא כמעט תמיד קצר (book, look, cook), ובשאר המקרים לרוב ארוך.',
        ],
        groups: [
          g('oo ארוך = "אוּ"', 'moon; food; cool; school; spoon; room; zoo; tooth; pool; roof'),
          g('oo קצר = "אֻ"', 'book; look; good; foot; cook; wood; wool; hook; stood'),
          g('חריגים', 'blood="דָם", נשמע "בְּלָד"; flood="שיטפון", נשמע "פְלָד"; door="דלת", נשמע "דוֹר"; floor="רצפה", נשמע "פלוֹר"'),
        ],
        pairs: [
          p('food', 'good', 'ארוך מול קצר'),
          p('cool', 'cook'),
          p('room', 'wood'),
          p('pool', 'foot'),
          p('moon', 'look'),
        ],
      },
      {
        headingHe: 'au ו-aw: צליל "אוֹ"',
        bodyHe: [
          'שני הצמדים au ו-aw נשמעים אותו דבר: "אוֹ" ארוכה, כמו ב-saw. ההבדל הוא מקום: au נמצא בדרך כלל באמצע מילה או בתחילתה, ו-aw בסוף מילה או לפני n, l, k.',
        ],
        groups: [
          g('au = "אוֹ" (באמצע מילה)', 'haul; cause; sauce; August; launch; because; author; autumn; pause'),
          g('aw = "אוֹ" (בסוף מילה או לפני n, l, k)', 'saw; paw; draw; lawn; yawn; crawl; straw; hawk; dawn; claw'),
        ],
        tipHe: 'כלל קל לזכור: מילה לא נגמרת ב-au באנגלית. בסוף מילה כותבים aw: saw, draw, law.',
      },
      {
        headingHe: 'al: "אוֹל" ולפעמים l שותקת',
        bodyHe: [
          'הצמד al נשמע "אוֹל": all, also, always, salt, bald, small, call. אבל לפני k ה-l שותקת: walk נשמעת "וֹק" ו-talk נשמעת "טוֹק". ובמילים כמו half, calm, palm, ה-l שותקת וה-a נשמעת "אָ".',
        ],
        groups: [
          g('al = "אוֹל"', 'all; also; always; almost; salt; bald; small; call; ball; tall'),
          g('alk = "אוֹק" (l שותקת)', 'walk; talk; chalk; stalk'),
          g('al = "אָ" (l שותקת)', 'half; calf; calm; palm; salmon'),
        ],
      },
      {
        headingHe: 'oi ו-oy: צליל "אוֹי"',
        bodyHe: [
          'oi ו-oy נשמעים אותו דבר: "אוֹי", כמו ב-boy. הכלל דומה ל-au/aw: oi באמצע מילה, oy בסוף מילה או לפני תנועה.',
        ],
        groups: [
          g('oi = "אוֹי" (באמצע מילה)', 'coin; oil; boil; point; noise; voice; join; choice; moist'),
          g('oy = "אוֹי" (בסוף מילה)', 'boy; toy; enjoy; royal; destroy; joy; employ; loyal'),
        ],
      },
      {
        headingHe: 'ou ו-ow',
        bodyHe: [
          'שני הצמדים האלה מבלבלים כי כל אחד נשמע בכמה דרכים. הנפוץ ביותר הוא "אַו" כמו ב-out ו-cow. אבל ow נשמע גם "אוֹ" (snow), ו-ou יכול להיות "אוּ" (soup) או "אֻ" (could) או "אָ" (country).',
          'ב-ow אין כלל. צריך לשמוע ולהכיר: how, now, cow, down נשמעים "אַו", ו-snow, grow, show, low נשמעים "אוֹ".',
        ],
        groups: [
          g('ou = "אַו"', 'out; house; cloud; mouse; sound; mouth; found; shout; round'),
          g('ow = "אַו"', 'cow; now; brown; down; town; clown; flower; powder'),
          g('ow = "אוֹ"', 'snow; grow; show; low; yellow; window; know'),
          g('ou = "אוּ"', 'soup; group; you; through; youth'),
          g('ou = "אֻ" (could, would, should)', 'could; would; should'),
          g('ou = "אָ"', 'country; young; touch; trouble; double'),
        ],
        pairs: [
          p('now', 'know', 'אותו כתיב ow, שני צלילים'),
          p('cow', 'low'),
          p('bow=קידה "באו"', 'bow=פפיון "בּוֹ"'),
        ],
      },
      {
        headingHe: 'ea: שלושה צלילים',
        bodyHe: [
          'הצמד ea הוא הלא-עקבי שבצמדים. רוב הזמן הוא נשמע "אִי" ארוכה, כמו ב-beach. במילים מסוימות הוא נשמע "אֶ" קצרה כמו ב-bread. ובכמה מילים בודדות הוא נשמע "אֵי", כמו ב-great.',
          'שיטה: קרא קודם "אִי". אם זה לא נשמע כמו מילה שאתה מכיר, נסה "אֶ".',
        ],
        groups: [
          g('ea = "אִי" (הנפוץ)', 'beach; eat; sea; team; leaf; mean; dream; clean; seat; speak; teacher'),
          g('ea = "אֶ" (קצר)', 'bread; head; dead; breakfast; weather; heavy; ready; health; sweater'),
          g('ea = "אֵי" (רק שלוש מילים נפוצות)', 'great; break; steak'),
          g('ea לפני r', 'hear=נשמע "היר"; near=נשמע "ניר"; learn=נשמע "לֶרן"; early=נשמע "אֶרלי"; bear=נשמע "בֶּר"; pear=נשמע "פֶּר"'),
        ],
        pairs: [
          p('bead', 'bread', 'ארוך מול קצר'),
          p('seat', 'sweat'),
          p('heat', 'head'),
          p('beat', 'bread'),
          p('speak', 'steak'),
          p('meat', 'meant'),
        ],
      },
    ],
    mistakesHe: [
      'לקרוא כל oo כמו "אוּ". ב-book ו-good הצליל קצר.',
      'לקרוא au או aw כמו "אָו". הצליל הוא "אוֹ": saw היא "סוֹ", לא "סאו".',
      'לקרוא את ה-l ב-walk ו-talk. היא שותקת.',
      'לקרוא ow תמיד "אוֹ" או תמיד "אַו". שמע כל מילה.',
      'לקרוא ea תמיד "אִי". ב-bread, head ו-weather הצליל קצר.',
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
          g('-ight = "אַיט" (gh שותקת)', 'night; light; right; fight; might; sight; tight; flight; bright'),
          g('-ake = "אֵיק"', 'cake; make; take; lake; bake; shake; snake; wake'),
          g('-all = "אוֹל"', 'ball; call; fall; hall; tall; wall; small; mall'),
          g('-ing = "אִנג"', 'king; ring; sing; wing; bring; spring; swing; thing'),
          g('-ay = "אֵי"', 'day; play; say; way; stay; gray; today'),
          g('-ain = "אֵין"', 'rain; train; brain; chain; pain; plain'),
        ],
      },
      {
        headingHe: 'משפחות עם תנועה קצרה',
        bodyHe: ['כאן התנועה קצרה, ואחריה עיצור או שניים. אלה הסיומות שהכי שימושיות לקריאה ראשונה:'],
        groups: [
          g('-ell = "אֶל"', 'bell; tell; sell; well; smell; shell'),
          g('-ick = "אִק"', 'kick; pick; sick; quick; trick; stick'),
          g('-ink = "אִנק"', 'drink; think; pink; sink; wink'),
          g('-op = "אָפּ"', 'hop; stop; shop; top; drop; mop'),
          g('-ock = "אָק"', 'clock; rock; sock; block; knock'),
          g('-and = "אֶנד"', 'hand; sand; land; band; stand'),
          g('-ound = "אַונד"', 'sound; round; found; ground; around'),
        ],
      },
      {
        headingHe: 'ow: שתי משפחות באותו כתיב',
        bodyHe: ['הצירוף ow מופיע בשני צלילים שונים. שים לב ששתי הקבוצות נראות זהות בכתיב ולכן צריך לשמוע ולהכיר את המילים:'],
        groups: [
          g('ow = "אוֹ"', 'snow; slow; grow; show; low; blow; throw; yellow'),
          g('ow = "אַו"', 'cow; how; now; brown; down; town; clown; crown'),
        ],
      },
      {
        headingHe: 'מתחרזות בכתיב שונה',
        bodyHe: ['לא כל החרוזים נכתבים אותו דבר. כדאי לשמוע אותם כקבוצה, כי הצליל זהה והכתיב משתנה:'],
        groups: [
          g('חרוז "אֵייט"', 'eight; late; wait; great; weight'),
          g('חרוז "אוּ"', 'two; blue; new; who; shoe'),
          g('חרוז "אוֹ"', 'no; go; know; toe; though'),
          g('חרוז "אוֹט"', 'bought; thought; fought; brought; caught'),
        ],
      },
      {
        headingHe: 'משפחות שלא תמיד מתחרזות',
        bodyHe: ['חלק מהסיומות מתנהגות בשני אופנים. אל תסמוך על תבנית אחת בלי לשמוע:'],
        pairs: [
          p('bear="בֶּר"', 'hear="היר"', 'ear: שני צלילים'),
          p('bread="ברֶד"', 'bead="ביד"', 'ead: שני צלילים'),
          p('love="לָב"', 'stove="סטוֹב"', 'ove: שלושה צלילים (גם move)'),
          p('cough="קוֹף"', 'though="דוֹ"', 'ough: כמעט כל פעם צליל אחר'),
          p('great="גרייט"', 'treat="טריט"', 'eat: אחד חריג'),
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
