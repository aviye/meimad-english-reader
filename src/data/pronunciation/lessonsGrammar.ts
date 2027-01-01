import { PronLesson, g } from './types';

/**
 * Grammar and structure lessons for the Meimad course.
 * Written for Hebrew speakers preparing for the Meimad entrance exam: short rules,
 * many examples, and a quiz at the end of each lesson. No IPA, Hebrew-letter hints only.
 */
export const GRAMMAR_LESSONS: PronLesson[] = [
  {
    id: 'cap-letters',
    categoryId: 'grammar',
    titleHe: 'אותיות גדולות: מתי באנגלית כותבים אות גדולה',
    subtitleHe: 'אות גדולה היא לא קישוט. היא מסמנת התחלה, שם של דבר מסוים - וזה גם רמז קריאה חשוב.',
    sections: [
      {
        headingHe: 'מתי חייבת לבוא אות גדולה',
        bodyHe: [
          'באנגלית יש חמישה מקרים שבהם האות הראשונה חייבת להיות גדולה. הראשון והפשוט: ראשית משפט. כל משפט מתחיל באות גדולה, וגם המילה שאחרי נקודה.',
          'השני: הכינוי I שפירושו "אני". הוא תמיד גדול, גם באמצע משפט.',
          'השלישי: שמות של אנשים ומקומות. השלישי הזה הוא החשוב ביותר למבחן, כי הוא מסמן לך בעל תפקיד בטקסט.',
          'הרביעי: שמות של ימים, חודשים, שפות ולאומים. החמישי: תארים רשמיים כמו Mr, Mrs, Dr, וגם שמות של ספרים וסרטים.',
        ],
        groups: [
          g('שמות של אנשים ומקומות', 'David; Maya; London; Israel; the Nile; the Dead Sea'),
          g('ימים, חודשים, שפות ולאומים', 'Monday; Friday; January; March; English; Hebrew; Israeli; French'),
          g('תארים ושמות רשמיים', 'Mr Cohen; Dr Levi; the Bible; the Kinneret'),
        ],
        tipHe: 'שם של עם או שפה הוא תמיד גדול: English, Arabic, Russian. גם התואר היוצא מהם: English teacher, Arabic music.',
      },
      {
        headingHe: 'אות גדולה כרמז בקריאה',
        bodyHe: [
          'כשאתה קורא טקסט באנגלית, אות גדולה היא תמרור. היא אומרת: כאן הופיע שם חדש. שמות הם כמעט תמיד הנושא או המקום במשפט, ולכן הם בדיוק מה ששאלות "מי" ו"איפה" מחפשות.',
          'מכאן נובע כלל עבודה חשוב: מילה גדולה שאינך מכיר היא כנראה שם. אין צורך לתרגם אותה. מסמן אותה, ממשיך לקרוא, ומחפש אותה שוב בשאלה.',
          'אות גדולה מסמנת גם גבול בין משפטים. אם אתה מאבד את מקום המשפט, חפש נקודה ואחריה אות גדולה - שם מתחיל המשפט הבא.',
        ],
        groups: [
          g('שמות שמסמנים מי או איפה', 'Nur; the Jordan River; Tel Aviv; Professor Dan'),
        ],
        tipHe: 'בשאלת "מי עשה את זה", חפש בטקסט את השמות הגדולים. בדרך כלל אחד מהם הוא התשובה, והשני הוא מי שקיבל את הפעולה.',
      },
      {
        headingHe: 'מה דווקא לא מקבל אות גדולה',
        bodyHe: [
          'עונות השנה, מקצועות לימוד, שמות כלליים של דברים וכיוונים - כולם קטנים. summer, winter, math, history, city, river, north, south.',
          'האות הגדולה מופיעה רק כשהמילה הופכת לחלק משם רשמי: summer קטן, אבל Summer Camp גדול. history קטן, אבל the History Museum גדול.',
        ],
        groups: [
          g('קטן, אלא אם זה שם רשמי', 'summer; winter; math; history; city; river; north; south'),
        ],
      },
    ],
    mistakesHe: [
      'לכתוב עונות ומקצועות באות גדולה. Summer ו-Math הם קטנים, אלא אם הם חלק משם של מוסד או אירוע.',
      'לשכוח שה-I הוא תמיד גדול, גם באמצע משפט.',
      'לתרגם שם של מקום לא מוכר במקום להמשיך לקרוא. שם הוא תווית, לא מילה שצריך להבין.',
      'לחשוב שכל מילה גדולה היא שם של אדם. גם חודש, שפה ויום מתחילים באות גדולה.',
    ],
    quiz: [
      {
        promptHe: 'איזו מילה במשפט חייבת להיות גדולה?',
        sentenceEn: 'we met danny in london on monday.',
        options: ['we', 'danny', 'met', 'on'],
        correctIndex: 1,
        explanationHe: 'המילה we פותחת את המשפט ולכן גדולה, אבל גם danny (שם של אדם), london (שם של מקום) ו-monday (יום) צריכים להיות גדולים. מבין האפשרויות, danny הוא שם של אדם ולכן הוא חייב אות גדולה.',
      },
      {
        promptHe: 'מהי הצורה הנכונה?',
        sentenceEn: 'I study ___ at school.',
        options: ['english', 'English', 'ENGLISH', 'english.'],
        correctIndex: 1,
        explanationHe: 'שם של שפה נכתב באות גדולה בלבד: English. לא כותבים מילה שלמה באותיות גדולות, ולא משאירים אותה קטנה.',
      },
      {
        promptHe: 'איזו אפשרות כתובה נכון?',
        sentenceEn: '___ is my favourite season.',
        options: ['Summer', 'summer', 'SUMMER', 'Summer.'],
        correctIndex: 1,
        explanationHe: 'עונות השנה הן מילים כלליות ולכן קטנות: summer. האות הגדולה בראש המשפט כבר קיימת בשאלה, ולכן התשובה היא summer באות קטנה.',
      },
      {
        promptHe: 'בטקסט כתוב: "Nur went to the market with her brother." מה לומדים מהאות הגדולה במילה Nur?',
        sentenceEn: 'Nur went to the market.',
        options: ['זו מילה שצריך לתרגם', 'זה שם של אדם', 'זה פועל', 'זה שם של חודש'],
        correctIndex: 1,
        explanationHe: 'מילה באות גדולה שאינה פותחת משפט היא כמעט תמיד שם. Nur הוא שם של אדם, ולכן אין צורך לתרגם אותו - רק לעקוב אחריו.',
      },
      {
        promptHe: 'איזה משפט כתוב נכון?',
        sentenceEn: '',
        options: ['my brother studies math in tel aviv.', 'My brother studies Math in Tel Aviv.', 'My brother studies math in Tel Aviv.', 'my brother studies math in Tel Aviv.'],
        correctIndex: 2,
        explanationHe: 'ראשית המשפט גדולה (My), שם של מקום גדול (Tel Aviv), אבל מקצוע לימוד נשאר קטן (math).',
      },
    ],
  },
  {
    id: 'parts-of-speech',
    categoryId: 'grammar',
    titleHe: 'חלקי הדיבר: ארבע משפחות מילים',
    subtitleHe: 'כל מילה באנגלית שייכת למשפחה אחת. מי שמזהה את המשפחה - מבין את המשפט.',
    sections: [
      {
        headingHe: 'ארבע המשפחות שצריך לזהות',
        bodyHe: [
          'שם עצם (noun) הוא דבר, אדם, מקום או רעיון: teacher, water, city, freedom. הוא יכול לבוא עם a, an, the, ויכול להיות ברבים.',
          'פועל (verb) הוא מה שקורה: go, teach, believe. הוא משתנה לפי זמן - goes, went, will go.',
          'שם תואר (adjective) מתאר שם עצם: a tall teacher, cold water. הוא בא לפני שם העצם או אחרי הפועל be.',
          'תואר הפועל (adverb) מתאר פועל או תואר: he speaks slowly, very cold. הוא עונה על "איך" או "כמה".',
        ],
        groups: [
          g('שמות עצם', 'student; water; city; freedom; children'),
          g('פעלים', 'go; believe; explain; arrive; decide'),
          g('שמות תואר', 'tall; cold; expensive; quiet'),
          g('תוארי פועל', 'slowly; quietly; very; rarely'),
        ],
        tipHe: 'שאלה שעוזרת: מי או מה? = שם עצם. מה קורה? = פועל. איך הוא? = שם תואר. איך עושים? = תואר הפועל.',
      },
      {
        headingHe: 'איך מזהים לפי המקום במשפט',
        bodyHe: [
          'המקום במשפט הוא הרמז החזק ביותר. אחרי a, an או the יבוא שם עצם. אחרי he, she, it, they יבוא פועל. אחרי very יבוא שם תואר או תואר הפועל.',
          'כשמילה מסתיימת ב-ly היא לרוב תואר הפועל: quick - quickly, careful - carefully. אבל שים לב: friendly ו-lovely הן תארים, למרות הסיומת.',
          'כשמילה מסתיימת ב-tion, -ment, -ness או -ity היא כמעט תמיד שם עצם: information, movement, happiness, reality.',
        ],
        groups: [
          g('אחרי the או a יבוא שם עצם', 'the teacher; a city; the information'),
          g('אחרי he או they יבוא פועל', 'he teaches; they arrive; she believes'),
          g('סיומות שמסגירות את המשפחה', 'information; movement; happiness; happily; friendly'),
        ],
      },
      {
        headingHe: 'למה זה עוזר במבחן',
        bodyHe: [
          'בשאלת השלמה, אם חסרה מילה אחרי the, התשובה חייבת להיות שם עצם - גם אם יש אפשרות של פועל שנראית הגיונית. זה מסנן חצי מהאפשרויות בלי להבין את כל המשפט.',
          'בשאלת הבנת הנקרא, זיהוי הפועל נותן לך את הפעולה המרכזית במשפט, וזיהוי שם העצם נותן את מי שעשה אותה. שני אלה הם בדיוק מה ששאלות "מי עשה מה" מחפשות.',
        ],
        groups: [
          g('אותה מילה, שלוש משפחות', 'care; careful; carefully'),
          g('אותו שורש, שני תפקידים', 'teach; teacher'),
        ],
        tipHe: 'לפני שאתה מתרגם את המשפט, סמן בעיפרון: שם עצם אחד, פועל אחד. גם אם לא הבנת כל מילה, יש לך את השלד.',
      },
    ],
    mistakesHe: [
      'לבחור פועל במקום שבו המשפט דורש שם עצם, רק כי המשמעות "מרגישה" נכון.',
      'לחשוב שכל מילה שמסתיימת ב-ly היא תואר הפועל. friendly ו-lovely הן תארים.',
      'לבלבל בין שם תואר לתואר הפועל: quick הוא תואר, quickly הוא תואר הפועל.',
      'לשכוח ששם עצם יכול להיות מופשט: freedom, love, information אינם דבר שאפשר לגעת בו, אבל הם עדיין שמות עצם.',
    ],
    quiz: [
      {
        promptHe: 'איזו מילה היא שם עצם?',
        sentenceEn: '',
        options: ['quickly', 'happiness', 'careful', 'arrive'],
        correctIndex: 1,
        explanationHe: 'happiness מסתיימת ב-ness ולכן היא שם עצם. quickly הוא תואר הפועל, careful הוא שם תואר, ו-arrive הוא פועל.',
      },
      {
        promptHe: 'מה חסר במשפט?',
        sentenceEn: 'He explains the rule very ___.',
        options: ['clear', 'clearly', 'clearer', 'clearest'],
        correctIndex: 1,
        explanationHe: 'אחרי פועל (explains) מתאר תואר הפועל, ולכן clearly. clear הוא שם תואר, ו-clearer ו-clearest הם השוואה ואינם מתאימים כאן בלי מילת השוואה.',
      },
      {
        promptHe: 'איזו מילה היא פועל?',
        sentenceEn: 'The students ___ the new words every day.',
        options: ['information', 'careful', 'review', 'slowly'],
        correctIndex: 2,
        explanationHe: 'אחרי הנושא The students חייב לבוא פועל. review הוא הפועל היחיד בין האפשרויות.',
      },
      {
        promptHe: 'איזו מילה היא שם תואר?',
        sentenceEn: '',
        options: ['movement', 'friendly', 'believe', 'quickly'],
        correctIndex: 1,
        explanationHe: 'friendly מתאר שם עצם (a friendly teacher) ולכן הוא שם תואר, למרות הסיומת ly.',
      },
      {
        promptHe: 'במשפט "The information was useful", מה תפקידה של המילה information?',
        sentenceEn: 'The information was useful.',
        options: ['פועל', 'שם עצם', 'שם תואר', 'תואר הפועל'],
        correctIndex: 1,
        explanationHe: 'information באה אחרי the ולפני הפועל was, ולכן היא שם עצם - גם שאי אפשר לגעת בה.',
      },
    ],
  },
  {
    id: 'dictionary-use',
    categoryId: 'grammar',
    titleHe: 'שימוש במילון: למצוא מילה ולבחור את הפירוש הנכון',
    subtitleHe: 'מילון הוא כלי עבודה. מי שיודע לקרוא ערך שלם - חוסך טעויות.',
    sections: [
      {
        headingHe: 'מה יש בתוך ערך במילון',
        bodyHe: [
          'המילה הראשונה בערך היא צורת הבסיס. אחריה בא חלק הדיבר - n לעצם, v לפועל, adj לתואר. רק אז מגיעים הפירושים, ולעתים קרובות יש כמה, ממוספרים.',
          'המספרים אינם קישוט. פירוש ראשון הוא בדרך כלל הנפוץ, אבל לא תמיד הוא הנכון בטקסט שלפניך. הבחירה נעשית לפי ההקשר: איזה חלק דיבר המשפט דורש, ומה הגיוני בסיפור.',
          'בסוף הערך מופיעים לרוב צירופים - שילובים שבהם המילה מקבלת משמעות אחרת: take care, take place, take off.',
        ],
        groups: [
          g('מילה אחת, כמה פירושים', 'light; bank; book; right'),
        ],
        tipHe: 'כשאתה פותח מילון, קרא קודם את חלק הדיבר. הוא מסנן חצי מהפירושים עוד לפני שקראת אותם.',
      },
      {
        headingHe: 'מילה שלא מופיעה בצורת הבסיס',
        bodyHe: [
          'בטקסט מילים מופיעות בזמן עבר, ברבים או עם סיומת. במילון הן מופיעות בצורה הבסיסית, ולכן צריך להחזיר אותן לשם לפני החיפוש.',
          'פועל בעבר: went חוזר ל-go, wrote ל-write, studied ל-study. שם עצם ברבים: children חוזר ל-child, men ל-man. שם תואר בהשוואה: better חוזר ל-good, biggest ל-big.',
          'כשרואים מילה לא מוכרת, מסירים קודם את הסיומת ואת התחילית, ורק אחר כך מחפשים: unhappiness חוזר ל-happy.',
        ],
        groups: [
          g('מחזירים לצורת הבסיס', 'went; children; better; unhappiness'),
          g('מילים שמתחפשות', 'studies; running; written; largest'),
        ],
      },
      {
        headingHe: 'לבחור פירוש לפי ההקשר',
        bodyHe: [
          'שאלת בחינה קלאסית: מה פירוש המילה בטקסט. התשובה אינה הפירוש הראשון במילון, אלא הפירוש שמתאים למשפט.',
          'דרך עבודה: קרא את המשפט כולו, שאל מה הגיוני כאן, ורק אז בדוק את האפשרויות. אפשרות שתרגומה הנפוץ ביותר אך אינה מסתדרת עם המשפט היא מלכודת.',
        ],
        groups: [
          g('אותה מילה בהקשרים שונים', 'the bank of the river; the bank on the corner'),
        ],
      },
    ],
    mistakesHe: [
      'לבחור את הפירוש הראשון במילון בלי לבדוק את ההקשר.',
      'לחפש במילון מילה בזמן עבר או ברבים ולחשוב שהיא לא קיימת.',
      'להתעלם מחלק הדיבר בערך, ואז לבחור פירוש של פועל כשהמשפט דורש שם עצם.',
      'לתרגם כל מילה בנפרד ולאבד את המשמעות של הצירוף: take place אינו "לקחת מקום" אלא "להתרחש".',
    ],
    quiz: [
      {
        promptHe: 'באיזה ערך במילון תחפש את המילה written?',
        sentenceEn: '',
        options: ['written', 'wrote', 'write', 'writes'],
        correctIndex: 2,
        explanationHe: 'written היא צורת עבר שלישית (past participle) של write, ובמילון מחפשים את צורת הבסיס write.',
      },
      {
        promptHe: 'במשפט "They sat on the bank and watched the water", מה פירוש bank?',
        sentenceEn: 'They sat on the bank and watched the water.',
        options: ['בנק', 'גדה של נהר', 'ספסל', 'מטבע'],
        correctIndex: 1,
        explanationHe: 'ההקשר הוא נהר ומים, ולכן bank כאן היא הגדה. הבנק הכספי הוא הפירוש הנפוץ, אבל הוא לא מסתדר עם המשפט.',
      },
      {
        promptHe: 'באיזה ערך תחפש את המילה children?',
        sentenceEn: '',
        options: ['children', 'childs', 'child', 'childrens'],
        correctIndex: 2,
        explanationHe: 'children היא צורת רבים חריגה של child, ובמילון היא מופיעה תחת child.',
      },
      {
        promptHe: 'במשפט "It took place last summer", מה פירוש הצירוף took place?',
        sentenceEn: 'It took place last summer.',
        options: ['לקח מקום', 'התרחש', 'תפס', 'הזמין'],
        correctIndex: 1,
        explanationHe: 'take place הוא צירוף קבוע שפירושו להתרחש. תרגום מילולי של כל מילה בנפרד נותן תשובה שגויה.',
      },
      {
        promptHe: 'במילון, מה מופיע מיד אחרי המילה הראשונה בערך?',
        sentenceEn: '',
        options: ['הפירוש הנכון לטקסט', 'חלק הדיבר', 'ההקשר במשפט', 'המילה בצורת רבים'],
        correctIndex: 1,
        explanationHe: 'אחרי המילה הראשונה מופיע חלק הדיבר - n, v, adj - ורק אחריו הפירושים. הוא הכלי הראשון לסינון.',
      },
    ],
  },
  {
    id: 'wh-words',
    categoryId: 'grammar',
    titleHe: 'מילות שאלה: מה כל מילה שואלת, ואיך עונים',
    subtitleHe: 'שאלת Wh קובעת איזה סוג תשובה מתאים. מי שמזהה את הסוג - פוסל תשובות שגויות מיד.',
    sections: [
      {
        headingHe: 'שמונת השמות והמשמעות שלהם',
        bodyHe: [
          'what שואל על דבר. which שואל על בחירה מתוך קבוצה. who שואל על אדם, ובעיקר על מי שעשה. whom שואל על האדם שקיבל את הפעולה.',
          'whose שואל על שייכות. when שואל על זמן. where שואל על מקום. why שואל על סיבה, והתשובה תתחיל לרוב ב-because.',
          'how שואל על אופן, ובצירופים הוא משנה משמעות: how many לספירה, how much לכמות שאי אפשר לספור, how often לתדירות.',
        ],
        groups: [
          g('שאלות על דבר, אדם ומקום', 'what; which; who; where'),
          g('שאלות על זמן, סיבה ושייכות', 'when; why; whose; how'),
          g('how בצירופים', 'how many; how much; how often; how long'),
        ],
        tipHe: 'why תמיד מקבל because. when מקבל תאריך או שעה. where מקבל מקום. אם התשובה לא מתאימה לסוג השאלה - היא שגויה, גם אם היא נכונה בטקסט.',
      },
      {
        headingHe: 'איך עונים: התאמה בין השאלה לתשובה',
        bodyHe: [
          'שאלת what מחפשת שם עצם או פעולה. שאלת who מחפשת אדם. שאלת how many מחפשת מספר, ולא אדם או מקום.',
          'שאלת which מניחה שיש אפשרויות מוגדרות, ולכן התשובה תהיה אחת מהן ולא תשובה כללית.',
          'שאלת whose מחפשת בעלים, והתשובה תכלול שם או כינוי שייכות: Maya, her, the teacher.',
        ],
        groups: [
          g('מה כל שאלה מחפשת', 'who asks about a person; when asks about time; how many asks about a number'),
        ],
      },
      {
        headingHe: 'איך מתרגמים שאלה לפני שעונים',
        bodyHe: [
          'שאלה באנגלית בנויה לפי הסדר: מילת שאלה, פועל עזר, נושא, פועל ראשי. when did the class start פירושה: מתי התחילה הכיתה.',
          'אם מתרגמים לפי סדר המילים בלי לשים לב לפועל העזר, מקבלים היפוך. did מסמן עבר, ולכן השאלה על העבר - גם אם הפועל הראשי נראה בהווה.',
          'do ו-does מסמנים הווה, will מסמן עתיד, ו-are/is מסמנים מצב או פעולה מתמשכת.',
        ],
        groups: [
          g('פועל העזר קובע את הזמן', 'do you work; did you work; will you work'),
        ],
        tipHe: 'לפני שמחפשים תשובה בטקסט, תרגם את השאלה לעצמך בעברית במילים פשוטות. חצי מהטעויות קורות בהבנת השאלה, לא בטקסט.',
      },
    ],
    mistakesHe: [
      'לבחור תשובה שנכונה בטקסט אבל עונה על שאלה אחרת. שאלת how many לא נענית בשם של מקום.',
      'לבלבל בין who ל-whom. who הוא מי שעשה, whom הוא מי שקיבל.',
      'לבלבל between how many ל-how much: many לדברים שאפשר לספור, much לכמות בלתי ספירה.',
      'לשכוח ש-why דורש תשובת סיבה, ולהסתפק בתיאור.',
    ],
    quiz: [
      {
        promptHe: 'איזו מילת שאלה מתאימה?',
        sentenceEn: '___ did the lesson start?',
        options: ['When', 'Who', 'Why', 'Which'],
        correctIndex: 0,
        explanationHe: 'התשובה לשאלה תהיה זמן, ולכן when. who שואל על אדם, why על סיבה, which על בחירה.',
      },
      {
        promptHe: 'איזו תשובה מתאימה לשאלה How many students came?',
        sentenceEn: 'How many students came?',
        options: ['At eight o clock', 'Twenty two', 'Because it was raining', 'In the library'],
        correctIndex: 1,
        explanationHe: 'how many מבקש מספר, ורק Twenty two הוא מספר. שאר האפשרויות עונות על זמן, סיבה ומקום.',
      },
      {
        promptHe: 'איזו מילת שאלה מתאימה?',
        sentenceEn: '___ book is on the table?',
        options: ['Who', 'Whose', 'Where', 'When'],
        correctIndex: 1,
        explanationHe: 'השאלה שואלת של מי הספר, כלומר שייכות, ולכן whose.',
      },
      {
        promptHe: 'מה מסמן פועל העזר did בשאלה?',
        sentenceEn: 'Did the family move to Haifa?',
        options: ['הווה', 'עבר', 'עתיד', 'הוראה'],
        correctIndex: 1,
        explanationHe: 'did הוא פועל העזר של העבר הפשוט, ולכן השאלה על העבר - גם אם move נראית כמו הווה.',
      },
      {
        promptHe: 'בטקסט כתוב: "The team practised every evening because the final was near." על איזו שאלה עונה החלק because?',
        sentenceEn: 'They practised because the final was near.',
        options: ['When', 'Who', 'Why', 'How many'],
        correctIndex: 2,
        explanationHe: 'because מציין סיבה, ולכן הוא עונה על שאלת why.',
      },
    ],
  },
  {
    id: 'pronouns',
    categoryId: 'grammar',
    titleHe: 'כינויי גוף: מי עושה, למי, ושל מי',
    subtitleHe: 'חמש משפחות של כינויים. מי שמכיר את הטבלה - לא מתבלבל בין he ל-his.',
    sections: [
      {
        headingHe: 'הטבלה שצריך לזכור',
        bodyHe: [
          'לכל גוף יש חמישה תפקידים. כינוי נושא (I, you, he, she, it, we, they) עומד לפני הפועל ועושה את הפעולה.',
          'כינוי מושא (me, you, him, her, it, us, them) בא אחרי הפועל או אחרי מילת יחס, ומסמן את מי שקיבל את הפעולה.',
          'כינוי שייכות קצר (my, your, his, her, its, our, their) בא לפני שם עצם: my book. כינוי שייכות עצמאי (mine, yours, his, hers, ours, theirs) עומד לבד: this book is mine.',
          'כינוי חוזר (myself, yourself, himself, herself, itself, ourselves, themselves) חוזר לנושא: she taught herself.',
        ],
        groups: [
          g('נושא ומושא', 'I saw him; she called me; they invited us'),
          g('שייכות קצרה', 'my bag; his car; their house'),
          g('שייכות עצמאית', 'it is mine; the choice is yours; the idea was hers'),
          g('כינוי חוזר', 'I taught myself; he hurt himself; they enjoyed themselves'),
        ],
        tipHe: 'אחרי מילת יחס (with, to, for, at) בא כינוי מושא, לא כינוי נושא: with me, for him, at them.',
      },
      {
        headingHe: 'התאמה: הכינוי חייב להתאים למי שהוא מחליף',
        bodyHe: [
          'כשכינוי מחליף שם עצם, הוא חייב להתאים לו במספר ובמין. שם עצם ביחיד שמסומן כדבר מקבל it או its; אדם מקבל he או she לפי המין; קבוצה מקבלת they.',
          'טעות נפוצה היא its מול it is. its הוא שייכות (the dog wagged its tail), ו-it is הוא קיצור של it is (it is cold).',
          'טעות שנייה היא their מול there. their הוא שייכות (their house), there הוא מקום (there is a book).',
        ],
        groups: [
          g('שייכות מול קיצור ומקום', 'its tail; it is cold; their car; there is a book'),
        ],
      },
      {
        headingHe: 'כינוי כקישור בטקסט: למי הוא מתייחס',
        bodyHe: [
          'בטקסטים אקדמיים כינויים משמשים כדי לא לחזור על שם. שאלת reference שואלת: למי או למה הכינוי מתייחס.',
          'כלל עבודה: חזור אחורה במשפט הקודם וחפש את שם העצם האחרון שמתאים במספר ובמין. if הכינוי ברבים - חפש שם עצם ברבים.',
          'לפעמים הכינוי מתייחס לרעיון שלם ולא למילה אחת: this shows that - ה-this מתייחס למשפט שלפניו.',
        ],
        groups: [
          g('הכינוי מחזיר לשם הקודם', 'The students read the text. They discussed it.; My sister lost her keys and looked for them.'),
        ],
        tipHe: 'בשאלת reference, אם יש שני שמות מתאימים, בחר את זה שהכינוי ממשיך אותו מבחינת המשמעות - לא רק מבחינת המספר.',
      },
    ],
    mistakesHe: [
      'להשתמש בכינוי נושא אחרי מילת יחס: with he במקום with him.',
      'לבלבל its עם it is, ואת their עם there.',
      'לחשוב שכינוי ברבים מתייחס תמיד לאנשים. they יכול להתייחס גם לחפצים ולרעיונות.',
      'להחזיר כינוי לשם רחוק מדי בטקסט. הכינוי מתייחס בדרך כלל לשם האחרון שמתאים לו.',
    ],
    quiz: [
      {
        promptHe: 'מהו הכינוי הנכון?',
        sentenceEn: 'The teacher gave the books to ___ .',
        options: ['we', 'us', 'our', 'ours'],
        correctIndex: 1,
        explanationHe: 'אחרי מילת יחס (to) בא כינוי מושא, ולכן us.',
      },
      {
        promptHe: 'מהו הכינוי הנכון?',
        sentenceEn: 'This is not my pen. It is ___ .',
        options: ['her', 'hers', 'she', 'him'],
        correctIndex: 1,
        explanationHe: 'כאן אין שם עצם אחרי הכינוי, ולכן צריך כינוי שייכות עצמאי: hers.',
      },
      {
        promptHe: 'איזה משפט כתוב נכון?',
        sentenceEn: '',
        options: ['The dog wagged it is tail.', 'The dog wagged its tail.', 'The dog wagged it tail.', 'The dog wagged his tail.'],
        correctIndex: 1,
        explanationHe: 'its הוא כינוי השייכות של it, ולכן its tail. it is tail אינו הגיוני, ו-it tail חסר שייכות.',
      },
      {
        promptHe: 'בטקסט: "Maya met her sister at the station. She was waiting for the bus." למי מתייחס She?',
        sentenceEn: 'Maya met her sister at the station. She was waiting for the bus.',
        options: ['Maya', 'her sister', 'the station', 'the bus'],
        correctIndex: 0,
        explanationHe: 'She פותחת את המשפט הבא ולכן היא הנושא החדש - Maya. את sister כבר קיבלנו כמושא במשפט הקודם.',
      },
      {
        promptHe: 'מהו הכינוי הנכון?',
        sentenceEn: 'The children built the model ___ .',
        options: ['himself', 'themselves', 'theirselves', 'itself'],
        correctIndex: 1,
        explanationHe: 'הנושא הוא children ברבים, ולכן הכינוי החוזר הוא themselves. theirselves אינה צורה קיימת באנגלית.',
      },
    ],
  },
  {
    id: 'word-families-meaning',
    categoryId: 'grammar',
    titleHe: 'משפחות מילים: אותה משמעות, תפקיד אחר',
    subtitleHe: 'ממילה אחת אפשר להכיר ארבע. מי שמזהה את המשפחה - לא צריך מילון לכל מילה חדשה.',
    sections: [
      {
        headingHe: 'אותו שורש, ארבעה תפקידים',
        bodyHe: [
          'באנגלית, כמו בעברית, מאותה מילה בסיס נולדות מילים נוספות. הפועל act ("לפעול") מוליד את action ("פעולה"), את active ("פעיל") ואת actively ("באופן פעיל").',
          'הבסיס נושא את המשמעות, והסיומת קובעת את התפקיד במשפט. מי שמזהה את הבסיס, מבין את המשפחה גם אם לא פגש את הצורה המדויקת.',
          'המשפחות האלה חוזרות שוב ושוב במבחני מימ"ד, כי הן בודקות בדיוק את מה שהקורס מבטיח: אוצר מילים פעיל ולא רק מזוהה.',
        ],
        groups: [
          g('act - לפעול', 'act; action; active; actively'),
          g('decide - להחליט', 'decide; decision; decisive'),
          g('care - לדאוג', 'care; careful; carefully; careless'),
          g('create - ליצור', 'create; creation; creative; creator'),
          g('succeed - להצליח', 'succeed; success; successful; successfully'),
        ],
        tipHe: 'כשאתה פוגש מילה לא מוכרת, נסה לחתוך ממנה סיומת מוכרת. אם נשאר בסיס שאתה מזהה - יש לך את המשמעות.',
      },
      {
        headingHe: 'איך מנחשים מילה חדשה ממשפחה מוכרת',
        bodyHe: [
          'קח את המילה decision. חתוך את הסיומת ion ותקבל decis, שמזכיר את decide - להחליט. מכאן decision היא החלטה.',
          'קח את unsuccessful. יש בה שתי שכבות: un (לא) ו-ful (מלא ב). הבסיס הוא success. מכאן: לא מוצלח.',
          'הכלל הזה לא מחליף מילון, אבל הוא חוסך קריאה. במבחן עם שעון, ניחוש מבוסס עדיף על דילוג.',
        ],
        groups: [
          g('מפרקים לחתיכות', 'unbelievable; unsuccessful; disagreement'),
        ],
      },
      {
        headingHe: 'מלכודות: מילים שנראות מהמשפחה ולא',
        bodyHe: [
          'לא כל מה שנראה קרוב הוא באמת קרוב. economic הוא "כלכלי" בהקשר של מדינה, economical הוא "חסכוני". sensible הוא "הגיוני", sensitive הוא "רגיש".',
          'גם historically ו-historic שונים: historic פירושו "היסטורי, חשוב", historical פירושו "הקשור להיסטוריה". במבחן, ההקשר במשפט יכריע.',
        ],
        groups: [
          g('זוגות שמתבלבלים', 'economic; economical; sensible; sensitive; historic; historical'),
        ],
      },
    ],
    mistakesHe: [
      'לחפש במילון כל צורה בנפרד במקום לחזור לבסיס המשותף.',
      'להניח שכל מילה שמתחילה כמו מילה מוכרת שייכת לאותה משפחה. sometimes אינו "זמן מה".',
      'לבלבל בין economic ל-economical, ובין sensible ל-sensitive.',
      'לשכוח שהסיומת משנה את סוג המילה, ואז להציב שם תואר במקום שבו המשפט דורש שם עצם.',
    ],
    quiz: [
      {
        promptHe: 'מהי צורת שם העצם של הפועל decide?',
        sentenceEn: '',
        options: ['decisive', 'decision', 'decidedly', 'deciding'],
        correctIndex: 1,
        explanationHe: 'decision היא שם העצם (החלטה). decisive הוא שם תואר, decidedly תואר הפועל, ו-deciding הוא צורת פועל.',
      },
      {
        promptHe: 'מה פירוש המילה unsuccessful?',
        sentenceEn: '',
        options: ['מוצלח מאוד', 'לא מוצלח', 'הצלחה', 'בהצלחה'],
        correctIndex: 1,
        explanationHe: 'un פירושה לא, והבסיס success הוא הצלחה. יחד: לא מוצלח.',
      },
      {
        promptHe: 'איזו מילה מתאימה למשפט?',
        sentenceEn: 'She answered the question ___ .',
        options: ['care', 'careful', 'carefully', 'careless'],
        correctIndex: 2,
        explanationHe: 'המילה מתארת את הפועל answered, ולכן צריך תואר הפועל: carefully.',
      },
      {
        promptHe: 'איזו מילה היא שם תואר?',
        sentenceEn: '',
        options: ['success', 'succeed', 'successful', 'successfully'],
        correctIndex: 2,
        explanationHe: 'successful מתאר שם עצם (a successful student). success הוא שם עצם, succeed פועל, ו-successfully תואר הפועל.',
      },
      {
        promptHe: 'במשפט "The old car is very economical", מה פירוש economical?',
        sentenceEn: 'The old car is very economical.',
        options: ['כלכלי, של המדינה', 'חסכוני', 'יקר', 'מהיר'],
        correctIndex: 1,
        explanationHe: 'economical פירושה חסכוני, במיוחד כשמדברים על דבר שעולה מעט לתפעול. economic הוא כלכלי במובן של המדינה.',
      },
    ],
  },
  {
    id: 'affixes',
    categoryId: 'grammar',
    titleHe: 'תחיליות וסיומות: לפרק מילה ארוכה',
    subtitleHe: 'תחילית משנה את המשמעות, סיומת משנה את התפקיד. ביחד הן מפרקות כל מילה ארוכה.',
    sections: [
      {
        headingHe: 'תחיליות שהופכות את המשמעות',
        bodyHe: [
          'תחילית באה לפני הבסיס ומשנה את המשמעות. un, in, im, ir, il ו-dis נותנות שלילה: happy - unhappy, possible - impossible, legal - illegal, agree - disagree.',
          're פירושה שוב או מחדש: rewrite, rebuild. pre פירושה לפני: preview, preheat. mis פירושה בטעות: misunderstand, misplace.',
          'over ו-under מסמנות מידה: overcook, underestimate. post פירושה אחרי, ו-anti פירושה נגד.',
        ],
        groups: [
          g('שלילה', 'unhappy; impossible; illegal; disagree; incorrect'),
          g('שוב, לפני, אחרי', 'rewrite; rebuild; preview; preheat; postwar'),
          g('בטעות, יותר מדי, פחות מדי', 'misunderstand; overcook; underestimate'),
        ],
        tipHe: 'כשהמילה מתחילה ב-im, ir או il, בדוק אם הבסיס מתחיל באות דומה: im מול possible, ir מול regular, il מול legal. זה אותו in של שלילה.',
      },
      {
        headingHe: 'סיומות שקובעות את סוג המילה',
        bodyHe: [
          'סיומת מספרת לך איך המילה תתנהג במשפט, עוד לפני שתרגמת אותה.',
          'ly הופכת שם תואר לתואר הפועל: quick - quickly. less ו-ful הופכות שם עצם לשם תואר: hope - hopeless, hopeful. tion, ment, ness ו-ity הופכות פועל או תואר לשם עצם: inform - information, develop - development, happy - happiness.',
          'able ו-ible הופכות פועל לתואר שמשמעותו "אפשרי": read - readable, flex - flexible. er ו-or מסמנות אדם או כלי שעושה את הפעולה: teach - teacher, act - actor.',
        ],
        groups: [
          g('סיומות של שם תואר', 'hopeless; hopeful; readable; flexible'),
          g('סיומות של שם עצם', 'information; development; happiness; reality'),
          g('סיומות של תואר הפועל', 'quickly; carefully; rarely'),
          g('סיומות של אדם או כלי', 'teacher; actor; printer'),
        ],
      },
      {
        headingHe: 'פירוק מילה ארוכה בשתי שניות',
        bodyHe: [
          'קח מילה ארוכה כמו unbelievably. חתוך מן הסוף: ly (תואר הפועל), אחר כך able (אפשרי), אחר כך un (לא). נשאר believe - להאמין.',
          'המשמעות המצטברת: באופן שלא ניתן להאמין לו. לא צריך מילון, ולא צריך לדעת את המילה כיחידה אחת.',
          'בטקסטים אקדמיים המילים הארוכות הן לרוב בדיוק אלה שנושאות את המשמעות המרכזית. הפירוק הוא כלי קריאה, לא רק תרגול דקדוק.',
        ],
        groups: [
          g('מפרקים מן הסוף', 'unbelievably; unreliability; misunderstanding'),
        ],
        tipHe: 'סדר הפירוק: קודם סיומות, אחר כך תחיליות. הסיומת קובעת את התפקיד, והתחילית רק משנה את המשמעות.',
      },
    ],
    mistakesHe: [
      'לפרק מילה לפי אותיות ולא לפי יחידות משמעות, ואז "למצוא" בסיס שלא קיים.',
      'לשכוח ש-im, ir ו-il הן אותה שלילה כמו in.',
      'להתייחס ל-less כאל "פחות". ב-hopeless היא שלילה מוחלטת: בלי תקווה.',
      'להניח שכל מילה שמסתיימת ב-er היא אדם. computer ו-printer אינם אנשים.',
    ],
    quiz: [
      {
        promptHe: 'מה פירושה של המילה impossible?',
        sentenceEn: '',
        options: ['אפשרי מאוד', 'בלתי אפשרי', 'אפשרות', 'בצורה אפשרית'],
        correctIndex: 1,
        explanationHe: 'im היא שלילה, והבסיס possible פירושו אפשרי. יחד: בלתי אפשרי.',
      },
      {
        promptHe: 'איזו מילה היא שם עצם?',
        sentenceEn: '',
        options: ['develop', 'development', 'developing', 'developed'],
        correctIndex: 1,
        explanationHe: 'הסיומת ment הופכת את הפועל develop לשם עצם: development, התפתחות.',
      },
      {
        promptHe: 'מה פירושה של המילה hopeless?',
        sentenceEn: '',
        options: ['מלא תקווה', 'חסר תקווה', 'תקווה קטנה', 'בתקווה'],
        correctIndex: 1,
        explanationHe: 'less פירושה בלי. hopeless הוא חסר תקווה, וההפך הוא hopeful.',
      },
      {
        promptHe: 'איזו מילה מתאימה למשפט?',
        sentenceEn: 'He ___ the instructions and used the wrong button.',
        options: ['understood', 'misunderstood', 'understanding', 'understandable'],
        correctIndex: 1,
        explanationHe: 'mis מציינת טעות. misunderstood פירושו הבין לא נכון, וזה מסתדר עם השימוש בכפתור הלא נכון.',
      },
      {
        promptHe: 'מהי המשמעות של unreliability?',
        sentenceEn: '',
        options: ['אמינות', 'חוסר אמינות', 'אמין', 'באופן אמין'],
        correctIndex: 1,
        explanationHe: 'un (לא) + rely (להסתמך) + able (אפשרי) + ity (שם עצם) = חוסר אמינות.',
      },
    ],
  },
  {
    id: 'verb-be',
    categoryId: 'grammar',
    titleHe: 'הפועל BE: am, is, are, was, were',
    subtitleHe: 'הפועל הנפוץ ביותר באנגלית, וגם זה ששוכחים בו את הצורה הנכונה.',
    sections: [
      {
        headingHe: 'הצורות לפי גוף ולפי זמן',
        bodyHe: [
          'בהווה: I am, you are, he is, she is, it is, we are, they are. בעבר: I was, he was, she was, it was, you were, we were, they were.',
          'בעתיד BE לא משתנה לפי גוף: I will be, they will be, she will be. גם אחרי מודאלים הוא נשאר be: can be, must be, should be.',
          'הצורה be עצמה מופיעה אחרי to ובציווי: to be or not to be, be careful.',
        ],
        groups: [
          g('הווה', 'I am ready; she is here; they are late'),
          g('עבר', 'I was tired; we were early; it was cold'),
          g('עתיד ומודאלים', 'I will be there; it can be hard; you must be careful'),
        ],
        tipHe: 'אם הנושא הוא he, she או it - הצורה היא is בהווה ו-was בעבר. אם הנושא הוא you, we או they - are ו-were.',
      },
      {
        headingHe: 'שלילה ושאלה',
        bodyHe: [
          'בשלילה מוסיפים not אחרי BE: she is not ready, they were not at home. בקיצור: isn isnt, arent, wasnt, werent.',
          'בשאלה BE עובר לפני הנושא: is she ready, were they at home, will he be here. אין צורך בפועל עזר do - BE הוא הפועל.',
          'זו טעות נפוצה מאוד: does she is ready אינה אנגלית. השאלה היא is she ready.',
        ],
        groups: [
          g('שלילה', 'she is not ready; they were not late'),
          g('שאלה', 'is she ready; were they late; will he be here'),
        ],
      },
      {
        headingHe: 'BE כפועל ראשי וכפועל עזר',
        bodyHe: [
          'BE הוא פועל ראשי כשהמשפט אומר מה משהו הוא או איך הוא: she is a teacher, the room is cold.',
          'BE הוא פועל עזר במשפטים ממושכים: she is working now, they were waiting outside. שם הוא לא מתורגם לבד, אלא בונה את הזמן.',
          'בצירוף there is או there are, BE אומר שיש משהו: there is a book on the table, there were many people. ברבים תמיד there are או there were.',
        ],
        groups: [
          g('BE ראשי', 'she is a teacher; the room is cold'),
          g('BE עזר', 'she is working; they were waiting'),
          g('there is ו-there are', 'there is a book; there are many people'),
        ],
        tipHe: 'בעברית אנחנו אומרים "יש לי רעיון". באנגלית זה I have an idea, ולא I am have. BE לא מחליף את HAVE.',
      },
    ],
    mistakesHe: [
      'להשמיט את BE במשפט שמתאר מצב: "she tired" במקום she is tired.',
      'להשתמש ב-do בשאלה של BE: does she is ready במקום is she ready.',
      'לכתוב there is עם שם עצם ברבים: there is many people במקום there are many people.',
      'להתבלבל בין its ל-it is, ובין you are ל-your.',
    ],
    quiz: [
      {
        promptHe: 'מהי הצורה הנכונה?',
        sentenceEn: 'The students ___ in the library yesterday.',
        options: ['was', 'were', 'is', 'are'],
        correctIndex: 1,
        explanationHe: 'הנושא students ברבים והזמן עבר, ולכן were.',
      },
      {
        promptHe: 'מהי הצורה הנכונה?',
        sentenceEn: '___ she at home now?',
        options: ['Does', 'Is', 'Are', 'Do'],
        correctIndex: 1,
        explanationHe: 'בשאלת BE הפועל עובר לפני הנושא, ואין צורך ב-do: is she at home.',
      },
      {
        promptHe: 'איזה משפט כתוב נכון?',
        sentenceEn: '',
        options: ['There is many books here.', 'There are many books here.', 'There have many books here.', 'There be many books here.'],
        correctIndex: 1,
        explanationHe: 'books ברבים, ולכן there are. there is מתאים ליחיד.',
      },
      {
        promptHe: 'מהי הצורה הנכונה?',
        sentenceEn: 'They ___ working when I called.',
        options: ['was', 'were', 'are', 'be'],
        correctIndex: 1,
        explanationHe: 'כאן BE הוא פועל עזר של עבר ממושך. הנושא they ברבים, ולכן were working.',
      },
      {
        promptHe: 'מהי הצורה הנכונה?',
        sentenceEn: 'Next year I ___ eighteen.',
        options: ['am', 'was', 'will be', 'have'],
        correctIndex: 2,
        explanationHe: 'Next year מציין עתיד, ולכן will be. BE בעתיד אינו משתנה לפי גוף.',
      },
    ],
  },
  {
    id: 'verb-have',
    categoryId: 'grammar',
    titleHe: 'הפועל HAVE: בעלות, עזר וחובה',
    subtitleHe: 'have, has, had - ואחר כך גם have to ו-have done. שלושה תפקידים לפועל אחד.',
    sections: [
      {
        headingHe: 'בעלות: have, has, had, will have',
        bodyHe: [
          'have מסמן בעלות או קשר: I have a car, she has two brothers, they had a good time.',
          'ההתאמה לפי גוף: I, you, we, they מקבלים have. he, she, it מקבלים has. בעבר כולם מקבלים had, ובעתיד will have.',
          'בעברית "יש לי" הוא have. זו לא אותה מילה כמו BE, ולכן לא אומרים I am a car.',
        ],
        groups: [
          g('בעלות בהווה', 'I have a plan; she has a sister; they have time'),
          g('בעלות בעבר ובעתיד', 'we had a test; he will have a meeting'),
        ],
        tipHe: 'has היא הצורה של he, she, it בלבד. כל שאר הגופים מקבלים have.',
      },
      {
        headingHe: 'have כפועל עזר: have done',
        bodyHe: [
          'have + צורת עבר שלישית בונה את הזמן המושלם: I have finished, she has eaten, they have left.',
          'הזמן הזה מתאר משהו שהתחיל בעבר וקשור להווה. בדרך כלל הוא מופיע עם since, for, already, yet ו-just.',
          'בדיבור היומיומי נוספה גם הצורה have got: I have got a bike, she has got a dog. המשמעות זהה ל-have.',
        ],
        groups: [
          g('have כעזר', 'I have finished; she has eaten; they have left'),
          g('have got', 'I have got a bike; she has got a dog'),
        ],
      },
      {
        headingHe: 'have to: חובה',
        bodyHe: [
          'have to פירושו חייב: I have to study tonight, she has to work on Friday. בעבר: had to.',
          'בשלילה המשמעות משתנה: do not have to פירושו לא חייב, ואילו must not פירושו אסור. ההבדל הזה נשאל בבחינות.',
          'בשאלה: do you have to work, does she have to come. כאן דווקא משתמשים ב-do, כי have to מתנהג כמו פועל רגיל.',
        ],
        groups: [
          g('חובה', 'I have to study; she has to work; we had to leave'),
          g('לא חייב', 'you do not have to come; she does not have to pay'),
        ],
        tipHe: 'do not have to = אין חובה. must not = אסור. שני משפטים שנראים דומים ומשמעותם הפוכה.',
      },
    ],
    mistakesHe: [
      'להשתמש ב-has עם I או they: I has, they has.',
      'לבלבל בין have ל-BE: "I am a car" במקום I have a car.',
      'לחשוב ש-do not have to ו-must not אומרים אותו דבר. הראשון הוא רשות, השני איסור.',
      'לשכוח ש-have כפועל עזר דורש צורת עבר שלישית: I have went במקום I have gone.',
    ],
    quiz: [
      {
        promptHe: 'מהי הצורה הנכונה?',
        sentenceEn: 'She ___ two brothers.',
        options: ['have', 'has', 'is', 'are'],
        correctIndex: 1,
        explanationHe: 'הנושא she מקבל has. הצורה have מתאימה ל-I, you, we, they.',
      },
      {
        promptHe: 'מהי הצורה הנכונה?',
        sentenceEn: 'They ___ already finished the project.',
        options: ['has', 'have', 'is', 'was'],
        correctIndex: 1,
        explanationHe: 'הנושא they מקבל have, וכאן have הוא פועל עזר של הזמן המושלם.',
      },
      {
        promptHe: 'מה פירוש המשפט You do not have to come?',
        sentenceEn: 'You do not have to come.',
        options: ['אתה אסור לבוא', 'אתה לא חייב לבוא', 'אתה חייב לבוא', 'אתה כבר באת'],
        correctIndex: 1,
        explanationHe: 'do not have to פירושו אין חובה. האיסור הוא must not.',
      },
      {
        promptHe: 'מהי הצורה הנכונה?',
        sentenceEn: 'I ___ to work late yesterday.',
        options: ['have', 'has', 'had', 'having'],
        correctIndex: 2,
        explanationHe: 'yesterday מציין עבר, ולכן had to.',
      },
      {
        promptHe: 'מהי הצורה הנכונה?',
        sentenceEn: 'She ___ gone home.',
        options: ['have', 'has', 'is', 'had been'],
        correctIndex: 1,
        explanationHe: 'הנושא she מקבל has, ואחריו צורת עבר שלישית: has gone.',
      },
    ],
  },
  {
    id: 'tenses',
    categoryId: 'grammar',
    titleHe: 'ארבעת הזמנים שמכסים את המבחן',
    subtitleHe: 'הווה פשוט, הווה ממושך, עבר פשוט ועתיד. ארבע צורות, ומילות רמז שמסגירות אותן.',
    sections: [
      {
        headingHe: 'הצורה של כל זמן',
        bodyHe: [
          'הווה פשוט: הפועל בצורת הבסיס, ועם he, she, it מוסיפים s. I work, she works. הוא מתאר הרגל, עובדה או לוח זמנים.',
          'הווה ממושך: am, is או are ועוד פועל עם ing. I am working, they are studying. הוא מתאר משהו שקורה עכשיו.',
          'עבר פשוט: פועל בצורת עבר, זהה לכל הגופים. I worked, she went. הוא מתאר פעולה שהסתיימה.',
          'עתיד: will ועוד צורת בסיס, או am, is, are ועוד going to. I will call, she is going to travel.',
        ],
        groups: [
          g('הווה פשוט', 'I work here; she works here; they work here'),
          g('הווה ממושך', 'I am working; she is working; they are working'),
          g('עבר פשוט', 'I worked; she worked; they worked'),
          g('עתיד', 'I will call; she will call; they will call'),
        ],
        tipHe: 'בכל זמן, רק הווה פשוט מוסיף s ל-he, she, it. בשאר הזמנים הצורה זהה לכל הגופים.',
      },
      {
        headingHe: 'מילות הרמז שמסגירות את הזמן',
        bodyHe: [
          'every day, usually, often ו-never מסמנות הווה פשוט. now, at the moment ו-look מסמנות הווה ממושך.',
          'yesterday, last week, in 2019 ו-ago מסמנות עבר פשוט. tomorrow, next month ו-in the future מסמנות עתיד.',
          'בשאלות השלמה, מילת הרמז היא לרוב כל מה שצריך כדי לפסול שלוש אפשרויות. קרא אותה קודם, ורק אחר כך את הפועל.',
        ],
        groups: [
          g('רמזי הווה פשוט', 'every day; usually; often; never'),
          g('רמזי הווה ממושך', 'now; at the moment; look'),
          g('רמזי עבר ועתיד', 'yesterday; last week; two years ago; tomorrow; next month'),
        ],
      },
      {
        headingHe: 'שלילה ושאלה בכל זמן',
        bodyHe: [
          'בהווה פשוט ובבעבר פשוט משתמשים ב-do, does ו-did. השלילה: I do not work, she does not work, they did not work. בשאלה: do you work, does she work, did they work.',
          'בהווה ממושך ובצורת will לא צריך עזר, כי BE או will כבר עומדים שם: she is not working, is she working, they will not come, will they come.',
          'אחרי does ו-did הפועל חוזר לצורת הבסיס: she does not works אינה אנגלית, אלא she does not work.',
        ],
        groups: [
          g('שלילה', 'I do not work; she does not work; they did not work'),
          g('שאלה', 'do you work; does she work; did they work'),
        ],
        tipHe: 'כל מה שאחרי does או did חוזר לבסיס. ה-s וה-ed כבר נמצאים בעזר, ולכן לא מופיעים פעמיים.',
      },
    ],
    mistakesHe: [
      'להוסיף s לפועל אחרי does: she does not works במקום she does not work.',
      'להשתמש בהווה פשוט עם now או at the moment במקום בהווה ממושך.',
      'לשכוח את ה-ing בהווה ממושך: she is work במקום she is working.',
      'לערבב עבר פשוט עם will באותו משפט: yesterday I will go.',
    ],
    quiz: [
      {
        promptHe: 'מהי הצורה הנכונה?',
        sentenceEn: 'She ___ to work every morning.',
        options: ['walk', 'walks', 'walking', 'walked'],
        correctIndex: 1,
        explanationHe: 'every morning מסמן הווה פשוט, והנושא she דורש s: walks.',
      },
      {
        promptHe: 'מהי הצורה הנכונה?',
        sentenceEn: 'Look! The children ___ in the yard.',
        options: ['play', 'plays', 'are playing', 'played'],
        correctIndex: 2,
        explanationHe: 'Look! מסמן משהו שקורה עכשיו, ולכן הווה ממושך: are playing.',
      },
      {
        promptHe: 'מהי הצורה הנכונה?',
        sentenceEn: 'We ___ the museum two days ago.',
        options: ['visit', 'visits', 'visited', 'will visit'],
        correctIndex: 2,
        explanationHe: 'two days ago מסמן עבר, ולכן עבר פשוט: visited.',
      },
      {
        promptHe: 'מהי הצורה הנכונה?',
        sentenceEn: 'He ___ not understand the question.',
        options: ['do', 'does', 'is', 'did'],
        correctIndex: 1,
        explanationHe: 'המשפט בהווה, הנושא he, והפועל understand בצורת בסיס - ולכן does not understand.',
      },
      {
        promptHe: 'מהי הצורה הנכונה?',
        sentenceEn: 'Tomorrow we ___ the results.',
        options: ['received', 'receive', 'will receive', 'are receive'],
        correctIndex: 2,
        explanationHe: 'Tomorrow מסמן עתיד, ולכן will receive.',
      },
    ],
  },
  {
    id: 'connectors',
    categoryId: 'grammar',
    titleHe: 'מילות קישור: איך משפט אחד מחזיק את השני',
    subtitleHe: 'קישור מספר לך מה היחס בין שני החלקים: תוספת, ניגוד, סיבה או תוצאה.',
    sections: [
      {
        headingHe: 'ארבע משפחות של קישור',
        bodyHe: [
          'קישור תוספת מוסיף מידע: and, also, in addition, moreover. הקישור אומר: מה שבא עכשיו ממשיך את מה שהיה.',
          'קישור ניגוד מכניס הפתעה: but, however, although, even though, on the other hand. הוא אומר: עכשיו יבוא משהו שמתנגד למה שחשבנו.',
          'קישור סיבה ותוצאה מסביר למה: because, since, as, so, therefore, that is why. because נותן את הסיבה, so נותן את התוצאה - והם לא אותו דבר.',
          'קישור סדר מארגן את הטקסט: first, then, after that, finally, before, while. הוא עוזר לעקוב אחרי רצף האירועים בטקסט ארוך.',
        ],
        groups: [
          g('תוספת', 'and; also; in addition; moreover'),
          g('ניגוד', 'but; however; although; even though'),
          g('סיבה ותוצאה', 'because; since; so; therefore'),
          g('סדר בזמן', 'first; then; after that; finally'),
        ],
        tipHe: 'כשאתה פוגש although או however, דע שהמשך המשפט הולך לסתור את מה שקראת עד כה. זה מכין אותך להבנת הנקרא, לא רק לדקדוק.',
      },
      {
        headingHe: 'איפה כל קישור יושב במשפט',
        bodyHe: [
          'because, since, although ו-even though פותחים משפטון וצריכים להמשיך עם נושא ופועל: because it was raining, we stayed home.',
          'so, therefore ו-however באים בדרך כלל בין שני משפטים, אחרי פסיק: it was raining, so we stayed home.',
          'but ו-and מחברים שני חלקים שווים, ולכן הם יכולים לשבת באמצע בלי פסיק כשהמשפטים קצרים: I called and he answered.',
        ],
        groups: [
          g('פותחים משפטון', 'because it was late; although she was tired'),
          g('מחברים בין משפטים', 'it was raining so we stayed; she was tired but she came'),
        ],
      },
      {
        headingHe: 'שתי טעויות שחוזרות בכל בחינה',
        bodyHe: [
          'לא מכפילים קישור. although כבר נותן ניגוד, ולכן לא מוסיפים גם but: although it was cold, we went out - בלי but.',
          'לא מחליפים בין because ל-so. because מסביר את הסיבה, so מציג את התוצאה. אותו מצב בדיוק, שני כיוונים הפוכים.',
        ],
        groups: [
          g('ניגוד אחד בלבד', 'although it was cold we went out; even though she was tired she finished'),
          g('סיבה מול תוצאה', 'we stayed because it rained; it rained so we stayed'),
        ],
        tipHe: 'בשאלת השלמה, בדוק מה בא לפני הקישור ומה אחריו. אם החלק השני סותר את הראשון - הקישור הוא ניגוד.',
      },
    ],
    mistakesHe: [
      'להוסיף but אחרי although באותו משפט.',
      'לבלבל בין because ל-so ולהפוך את כיוון הסיבה והתוצאה.',
      'לחשוב ש-however מתחבר עם פסיק בלבד כמו but. however פותח משפט חדש או בא אחרי נקודה-פסיק.',
      'להתעלם מקישור הניגוד ולקרוא את שני החלקים כאילו הם ממשיכים זה את זה.',
    ],
    quiz: [
      {
        promptHe: 'איזו מילת קישור מתאימה?',
        sentenceEn: 'It was raining, ___ we stayed at home.',
        options: ['because', 'so', 'although', 'or'],
        correctIndex: 1,
        explanationHe: 'הגשם הוא הסיבה והשהייה בבית היא התוצאה, ולכן so. because היה הופך את הכיוון.',
      },
      {
        promptHe: 'איזו מילת קישור מתאימה?',
        sentenceEn: '___ she was very tired, she finished the whole project.',
        options: ['Because', 'Although', 'So', 'Therefore'],
        correctIndex: 1,
        explanationHe: 'יש ניגוד בין העייפות לבין סיום הפרויקט, ולכן Although.',
      },
      {
        promptHe: 'מה תפקיד המילה however במשפט?',
        sentenceEn: 'The room was small. However, it was very comfortable.',
        options: ['הוספת מידע', 'ניגוד', 'סיבתיות', 'סדר בזמן'],
        correctIndex: 1,
        explanationHe: 'however מכניס ניגוד: החדר קטן, אבל נוח. הוא לא מוסיף מידע ולא מסביר סיבה.',
      },
      {
        promptHe: 'איזה משפט כתוב נכון?',
        sentenceEn: '',
        options: ['Although it was late, but we kept working.', 'Although it was late, we kept working.', 'Although it was late, so we kept working.', 'Because it was late, although we kept working.'],
        correctIndex: 1,
        explanationHe: 'although אינו דורש but ואינו מתחבר עם so. משפט עם קישור ניגוד אחד בלבד.',
      },
      {
        promptHe: 'איזו מילת קישור מתאימה לפתיחת רצף?',
        sentenceEn: '___ , wash the vegetables. Then cut them into small pieces.',
        options: ['Finally', 'First', 'However', 'Because'],
        correctIndex: 1,
        explanationHe: 'המשך הקטע מתאר שלב שאחרי השלב הראשון, ולכן first. finally היה מתאים לשלב האחרון.',
      },
    ],
  },
  {
    id: 'reference',
    categoryId: 'grammar',
    titleHe: 'התייחסות בטקסט: למה הכינוי מצביע',
    subtitleHe: 'שאלת reference שואלת למי או למה חוזרת מילה. יש שיטה פשוטה למצוא את התשובה.',
    sections: [
      {
        headingHe: 'מי חוזר למי',
        bodyHe: [
          'בטקסט אנגלי לא חוזרים על שם עצם שוב ושוב. במקומו בא כינוי, או מילת הצבעה כמו this, that, these, those.',
          'המילה החדשה מצביעה אחורה, כמעט תמיד לשם העצם האחרון שמתאים לה במספר ובמין. ברבים מחפשים שם עצם ברבים, וביחיד - ביחיד.',
          'לפעמים ההתייחסות היא לרעיון שלם ולא למילה: this shows that, this is why. שם ה-this מתייחס למשפט שלפניו, לא למילה בודדת.',
        ],
        groups: [
          g('כינוי חוזר לשם הקודם', 'The children opened the box. They were excited.; The dog buried the bone and later looked for it.'),
          g('מילת הצבעה חוזרת לרעיון', 'The team practised every day. This helped them win.; The road was closed. That is why we were late.'),
        ],
        tipHe: 'כשאתה עונה על שאלת reference, אל תבחר את השם הראשון בטקסט. בחר את זה שהכינוי ממשיך אותו מבחינת המשמעות.',
      },
      {
        headingHe: 'מילים שמסמנות התייחסות',
        bodyHe: [
          'the former מצביע על הראשון מבין שניים שהוזכרו, ו-the latter על השני. כשמופיעים שני שמות במשפט אחד, אלה בדיוק הכלים לחזור אליהם.',
          'one ו-ones מחליפים שם עצם כדי לא לחזור עליו: I prefer the red shirt to the blue one. ה-one הוא ה-shirt.',
          'such מצביע על סוג שכבר תואר: such behaviour - התנהגות כמו זו שתוארה קודם.',
        ],
        groups: [
          g('הראשון והשני', 'the former; the latter'),
          g('מחליפים שם עצם', 'the blue one; the old ones; the new ones'),
          g('מילות הצבעה', 'this; that; these; those'),
        ],
      },
      {
        headingHe: 'איך פותרים שאלת reference בשלושה שלבים',
        bodyHe: [
          'מצאו את הכינוי במשפט ששאלו עליו. זה שלב אחד, וקל.',
          'חזרו אחורה לחפש שם עצם שמתאים במספר ובמין. אם יש כמה, בחר את זה שהמשפט ממשיך לדבר עליו.',
          'בדקו שהתשובה מסתדרת עם כל המשפט. אם ההחלפה יוצרת משפט לא הגיוני, בחרתם את השם הלא נכון.',
        ],
        groups: [
          g('בודקים החלפה', 'Maya met Dana at the station. She was waiting for a bus.; The farmers watered the trees because they were dry.'),
        ],
        tipHe: 'בטקסטים עם שני אנשים, שם האדם שמופיע שני במשפט הקודם הוא בדרך כלל זה שהכינוי ממשיך, כי הוא הנושא החדש.',
      },
    ],
    mistakesHe: [
      'לבחור את השם הראשון בטקסט בלי לבדוק את המשמעות.',
      'להתעלם מהמספר: כינוי ברבים לא יכול לחזור לשם עצם ביחיד.',
      'לחשוב ש-this תמיד חוזר למילה האחרונה. לפעמים הוא חוזר לרעיון שלם במשפט.',
      'לבלבל בין the former ל-the latter.',
    ],
    quiz: [
      {
        promptHe: 'למי מתייחס הכינוי They?',
        sentenceEn: 'The students borrowed the new books. They read them all week.',
        options: ['הספרים', 'התלמידים', 'השבוע', 'המורים'],
        correctIndex: 1,
        explanationHe: 'They הוא כינוי נושא ברבים, והנושא של המשפט הקודם הוא The students. הספרים הם המושא (them).',
      },
      {
        promptHe: 'למה מתייחס ה-This?',
        sentenceEn: 'The village planted trees along the main road. This reduced the summer heat.',
        options: ['הכביש', 'שתילת העצים', 'הקיץ', 'הכפר'],
        correctIndex: 1,
        explanationHe: 'This מתייחס לרעיון של המשפט הקודם - שתילת העצים - וזה מה שהפחית את החום.',
      },
      {
        promptHe: 'במשפט "Two plans were offered: cheaper buses and a new train line. The latter was approved." למה מתייחס The latter?',
        sentenceEn: 'Two plans were offered: cheaper buses and a new train line. The latter was approved.',
        options: ['האוטובוסים הזולים', 'קו הרכבת החדש', 'שני התוכניות', 'העירייה'],
        correctIndex: 1,
        explanationHe: 'the latter מצביע על השני מבין השניים שהוזכרו, כלומר קו הרכבת החדש.',
      },
      {
        promptHe: 'למה מתייחס ה-one?',
        sentenceEn: 'I prefer the red shirt to the blue one.',
        options: ['החולצה הכחולה', 'החולצה האדומה', 'החנות', 'הצבע'],
        correctIndex: 0,
        explanationHe: 'one מחליף שם עצם שכבר הוזכר - shirt. הצבע שלפניו הוא blue, ולכן הכוונה לחולצה הכחולה.',
      },
      {
        promptHe: 'למי מתייחס הכינוי She?',
        sentenceEn: 'Nur met her sister at the market. She was buying fruit for the weekend.',
        options: ['נור', 'אחותה', 'המוכר', 'השוק'],
        correctIndex: 0,
        explanationHe: 'She פותחת משפט חדש ולכן היא הנושא החדש - נור. האחות הופיעה כמושא במשפט הקודם.',
      },
    ],
  },
  {
    id: 'modals',
    categoryId: 'grammar',
    titleHe: 'פעלים מודאליים: יכול, חייב, כדאי',
    subtitleHe: 'מודאל לא מספר מה קרה. הוא מספר מה אפשר, מה חייב ומה מומלץ.',
    sections: [
      {
        headingHe: 'המודאלים ומה שכל אחד אומר',
        bodyHe: [
          'can ו-could מסמנים יכולת או אפשרות: she can swim, we could leave early.',
          'must ו-have to מסמנים חובה חזקה: you must wear a helmet, I have to finish today. must not הוא איסור.',
          'should ו-ought to מסמנים המלצה, לא חובה: you should rest, he ought to apologize.',
          'may ו-might מסמנים אפשרות חלשה או רשות: it may rain, you may sit here.',
        ],
        groups: [
          g('יכולת ואפשרות', 'she can swim; we could leave early'),
          g('חובה ואיסור', 'you must wear a helmet; you must not smoke here'),
          g('המלצה', 'you should rest; he ought to apologize'),
          g('אפשרות חלשה', 'it may rain; they might arrive late'),
        ],
        tipHe: 'אחרי מודאל הפועל תמיד בצורת הבסיס, בלי to ובלי s: she can swim, לא she can swims.',
      },
      {
        headingHe: 'שלילה, שאלה וזמן עבר',
        bodyHe: [
          'שלילה: מוסיפים not אחרי המודאל - cannot, must not, should not, may not. בקיצור: cant, mustnt, shouldnt.',
          'שאלה: המודאל עובר לפני הנושא ואין צורך ב-do: can you swim, must we leave now, should he call.',
          'לעבר משתמשים במודאל ועוד have ועוד צורת עבר שלישית: could have helped, should have called, must have forgotten.',
        ],
        groups: [
          g('שלילה', 'cannot come; should not worry; must not enter'),
          g('שאלה', 'can you swim; should he call; must we leave'),
          g('עבר', 'could have helped; should have called; must have forgotten'),
        ],
      },
      {
        headingHe: 'must מול have to מול should',
        bodyHe: [
          'must הוא חובה שהדובר קובע: you must stop here.',
          'have to הוא חובה שבאה מבחוץ, מחוק או מנסיבה: I have to wear a uniform at work.',
          'should הוא עצה. אם המשפט נותן המלצה ולא חובה, should הוא הבחירה הנכונה.',
        ],
        groups: [
          g('חובה מבפנים ומבחוץ', 'you must stop here; I have to wear a uniform'),
          g('עצה', 'you should drink more water; he should see a doctor'),
        ],
        tipHe: 'בשאלת השלמה: אם ההמשך מציע משהו ולא כופה אותו, should. אם מדובר בכלל או בחוק, must או have to.',
      },
    ],
    mistakesHe: [
      'להוסיף s או to אחרי מודאל: she can swims, must to go.',
      'לבלבל בין must not (אסור) ל-do not have to (לא חייב).',
      'להשתמש ב-do בשאלה עם מודאל: do you can swim במקום can you swim.',
      'לשכוח ש-should הוא המלצה ולא חובה, ואז לפסול אותו במקום שבו הוא דווקא מתאים.',
    ],
    quiz: [
      {
        promptHe: 'מהי הצורה הנכונה?',
        sentenceEn: 'You ___ wear a seat belt in the front seat. It is the law.',
        options: ['should', 'must', 'might', 'could'],
        correctIndex: 1,
        explanationHe: 'המשפט מדבר על חוק, כלומר חובה חזקה, ולכן must. should היה המלצה בלבד.',
      },
      {
        promptHe: 'מהי הצורה הנכונה?',
        sentenceEn: 'You look tired. You ___ take a short break.',
        options: ['must', 'should', 'have to', 'may'],
        correctIndex: 1,
        explanationHe: 'זו עצה ולא חובה, ולכן should.',
      },
      {
        promptHe: 'איזה משפט כתוב נכון?',
        sentenceEn: '',
        options: ['She can swims very well.', 'She can swim very well.', 'She can to swim very well.', 'She cans swim very well.'],
        correctIndex: 1,
        explanationHe: 'אחרי מודאל הפועל בצורת הבסיס, בלי s ובלי to.',
      },
      {
        promptHe: 'מה פירוש המשפט You must not park here?',
        sentenceEn: 'You must not park here.',
        options: ['אתה לא חייב לחנות כאן', 'אסור לך לחנות כאן', 'כדאי לחנות כאן', 'אפשר לחנות כאן'],
        correctIndex: 1,
        explanationHe: 'must not הוא איסור. לא חייב הוא do not have to.',
      },
      {
        promptHe: 'מהי הצורה הנכונה?',
        sentenceEn: 'The road is wet. The driver ___ have seen the sign.',
        options: ['must', 'should', 'can', 'may'],
        correctIndex: 0,
        explanationHe: 'must have seen מבטא הסקה חזקה על העבר: סביר מאוד שהוא ראה. should have seen היה אומר שהיה צריך לראות ולא ראה.',
      },
    ],
  },
  {
    id: 'comparisons',
    categoryId: 'grammar',
    titleHe: 'השוואות: יותר, פחות והכי',
    subtitleHe: 'השוואה בין שניים, השוואה בין הרבה, ושתי צורות חריגות שכדאי לזכור.',
    sections: [
      {
        headingHe: 'השוואה בין שניים',
        bodyHe: [
          'בתואר קצר מוסיפים er ואחריו than: taller than, faster than, older than.',
          'בתואר ארוך (שתי הברות ומעלה) מוסיפים more לפניו: more expensive than, more interesting than.',
          'שם עצם נספר בהשוואה עם more: more books, more students. שם עצם שאינו נספר מקבל less: less water, less time.',
        ],
        groups: [
          g('תואר קצר', 'taller than; faster than; older than'),
          g('תואר ארוך', 'more expensive than; more interesting than'),
          g('ספירה וכמות', 'more books; fewer mistakes; less water'),
        ],
        tipHe: 'fewer מתאים לדברים שנספרים (fewer cars), less לכמות שאינה נספרת (less traffic). זו טעות נפוצה גם אצל דוברים ילידיים.',
      },
      {
        headingHe: 'השוואה בין הרבה',
        bodyHe: [
          'בתואר קצר: the ועוד est - the tallest, the fastest.',
          'בתואר ארוך: the most - the most expensive, the most important.',
          'בקבוצה מוגדרת משתמשים ב-of: the tallest of the three. במקום שמדובר בסביבה כללית משתמשים ב-in: the best in the class.',
        ],
        groups: [
          g('תואר קצר', 'the tallest; the fastest; the oldest'),
          g('תואר ארוך', 'the most expensive; the most important'),
        ],
      },
      {
        headingHe: 'צורות חריגות והשוואה שווה',
        bodyHe: [
          'שלוש צורות חריגות שחייבות להימצא בזיכרון: good - better - the best, bad - worse - the worst, far - farther - the farthest.',
          'להשוואה שווה משתמשים ב-as ועוד תואר ועוד as: as tall as, as expensive as. לשלילה: not as tall as.',
          'אפשר גם להשוות בשתי מילים: the same as, different from. אלה צירופים קבועים, ולא מתרגמים אותם מלה במלה.',
        ],
        groups: [
          g('חריגים', 'good better best; bad worse worst; far farther farthest'),
          g('השוואה שווה', 'as tall as; as expensive as; not as fast as'),
          g('צירופים קבועים', 'the same as; different from'),
        ],
        tipHe: 'אחרי השוואה תמיד than, לא from ולא that: bigger than, more useful than.',
      },
    ],
    mistakesHe: [
      'לכתוב more taller או more better - מכפילים את ההשוואה.',
      'להשתמש ב-than אחרי as: as tall than במקום as tall as.',
      'לבלבל fewer עם less: fewer לדברים שנספרים, less לכמות.',
      'לשכוח ש-good ו-bad חריגים, ולכתוב gooder או baddest.',
    ],
    quiz: [
      {
        promptHe: 'מהי הצורה הנכונה?',
        sentenceEn: 'This bag is ___ than the black one.',
        options: ['expensive', 'more expensive', 'most expensive', 'expensiver'],
        correctIndex: 1,
        explanationHe: 'expensive הוא תואר ארוך, ולכן more expensive than.',
      },
      {
        promptHe: 'מהי הצורה הנכונה?',
        sentenceEn: 'She is the ___ student in the class.',
        options: ['better', 'best', 'good', 'more good'],
        correctIndex: 1,
        explanationHe: 'השוואה בין הרבה בקבוצה מוגדרת, והצורה החריגה של good היא best.',
      },
      {
        promptHe: 'מהי הצורה הנכונה?',
        sentenceEn: 'There is ___ traffic today than yesterday.',
        options: ['fewer', 'less', 'few', 'little'],
        correctIndex: 1,
        explanationHe: 'traffic הוא שם עצם שאינו נספר, ולכן less. fewer מתאים לדברים שנספרים.',
      },
      {
        promptHe: 'איזה משפט כתוב נכון?',
        sentenceEn: '',
        options: ['My brother is as tall than me.', 'My brother is as tall as me.', 'My brother is more tall as me.', 'My brother is taller as me.'],
        correctIndex: 1,
        explanationHe: 'השוואה שווה נבנית as tall as. taller דורש than.',
      },
      {
        promptHe: 'מהי הצורה הנכונה?',
        sentenceEn: 'This was the ___ day of the whole trip.',
        options: ['worse', 'worst', 'bad', 'more bad'],
        correctIndex: 1,
        explanationHe: 'השוואה בין הרבה, והצורה החריגה של bad היא the worst.',
      },
    ],
  },
];
