import { PronLesson, g, p } from './types';

export const ENDING_LESSONS: PronLesson[] = [
  {
    id: 'final-s',
    categoryId: 'endings',
    titleHe: 'סיומת S: /s/, /z/ או /ɪz/',
    subtitleHe: 'אותה אות s בסוף מילה, שלושה צלילים שונים.',
    sections: [
      {
        headingHe: 'הכלל: תלוי בצליל האחרון',
        bodyHe: [
          'ה-s של רבים (cats) ושל גוף שלישי (he walks) נשמעת בשלוש דרכים. מה שקובע הוא הצליל האחרון של המילה לפני ה-s, לא האות.',
          '/s/ אחרי עיצור אטום (p, t, k, f, th). אטום הוא צליל שאין בו רטט בגרון.',
          '/z/ אחרי עיצור קולי (b, d, g, v, m, n, l, r) וגם אחרי כל תנועה. קולי הוא צליל שיש בו רטט בגרון.',
          '/ɪz/ אחרי צלילי שריקה (s, z, sh, ch, x, ge, dge). כאן נוספת הברה שלמה.',
        ],
        tipHe: 'בדיקה מהירה: שים יד על הגרון ואמור את הצליל האחרון של המילה. אם מרגישים רטט הוא קולי, ואז ה-s תהיה /z/.',
        groups: [
          g('/s/ אחרי צליל אטום', 'cats; books; cups; laughs; myths; maps; kicks; roofs'),
          g('/z/ אחרי צליל קולי או תנועה', 'dogs; bags; boys; beds; trees; plays; hands; legs; flowers'),
          g('/ɪz/ אחרי צלילי שריקה (הברה נוספת)', 'buses; watches; boxes; wishes; roses; changes; judges; glasses; pages'),
        ],
      },
      {
        headingHe: 'גוף שלישי בפעלים',
        bodyHe: ['אותו כלל גם בפעלים בהווה עם he, she, it:'],
        groups: [
          g('/s/', 'he walks; she works; it helps'),
          g('/z/', 'he runs; she plays; it rings'),
          g('/ɪz/', 'he washes; she watches; it fixes'),
        ],
      },
      {
        headingHe: 'מילים עם S מיוחדת',
        bodyHe: ['בכמה מילים קצרות מאוד האות s נשמעת /z/ למרות שהכלל היה מצפה אחרת, ובכמה אחרות הצליל כולו שונה:'],
        groups: [
          g('מילים חריגות', 'is=/ɪz/; his=/hɪz/; has=/hæz/; does=/dʌz/; says=/sez/; house=שם עצם /haʊs/, פועל /haʊz/'),
        ],
        pairs: [p('use=שם עצם /juːs/', 'use=פועל /juːz/', 'שם עצם עם S, פועל עם Z')],
      },
    ],
    mistakesHe: [
      'לומר /s/ בכל מקרה: dogs ← "דוגס". הצליל הנכון הוא /z/.',
      'לא להוסיף הברה ב-buses, watches, boxes. שם נשמעת ɪz.',
      'לחשוב שהאות קובעת. הצליל האחרון הוא שקובע: ב-laughs ה-gh הוא /f/ ולכן /s/.',
    ],
  },
  {
    id: 'ed-ending',
    categoryId: 'endings',
    titleHe: 'סיומת ED: /t/, /d/ או /ɪd/',
    subtitleHe: 'כמעט אף פעם לא "אֶד". רק אחרי t ו-d מוסיפים הברה.',
    sections: [
      {
        headingHe: 'שלוש צורות',
        bodyHe: [
          'ב-past simple ובתארי פועל מסיומת -ed יש שלוש הגיות. ההגייה נקבעת לפי הצליל האחרון של הפועל, כמו בסיומת s:',
          '/t/ אחרי עיצור אטום: walked, jumped, watched.',
          '/d/ אחרי עיצור קולי ואחרי תנועה: played, cleaned, lived.',
          '/ɪd/ רק אחרי t או d, כי אי אפשר לומר tt או dd בנוחות: wanted, needed, started.',
        ],
        groups: [
          g('/t/ (אחרי אטום)', 'walked; jumped; watched; washed; helped; laughed; kissed; stopped; worked; missed; cooked; pushed'),
          g('/d/ (אחרי קולי ותנועה)', 'played; cleaned; lived; opened; called; loved; showed; rained; stayed; tried; enjoyed'),
          g('/ɪd/ (אחרי t ו-d, הברה נוספת)', 'wanted; needed; started; painted; waited; decided; visited; ended; planted; hated; added'),
        ],
      },
      {
        headingHe: 'שמים לב לצליל ולא לאות',
        bodyHe: [
          'מה שקובע הוא צליל, לא כתיב. ב-watched האות האחרונה לפני ed היא h, אבל הצליל הוא /tʃ/ שהוא אטום, ולכן /t/. ב-danced הצליל האחרון הוא /s/ ולכן /t/. ב-loved ה-e שותקת והצליל האחרון הוא /v/ שהוא קולי, ולכן /d/.',
          'ספור הברות: ב-walked יש הברה אחת, ב-wanted שתיים. ההברה ɪd מתווספת רק כשהפועל נגמר ב-t או d.',
        ],
        pairs: [
          p('walked=הברה אחת', 'wanted=שתי הברות'),
          p('played=הברה אחת', 'painted=שתי הברות'),
          p('liked=הברה אחת', 'needed=שתי הברות'),
        ],
      },
      {
        headingHe: 'תארים עם ED שנשמעים כ-ɪd',
        bodyHe: ['בכמה תארים ישנים ED נשמעת תמיד /ɪd/, גם אחרי עיצורים אחרים:'],
        groups: [g('תארים חריגים', 'naked; wicked; beloved; rugged; crooked')],
      },
    ],
    mistakesHe: [
      'לומר walk-ed בשתי הברות. הנכון הוא walkt, הברה אחת.',
      'לומר /d/ אחרי כל פועל. אחרי אטום זו /t/.',
      'לחשוב שהאות האחרונה קובעת. הצליל האחרון הוא שקובע.',
    ],
  },
  {
    id: 'prefixes',
    categoryId: 'endings',
    titleHe: 'תחיליות שמשנות משמעות',
    subtitleHe: 'un-, re-, dis-, mis- ועוד: ללמוד חלק אחד ולהבין עשרות מילים.',
    sections: [
      {
        headingHe: 'ארבע התחיליות הנפוצות',
        bodyHe: [
          'תחילית היא חלק שמוסיפים לפני מילה ומשנה את המשמעות. הכתיב של המילה המקורית לא משתנה, ולכן נשארות אותיות כפולות: un + necessary = unnecessary, mis + spell = misspell, dis + satisfied = dissatisfied.',
          'un- = לא או ההפך. re- = שוב או מחדש. dis- = ההפך, שלילה או הסרה. mis- = לא נכון, בטעות.',
        ],
        groups: [
          g('un- (לא, ההפך)', 'unhappy; unfair; unlock; undo; unlucky; untie; unsafe; unclear'),
          g('re- (שוב, מחדש)', 'rewrite; redo; replay; rebuild; restart; reopen; refill; rethink'),
          g('dis- (ההפך, לא)', 'disagree; dislike; disappear; dishonest; disconnect; disobey; discover'),
          g('mis- (בטעות, לא נכון)', 'misunderstand; misspell; mislead; misplace; misuse; mistake'),
        ],
      },
      {
        headingHe: 'עוד תחיליות שכדאי להכיר',
        bodyHe: ['תחיליות נוספות עם משמעות קבועה, מועילות במיוחד בקריאת מילים ארוכות:'],
        groups: [
          g('in- / im- / il- / ir- (לא)', 'impossible; incorrect; illegal; irregular; invisible'),
          g('pre- (לפני)', 'preview; prepay; preheat; prehistoric'),
          g('over- (יותר מדי) / under- (פחות מדי)', 'overeat; overcook; underpaid; underestimate'),
          g('non- (בלי) / anti- (נגד)', 'nonstop; nonsense; antivirus; antisocial'),
        ],
      },
      {
        headingHe: 'ההגייה והדגש',
        bodyHe: [
          'התחילית נשמעת כהברה נפרדת וקצרה: un /ʌn/, re /riː/ או /rɪ/, dis /dɪs/, mis /mɪs/. הדגש הראשי נשאר על המילה המקורית ברוב המקרים (unHAPpy, reWRITE), אך ב-mis- ו-dis- יש לפעמים דגש משני על התחילית.',
          'בדוק אם מדובר בתחילית אמיתית: בחלק מהמילים האותיות הראשונות רק נראות כמו תחילית. under, uncle, unit, until, reason, real, distance אינן "תחילית + מילה".',
        ],
        pairs: [
          p('happy', 'unhappy'),
          p('agree', 'disagree'),
          p('write', 'rewrite'),
          p('understand', 'misunderstand'),
          p('possible', 'impossible'),
          p('lock', 'unlock'),
        ],
      },
    ],
    mistakesHe: [
      'להשמיט אות כפולה בכתיב: misspell, unnecessary, dissatisfied.',
      'להניח שכל מילה שמתחילה ב-un או re היא תחילית: uncle, reason, real.',
      'לשכוח שהמשמעות של un- ושל dis- שונה: unlock מבטל פעולה, dislike הוא רגש הפוך.',
    ],
  },
  {
    id: 'suffixes',
    categoryId: 'endings',
    titleHe: 'סיומות שמגלות סוג מילה: tion, sion, ful, less, ly',
    subtitleHe: 'הסיומת אומרת איזו מילה זו ואיך לבטא אותה.',
    sections: [
      {
        headingHe: 'tion ו-sion',
        bodyHe: [
          'הסיומות tion ו-sion יוצרות שמות עצם. tion נשמעת כמעט תמיד /ʃən/ ("שן"), בלי צליל t ברור. הדגש הראשי נופל על ההברה שלפני הסיומת: eduCAtion, inforMAtion, STAtion.',
          'sion נשמעת /ʃən/ אחרי עיצור (tension, mansion) ו-/ʒən/ אחרי תנועה, כמו "ז\'" ב-vision, television, decision.',
          'חריג: אחרי s הצירוף tion נשמע /tʃən/ ("צ\'ן"): question, suggestion, digestion.',
        ],
        groups: [
          g('tion = /ʃən/', 'station; action; nation; information; education; collection; invention'),
          g('sion אחרי עיצור = /ʃən/', 'tension; mansion; expansion; passion'),
          g('sion אחרי תנועה = /ʒən/', 'vision; television; decision; confusion'),
          g('stion = /stʃən/', 'question; suggestion; digestion'),
        ],
      },
      {
        headingHe: 'ful ו-less',
        bodyHe: [
          '-ful פירושו "מלא ב..." ו-less פירושו "בלי". הם הופכים שם עצם לתואר. שים לב: ful נכתבת עם l אחת, ולא full.',
          'שתי הסיומות הן הברה נפרדת וחלשה: careful נשמעת "קֶרפֶל" (/ˈkerfəl/), careless נשמעת "קֶרלֶס".',
        ],
        pairs: [
          p('careful', 'careless'),
          p('helpful', 'helpless'),
          p('hopeful', 'hopeless'),
          p('useful', 'useless'),
          p('painful', 'painless'),
        ],
        groups: [
          g('-ful', 'beautiful; colorful; thankful; powerful; wonderful; peaceful'),
          g('-less', 'homeless; endless; fearless; harmless; sleepless; priceless'),
        ],
      },
      {
        headingHe: 'ly',
        bodyHe: [
          '-ly יוצרת תואר פועל, שמתאר איך עושים משהו. כשהמילה נגמרת ב-y היא הופכת ל-i: happy ← happily, easy ← easily. כשהמילה נגמרת ב-ful מקבלים ful+ly: carefully (שתי l בתוך ful ו-ly).',
          'זהירות: לא כל מילה עם ly היא תואר פועל. friendly, lovely, lonely, silly הן תארים.',
        ],
        groups: [
          g('-ly כתואר פועל', 'quickly; slowly; gently; sadly; softly; happily; easily; carefully'),
          g('-ly בתארים', 'friendly; lovely; lonely; silly; likely'),
        ],
      },
    ],
    mistakesHe: [
      'לבטא tion כ-"טיון". ה-t נבלעת: /ʃən/.',
      'לכתוב full במקום ful: careful, לא carefull.',
      'לטעות ב-y→i: happily, לא happyly.',
      'לחשוב שכל ly הוא תואר פועל: friendly הוא תואר.',
    ],
  },
];
