import { PronLesson, g, p } from './types';

export const ADVANCED_LESSONS: PronLesson[] = [
  {
    id: 'silent-letters',
    categoryId: 'advanced',
    titleHe: 'אותיות שותקות: gh ו-ough ועוד',
    subtitleHe: 'gh שותקת או "פ", ו-ough שנקרא בשבע דרכים.',
    sections: [
      {
        headingHe: 'gh: שותקת או "פ"',
        bodyHe: [
          'הצירוף gh הוא מקור לבלבול גדול. ברוב המילים הוא שותק לגמרי: night, high, eight. בכמה מילים נפוצות הוא נשמע "פ": laugh, enough, cough.',
          'כלל עזר: בצירוף igh ה-gh תמיד שותקת וה-i נשמעת "אַי" (night, light, high). כשיש gh אחרי au או ou (laugh, daughter, enough) אין כלל, וצריך לשמוע כל מילה.',
        ],
        groups: [
          g('gh שותקת', 'night; high; eight; light; daughter; neighbor; weigh; sigh'),
          g('gh = "פ"', 'laugh; enough; cough; rough; tough; laughter'),
        ],
      },
      {
        headingHe: 'ough: צירוף אחד, הרבה צלילים',
        bodyHe: ['ough הוא הצירוף הכי לא עקבי באנגלית. אין כלל, וצריך להכיר כל מילה. הנה השימושיים:'],
        groups: [
          g('ough = "אוֹ"', 'though; dough; although'),
          g('ough = "אוּ"', 'through; throughout'),
          g('ough = "אוֹ" (קצר)', 'thought; bought; brought; fought; ought'),
          g('ough = "אָף"', 'enough; rough; tough'),
          g('ough = "אוֹף"', 'cough; trough'),
          g('ough = "אַו"', 'bough; plough'),
          g('ough = "אְ" חלשה', 'thorough; borough'),
        ],
      },
      {
        headingHe: 'עוד אותיות שותקות',
        bodyHe: ['באנגלית יש אותיות שהיו מבוטאות פעם ונשארו בכתיב. הצירופים הבאים חוזרים הרבה, וכדאי לזהות אותם:'],
        groups: [
          g('kn = n (k שותקת)', 'knife; know; knee; knock; knight'),
          g('wr = r (w שותקת)', 'write; wrong; wrap; wrist'),
          g('mb בסוף = m', 'lamb; climb; thumb; comb'),
          g('st / ft לפני en או le = t שותקת', 'listen; castle; whistle; often; fasten'),
          g('h שותקת', 'hour; honest; honor; heir'),
          g('l שותקת לפני k, m, f', 'talk; walk; half; calm; palm'),
          g('אות בודדת', 'island="אַיילנד", s שותקת; answer="אֶנסר", w שותקת; Wednesday="וֶנזדיי", d שותקת; psychology="סייקולוג׳י", p שותקת'),
        ],
      },
    ],
    mistakesHe: [
      'לקרוא gh כ-"ג" או "ח". אין לה צליל בלי f.',
      'לנסות להחיל כלל אחד על ough. כל מילה שונה.',
      'לקרוא את האות השותקת: know ← "קנו". זה "נו".',
    ],
  },
  {
    id: 'syllables',
    categoryId: 'advanced',
    titleHe: 'פירוק להברות',
    subtitleHe: 'איך שוברים מילה ארוכה לחלקים קטנים וקוראים אותה.',
    sections: [
      {
        headingHe: 'מה זו הברה',
        bodyHe: [
          'הברה היא יחידת צליל אחת שיש בה צליל תנועה אחד. מספר ההברות במילה שווה למספר צלילי התנועה, לא לאותיות. e שותקת בסוף מילה לא נחשבת: make היא הברה אחת.',
          'לקרוא מילה ארוכה בלי להיבהל: מצא את התנועות, חלק לפי הכללים למטה, וקרא הברה אחרי הברה.',
        ],
        groups: [
          g('הברה אחת', 'cat; make; night; school'),
          g('שתי הברות', 'window|win·dow; happy|hap·py; table|ta·ble; basket|bas·ket'),
          g('שלוש הברות', 'family|fam·i·ly; banana|ba·na·na; beautiful|beau·ti·ful; computer|com·pu·ter'),
        ],
      },
      {
        headingHe: 'כלל 1: שני עיצורים באמצע',
        bodyHe: ['כשיש שני עיצורים בין שתי תנועות (התבנית נקראת VC/CV), מפרידים ביניהם. התנועה בהברה הראשונה נשארת קצרה.'],
        groups: [
          g('VC/CV', 'rabbit|rab·bit; napkin|nap·kin; pencil|pen·cil; sunset|sun·set; picnic|pic·nic; happen|hap·pen; insect|in·sect; window|win·dow; dinner|din·ner'),
        ],
      },
      {
        headingHe: 'כלל 2: עיצור אחד באמצע',
        bodyHe: [
          'כשיש עיצור אחד בלבד בין שתי תנועות יש שתי אפשרויות, V/CV או VC/V. קודם נסה לחלק לפני העיצור (V/CV). אז התנועה בהברה הראשונה ארוכה (אומרת את שמה): ro·bot, ti·ger.',
          'אם זה לא נשמע כמו מילה אמיתית, חלק אחרי העיצור (VC/V). אז התנועה קצרה: lem·on, cab·in.',
        ],
        groups: [
          g('V/CV (תנועה ארוכה)', 'robot|ro·bot; tiger|ti·ger; baby|ba·by; music|mu·sic; open|o·pen; paper|pa·per; zero|ze·ro; local|lo·cal'),
          g('VC/V (תנועה קצרה)', 'lemon|lem·on; cabin|cab·in; visit|vis·it; seven|sev·en; model|mod·el; panel|pan·el; planet|plan·et; river|riv·er'),
        ],
        tipHe: 'שתי אפשרויות, ובדיקה אחת: קרא כל אפשרות בקול. מה שנשמע כמו מילה שאתה מכיר הוא החלוקה הנכונה.',
      },
      {
        headingHe: 'כלל 3: consonant-le',
        bodyHe: [
          'מילה שנגמרת בעיצור + le מייצרת הברה אחרונה אחת שמורכבת מהעיצור ומ-le: ta·ble, ap·ple. אם לפני העיצור יש עיצור כפול, מחלקים ביניהם: lit·tle. אם אין, העיצור עובר להברה האחרונה: ta·ble.',
        ],
        groups: [
          g('consonant-le', 'table|ta·ble; apple|ap·ple; little|lit·tle; candle|can·dle; purple|pur·ple; bottle|bot·tle; turtle|tur·tle; gentle|gen·tle'),
        ],
      },
      {
        headingHe: 'כלל 4: תחיליות, סיומות ומילים מחוברות',
        bodyHe: [
          'תחיליות וסיומות הן הברות משלהן: un·hap·py, re·play, play·ing, care·ful, hope·less, quick·ly.',
          'סיומת ed היא הברה רק אחרי t ו-d: want·ed, אבל walked היא הברה אחת.',
          'מילים מחוברות מחלקים בין שני החלקים: sun·flow·er, base·ball, note·book.',
          'צירופי אותיות שמייצגים צליל אחד לא מחלקים: ch, sh, th, ck, ph וכן ai, ea, oa, ee, oo: fish·ing, teach·er, moth·er.',
        ],
        groups: [
          g('תחיליות וסיומות', 'unhappy|un·hap·py; replay|re·play; playing|play·ing; careful|care·ful; hopeless|hope·less; quickly|quick·ly; disagree|dis·a·gree'),
          g('מילים מחוברות', 'sunflower|sun·flow·er; baseball|base·ball; notebook|note·book; airport|air·port'),
          g('צירופים שלא מפרידים', 'fishing|fish·ing; teacher|teach·er; mother|moth·er; rainbow|rain·bow; weather|weath·er'),
        ],
      },
    ],
    mistakesHe: [
      'לספור אותיות או תנועות כתובות במקום צלילי תנועה: make היא הברה אחת.',
      'לפצל צירוף כמו sh או th באמצע: fishing הוא fish·ing.',
      'להניח שהחלוקה בקווים במילון שווה תמיד לחלוקת ההגייה. בדרך כלל כן, אבל כאן המטרה היא לקרוא נכון.',
    ],
  },
  {
    id: 'compound-words',
    categoryId: 'advanced',
    titleHe: 'מילים מחוברות',
    subtitleHe: 'שתי מילים שהפכו לאחת, ואיך מזהים ומבטאים אותן.',
    sections: [
      {
        headingHe: 'מזהים את שני החלקים',
        bodyHe: [
          'מילה מחוברת (compound) מורכבת משתי מילים קיימות ומשמעותה לרוב קשורה לשתיהן: note + book = מחברת, sun + flower = חמנייה, air + port = שדה תעופה.',
          'כשנתקלים במילה ארוכה שלא מכירים, חפש בה שתי מילים שאתה מכיר. זו דרך מהירה להבין ולקרוא אותה.',
        ],
        groups: [
          g('מילים שהמשמעות ברורה מהחלקים', 'notebook; sunflower; airport; toothbrush; bedroom; football; homework; rainbow; backpack; birthday'),
          g('מילים שהמשמעות שונה מהחלקים', 'butterfly=לא חמאה ולא זבוב; understand=לא "עומד מתחת"; breakfast=break + fast, לשבור צום; pineapple=לא אורן ולא תפוח'),
        ],
      },
      {
        headingHe: 'איך כותבים: מחובר, מקף או נפרד',
        bodyHe: ['אין כלל אחד. חלק נכתבות כמילה אחת, חלק עם מקף וחלק כשתי מילים נפרדות, ובמילון יש לבדוק:'],
        groups: [
          g('מילה אחת', 'sunshine; classroom; grandmother; bathroom'),
          g('מקף', 'mother-in-law; well-known; check-in'),
          g('שתי מילים', 'ice cream; post office; high school; living room'),
        ],
      },
      {
        headingHe: 'הדגש: על החלק הראשון',
        bodyHe: [
          'במילה מחוברת הדגש נופל בדרך כלל על החלק הראשון: BLACKboard, GREENhouse. בצירוף של תואר ושם עצם הדגש נופל על השני.',
          'לכן greenhouse (חממה) נשמעת אחרת מ-green house (בית ירוק): אפשר להבחין בין שתיהן בעזרת הדגש בלבד.',
        ],
        pairs: [
          p('greenhouse=חממה, דגש על green', 'green house=בית שצבעו ירוק, דגש על house'),
          p('blackboard=לוח', 'black board=לוח שחור כלשהו'),
          p('hotdog=נקניקייה', 'hot dog=כלב חם'),
        ],
      },
    ],
    mistakesHe: [
      'לחתוך את המילה לא נכון: sunshine היא sun + shine, לא sun + sh + ine.',
      'לנחש את המשמעות מהחלקים בלבד: butterfly ו-understand הן חריגות.',
      'לדבר את שני החלקים באותו חוזק, ולא להדגיש את הראשון.',
    ],
  },
  {
    id: 'double-consonant',
    categoryId: 'advanced',
    titleHe: 'הכפלת עיצור',
    subtitleHe: 'hopping מול hoping, dinner מול diner: האות הכפולה משנה את הצליל.',
    sections: [
      {
        headingHe: 'למה מכפילים',
        bodyHe: [
          'כשמוסיפים סיומת שמתחילה בתנועה (ing, ed, er, y) למילה קצרה עם תנועה קצרה, מכפילים את העיצור האחרון כדי לשמור על התנועה קצרה. בלי הכפלה, Magic E היה משנה את הצליל.',
          'hop ← hopping (o קצרה). hope ← hoping (o ארוכה, ה-e נופלת). ההכפלה היא סימן לתנועה קצרה, וחוסר הכפלה הוא סימן לתנועה ארוכה.',
        ],
        pairs: [
          p('hopping', 'hoping', 'קופץ מול מקווה'),
          p('dinner', 'diner', 'ארוחת ערב מול מסעדון'),
          p('tapping', 'taping', 'מקיש מול מדביק'),
          p('later', 'latter', 'מאוחר יותר מול האחרון'),
          p('super', 'supper', 'מעולה מול ארוחת ערב'),
          p('filling', 'filing'),
          p('cutter', 'cuter'),
        ],
      },
      {
        headingHe: 'מתי מכפילים',
        bodyHe: [
          'כלל 1-1-1: מילה בת הברה אחת, עם תנועה אחת, ועיצור אחד בסוף ← מכפילים לפני סיומת שמתחילה בתנועה: stop ← stopped, run ← running, big ← bigger, sit ← sitting.',
          'מילה בת שתי הברות: מכפילים רק אם הדגש על ההברה האחרונה: begin ← beginning, prefer ← preferred. אבל open ← opened, visit ← visited, כי הדגש על הראשונה.',
          'לא מכפילים ב-w, x, y: playing, fixing, snowing. ולא כשיש כבר שני עיצורים בסוף: helping, jumping.',
        ],
        groups: [
          g('מכפילים', 'stopped; running; bigger; sitting; swimming; shopping; beginning; preferred'),
          g('לא מכפילים (דגש על ההברה הראשונה או סוף ב-w, x, y)', 'opened; visited; playing; fixing; snowing; helping'),
          g('מילים עם אותיות כפולות קבועות', 'summer; happy; yellow; letter; apple; butter'),
        ],
      },
      {
        headingHe: 'מילים עם e: מסירים את ה-e',
        bodyHe: ['בפעלים עם Magic E, ה-e נופלת לפני ing: make ← making, write ← writing, hope ← hoping. התנועה נשארת ארוכה, ולכן לא מכפילים. השוואה: writing מול written (הכפלה, i קצרה).'],
        pairs: [p('writing', 'written', 'i ארוכה מול i קצרה')],
      },
    ],
    mistakesHe: [
      'לכתוב runing או stoped. חסרה הכפלה.',
      'לכתוב makeing. ה-e נופלת לפני ing.',
      'להכפיל בסוף w, x, y: playying, fixxing.',
    ],
  },
  {
    id: 'homographs',
    categoryId: 'advanced',
    titleHe: 'Homographs: אותה כתיבה, שני צלילים',
    subtitleHe: 'read, live, record: ההגייה נקבעת לפי ההקשר.',
    sections: [
      {
        headingHe: 'מילים שההגייה שלהן תלויה בהקשר',
        bodyHe: [
          'ב-homograph הכתיב זהה אבל ההגייה והמשמעות שונות. ההקשר, ולרוב סוג המילה (פועל או שם עצם), קובעים.',
          'read נשמעת "ריד" בהווה ו-"רֶד" בעבר. live נשמעת "ליב" כפועל ("לחיות") ו-"לַיב" כתואר ("חי", "בשידור חי"). record היא שם עצם עם דגש על ההברה הראשונה (REcord = תקליט, שיא), ופועל עם דגש על השנייה (reCORD = להקליט).',
        ],
        pairs: [
          p('I read every day.=הווה "ריד"', 'I read that book yesterday.=עבר "רֶד"'),
          p('We live in Haifa.=לחיות "ליב"', 'It is a live concert.=שידור חי "לַיב"'),
          p('Please record the song.=פועל reCORD', 'It is a world record.=שם עצם REcord'),
        ],
      },
      {
        headingHe: 'עוד זוגות נפוצים',
        bodyHe: ['שמע את שתי ההגיות של כל מילה, ונסה להבין מה המשפט מכוון אליו:'],
        pairs: [
          p('A tear ran down her cheek.=דמעה "טִיר"', 'Do not tear the paper.=לקרוע "טֶר"'),
          p('The wind is strong today.=רוח "וִינד"', 'Wind the clock every week.=לכוון "ווַיינד"'),
          p('He is the lead singer.=ראשי "ליד"', 'The pipe is made of lead.=עופרת "לֶד"'),
          p('Please close the door.=לסגור "קלוֹז"', 'She lives close to school.=קרוב "קלוֹס"'),
          p('I use a pen.=פועל "יוּז"', 'What is the use of this?=שם עצם "יוּס"'),
          p('Take a bow.=קידה "באו"', 'She tied a bow.=פפיון "בּוֹ"'),
        ],
        tipHe: 'הערה: ההקראה היא של קול המכשיר, ולפעמים הוא בוחר את ההגייה הלא נכונה. אם אתה שומע משהו שנשמע לא מתאים להקשר, זה כנראה טעות של הקול ולא שלך.',
      },
      {
        headingHe: 'איך מבחינים',
        bodyHe: [
          'שאל קודם: האם המילה כאן פועל או שם עצם או תואר? ואם זה פועל, באיזה זמן? ואז בחר את ההגייה. אם הפועל הוא read והמשפט בעבר, בחר "רֶד". כשיש מילות זמן כמו yesterday, last week או ago זה רמז.',
        ],
      },
    ],
    mistakesHe: [
      'לקרוא read תמיד "ריד", גם כשמדובר בעבר.',
      'לקרוא live תמיד "ליב": ב-live music זו "לַיב".',
      'לשים דגש לא נכון ב-record, present, object.',
    ],
  },
  {
    id: 'contractions',
    categoryId: 'advanced',
    titleHe: 'Contractions: צורות מקוצרות',
    subtitleHe: 'he\'s, they\'re, we\'ll, wouldn\'t, won\'t: איך נכתבות ואיך נשמעות.',
    sections: [
      {
        headingHe: 'הכתיב והצליל',
        bodyHe: [
          'contraction מחברת שתי מילים לאחת ומחליפה אות או יותר באפוסטרוף. בדיבור היומיומי כמעט תמיד משתמשים בצורה המקוצרת.',
          'האפוסטרוף מציין את האות שהושמטה: he is ← he\'s, we will ← we\'ll, would not ← wouldn\'t.',
        ],
        groups: [
          g('עם be', 'I\'m; he\'s; she\'s; it\'s; we\'re; they\'re; you\'re'),
          g('עם will', 'I\'ll; you\'ll; he\'ll; we\'ll; they\'ll'),
          g('עם would / had', 'I\'d; she\'d; they\'d; we\'d'),
          g('עם not', 'don\'t; doesn\'t; isn\'t; wouldn\'t; couldn\'t; shouldn\'t; can\'t; won\'t'),
          g('עם have', 'I\'ve; we\'ve; they\'ve; could\'ve'),
          g('אחר', 'let\'s=let us; who\'s=who is'),
        ],
      },
      {
        headingHe: 'חריגים בצורה',
        bodyHe: ['won\'t היא הצורה המקוצרת של will not, לא של "willn\'t". can\'t היא cannot. ו-\'s יכולה להיות is או has: he\'s tired (is), he\'s gone (has).'],
        pairs: [
          p('will not', 'won\'t'),
          p('cannot', 'can\'t'),
          p('He\'s tired.=is', 'He\'s gone home.=has'),
          p('I\'d like tea.=would', 'I\'d better go.=had'),
        ],
      },
      {
        headingHe: 'ההגייה',
        bodyHe: [
          'ברוב ה-contractions יש בהן הברה אחת: he\'s "היז", they\'re "דֶר" (כמו there), we\'ll "ויל" (כמו wheel), I\'ll "אַייל" (כמו aisle).',
          'כשמצטרף not, ההגייה משתנה: don\'t "דוֹנט", can\'t "קֶנט", wouldn\'t "וּדנט" (שתי הברות).',
          'שים לב לשלושה זוגות שנשמעים אותו דבר ונכתבים אחרת: they\'re / their / there, you\'re / your, it\'s / its.',
        ],
        pairs: [
          p('they\'re=they are', 'there=שם / their=שלהם', 'נשמעים אותו דבר'),
          p('you\'re=you are', 'your=שלך'),
          p('it\'s=it is', 'its=שלו', 'ללא אפוסטרוף: שייכות'),
        ],
      },
    ],
    mistakesHe: [
      'לכתוב its במקום it\'s או הפוך.',
      'לכתוב willn\'t. הצורה היא won\'t.',
      'לבלבל they\'re / their / there. הצליל זהה.',
    ],
  },
  {
    id: 'word-stress',
    categoryId: 'advanced',
    titleHe: 'דגש במילה',
    subtitleHe: 'PREsent לעומת preSENT, PHOto לעומת phoTOgraphy.',
    sections: [
      {
        headingHe: 'ההברה החזקה',
        bodyHe: [
          'בכל מילה בת שתי הברות או יותר יש הברה אחת חזקה: ארוכה, חזקה וגבוהה יותר. שאר ההברות קצרות וחלשות. בטעות בדגש אנגלית נשמעת מוזרה, גם אם כל הצלילים נכונים.',
          'הדגש גם משנה משמעות: אותו כתיב, ושם עצם מול פועל.',
        ],
        pairs: [
          p('PREsent=מתנה', 'preSENT=להציג'),
          p('REcord=תקליט, שיא', 'reCORD=להקליט'),
          p('OBject=חפץ', 'obJECT=להתנגד'),
          p('PROduce=תוצרת חקלאית', 'proDUCE=לייצר'),
          p('INcrease=עלייה', 'inCREASE=לעלות'),
          p('CONtract=חוזה', 'conTRACT=להתכווץ'),
        ],
      },
      {
        headingHe: 'כללי אצבע',
        bodyHe: [
          'בשמות עצם ובתארים בני שתי הברות הדגש לרוב על הראשונה: TAble, MOney, HAPpy. בפעלים בני שתי הברות לרוב על השנייה: beGIN, reLAX, aGREE.',
          'הדגש מתקדם בעקבות סיומת: אחרי -tion, -sion, -ic, -ity הדגש בהברה שלפני הסיומת: eduCAtion, eCOnomic, aBILity. וכשמוסיפים סיומת, הדגש לפעמים זז: PHOto ← phoTOgraphy ← photoGRAPHic.',
        ],
        groups: [
          g('שם עצם או תואר: הדגש ראשון', 'TAble; MOney; HAPpy; DOCtor; WINdow; PICture'),
          g('פועל: הדגש שני', 'beGIN; reLAX; aGREE; deCIDE; enJOY; proTECT'),
          g('לפני tion / sion', 'eduCAtion; inforMAtion; STAtion; deCIsion'),
          g('לפני ic / ity', 'eCOnomic; fanTAStic; aBILity; posSIbility'),
          g('הדגש זז עם הסיומת', 'PHOto; phoTOgraphy; photoGRAPHic; phoTOgrapher'),
        ],
      },
      {
        headingHe: 'מה קורה להברות החלשות',
        bodyHe: ['ההברות שלא מודגשות מתקצרות, והתנועות בהן הופכות לרוב ל-schwa (ראה שיעור נפרד). בגלל זה אתה שומע "בנאנה" ולא "בַּ-נַ-נַ" בכל ההברות.'],
      },
    ],
    mistakesHe: [
      'להדגיש כל הברה באותו חוזק, כמו בעברית.',
      'להשתמש בדגש של שם העצם כשהכוונה לפועל (ולהפך).',
      'לשכוח שמוסיפים סיומת והדגש זז: photograph ו-photography.',
    ],
  },
  {
    id: 'schwa',
    categoryId: 'advanced',
    titleHe: 'Schwa: הצליל הנפוץ ביותר',
    subtitleHe: 'תנועה חלשה וניטרלית בהברה לא מודגשת.',
    sections: [
      {
        headingHe: 'מה זה',
        bodyHe: [
          'schwa הוא צליל תנועה קצר, חלש וניטרלי, כמו "אְ" קצרצרה שכמעט לא שומעים. הוא הצליל הנפוץ ביותר באנגלית, כי כמעט כל תנועה בהברה לא מודגשת הופכת אליו.',
          'הוא יכול להיכתב בכל אות תנועה: a ב-about, e ב-problem, i ב-family, o ב-lemon, u ב-support. לכן אי אפשר לדעת אותו לפי הכתיב, אלא לפי הדגש: כל מה שלא מודגש נוטה להיות schwa.',
        ],
        groups: [
          g('schwa בהברות לא מודגשות', 'about="אבָּאוּט"; banana="בנֶנה"; family="פֶמלי"; problem="פְּרָבלם"; lemon="לֶמן"; support="סְפּוֹרט"; teacher="טיצ׳ר"; today="טוּדֵי"'),
        ],
      },
      {
        headingHe: 'מילות תפקיד נחלשות',
        bodyHe: ['גם מילים קצרות כמו the, a, of, to, and, for מקבלות schwa כשאינן מודגשות. אומרים a cup of tea כ-"אַ קַפּ עֶוּ טי".'],
        groups: [
          g('מילות תפקיד בדיבור טבעי', 'a cup of tea; a lot of people; bread and butter; time to go; for a minute; the end'),
        ],
      },
      {
        headingHe: 'למה זה חשוב',
        bodyHe: [
          'האנגלית מתקצרת סביב ההברות המודגשות, וההברות החלשות מתכווצות ל-schwa או נעלמות. מי שמבטא כל הברה בשלמותה נשמע איטי, וגם מתקשה להבין דוברים מהירים.',
          'הקשב לשיעור הזה בעזרת הקראה: שים לב שבמילה banana רק ההברה האמצעית ארוכה וחזקה, והאחרות קצרות.',
        ],
        groups: [
          g('מילים שמגלות כמה schwa יש', 'computer; tomato; important; animal; hospital; adventure; different; camera; vegetable'),
        ],
      },
    ],
    mistakesHe: [
      'לבטא כל תנועה במלואה: family כ-"פא-מי-לי" במקום "פֶמְלי".',
      'להדגיש כל הברה במילה ארוכה.',
      'לצפות לכתיב קבוע ל-schwa. הוא נכתב בחמש תנועות שונות.',
    ],
  },
  {
    id: 'connected-speech',
    categoryId: 'advanced',
    titleHe: 'Connected speech: דיבור מחובר',
    subtitleHe: 'an apple נשמע a-napple, pick it up נשמע pi-ki-tup.',
    sections: [
      {
        headingHe: 'חיבור עיצור לתנועה',
        bodyHe: [
          'כשמילה נגמרת בעיצור והבאה אחריה מתחילה בתנועה, העיצור "עובר" להתחלת המילה הבאה. an apple נשמע "אַ-נאפל" ולא "אֶן אֶפּל". pick it up נשמע pi-ki-tup (פי-קי-טאפּ).',
          'זו הסיבה שלפעמים קשה לשמוע איפה מילה אחת נגמרת והבאה מתחילה. כדי להבין, חפש את המילים ולא את הצלילים.',
        ],
        groups: [
          g('עיצור + תנועה', 'an apple; pick it up; turn it off; look at it; check it out; take it easy; not at all; put it on'),
        ],
      },
      {
        headingHe: 'צלילי מעבר בין תנועות',
        bodyHe: ['כשמילה נגמרת בתנועה והבאה מתחילה בתנועה, מוסיפים צליל זעיר של מעבר: "י" אחרי צלילים כמו i ו-ay, ו-"W" (כמו "ו" קצרה) אחרי צלילים כמו o ו-u. I am נשמע "אַי-י-אם", go on נשמע "גו-ו-אן".'],
        groups: [
          g('חיבור תנועות', 'I am; she is; go on; do it; so I; two of us'),
        ],
      },
      {
        headingHe: 'צלילים שנבלעים או מתמזגים',
        bodyHe: [
          'בדיבור מהיר צלילים נבלעים: next day נשמע "נֶקס דיי", לא "נקסט". וצלילים מתמזגים: did you נשמע "דִיג׳ו", want to ← wanna, going to ← gonna, got to ← gotta, let me ← lemme.',
          'wanna, gonna ו-gotta הן צורות מדוברות. לא כותבים אותן בכתיבה רשמית, אבל חשוב להכיר אותן כדי להבין סרטים, שירים ושיחות.',
        ],
        groups: [
          g('צלילים נבלעים', 'next day; best friend; last night; old man'),
          g('צורות מדוברות', 'wanna=want to; gonna=going to; gotta=got to; lemme=let me; didja=did you; whaddaya=what do you'),
        ],
      },
    ],
    mistakesHe: [
      'לבטא כל מילה בנפרד, כמו רובוט.',
      'לחפש את גבולות המילים לפי הצלילים. עדיף לחפש מילים מוכרות.',
      'לכתוב gonna או wanna במסמך רשמי.',
    ],
  },
];
