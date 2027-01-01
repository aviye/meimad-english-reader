import { ArrowLeft, Sparkles } from 'lucide-react';

/**
 * Release notes shown once to existing users after an update.
 * To announce a new change: add an entry at the top with a new id.
 * Users who have not seen that id yet see the entries newer than it.
 */
export interface NewsEntry {
  id: string;
  titleHe: string;
  bulletsHe: string[];
}

export const NEWS: NewsEntry[] = [
  {
    id: 'course-grammar-1',
    titleHe: 'חדש: קורס מימ״ד ו-10 שיעורי דקדוק',
    bulletsHe: [
      'נוספה לשונית קורס במסך השיעורים: 10 שבועות לפי הסילבוס של הקורס, עם הנושאים של כל שבוע והשיעור שמתרגל אותם.',
      '10 שיעורי דקדוק חדשים בעברית: אותיות גדולות, חלקי דיבר, שימוש במילון, מילות שאלה, כינויי גוף, משפחות מילים, תחיליות וסיומות, הפועל BE, הפועל HAVE וארבעת הזמנים.',
      'בכל שיעור דקדוק יש דוגמאות להשמעה, טעויות נפוצות ובוחן עם הסבר לכל תשובה. שיעור שעברת בו את הבוחן מסומן בירוק גם בקורס.',
      'הוסרו מצב ההקראה האיטית (הצב) וההקראה האוטומטית בטעינה: ההשמעה מתנגנת רק בלחיצה, והלחיצה על כל מילה בסיפור נשארה.',
      'תיקונים: קיצורי מקלדת לא מסמנים יותר תשובה כשהשאלה לא על המסך, ובחירת טקסט בסיפור חזרה לעבוד.',
    ],
  },
  {
    id: 'beta-all-improvements-1',
    titleHe: 'שדרוג גדול: שמע, כרטיסיות, בוחן וגיבוי',
    bulletsHe: [
      'בסיפורים אפשר עכשיו ללחוץ על כל מילה כדי לשמוע אותה, ועל הרמקול שליד משפט כדי להתחיל הקראה ממנו.',
      'נוספו כרטיסיות תרגול (Flashcards) — אפשר לשמור מילים ממחסן המילים או לתרגל מילים שטעית בהן.',
      'בסוף כל שיעור קריאה והגייה נוסף בוחן שמיעה קצר שבודק את המילים והזוגות של השיעור.',
      'בהשלמת משפט נוסף כפתור השמעה, ואפשר לשמוע את המשפט המלא עם המילה הנכונה אחרי שעונים.',
      'חזרה על טעויות שודרגה: כולל טעויות בהשלמת משפט, רצף חזרה רציף, והסתרת רמזים/פירושים עד שלוחצים להציג.',
      'נוספו אנליטיקה לפי רמה ונושא, סינון סיפורים לפי נושא, כפתור "חזור לעיין בסיפור" מסיכום הסיפור, וקיצורי מקלדת במחשב.',
      'בהגדרות נוסף גיבוי ושחזור נתונים (ייצוא/ייבוא JSON). תוקנו גם באגים ב-seen/reset, בגלילת הסטטיסטיקה ובכפתור "חזור" באנדרואיד.',
    ],
  },
  {
    id: 'pron-lessons-2',
    titleHe: 'חדש: שיעורי קריאה והגייה',
    bulletsHe: [
      'איפה זה? בשורה העליונה של האפליקציה, ליד כפתור העזרה, יש כפתור עם כובע סיום (בטלפונים רחבים כתוב עליו "שיעורים"). לוחצים עליו ונפתח מסך השיעורים.',
      '20 שיעורים בשלוש קטגוריות: כללי אותיות וצלילים (C ו-G, Y בסוף מילה, Magic E, Bossy R, צמדי אותיות, משפחות מילים), סיומות והגייה (s, ed, תחיליות וסיומות), וקריאה מתקדמת (אותיות שותקות, הברות, מילים מחוברות, דגש, Schwa ודיבור מחובר).',
      'בכל שיעור: הסבר בעברית, דוגמאות שלוחצים עליהן כדי לשמוע, "השמע הכל" לכל קבוצה, זוגות להשוואה, הקראה איטית ורשימת טעויות נפוצות. ההגייה מוסברת באותיות עבריות.',
      'שיעור שפתחת מסומן בוי. כדי לחזור לרשימה לוחצים על "חזרה" או על כפתור החזרה בטלפון.',
      'בהדרכה (כפתור העזרה) נוסף שלב שמראה איפה השיעורים.',
    ],
  },
  {
    id: 'track-levels-1',
    titleHe: 'מה חדש באפליקציה',
    bulletsHe: [
      'אפשר לבחור כמה קל או קשה: מתחת ללשוניות מילים, משפטים וסיפורים יש שורת "רמה". בכל לשונית הבחירה נשמרת בנפרד.',
      'במילים ובמשפטים יש שלוש רמות: בסיסי, בינוני ומתקדם. יש עכשיו יותר מ-1,300 מילים ו-220 משפטים, בכל שלוש הרמות.',
      'בסיפורים אותה בחירה של רמה כמו בהגדרות, רק קרובה יותר.',
      'הטעויות וההתקדמות ממשיכות לעבוד בכל הרמות: חזרה על טעויות כוללת גם פריטים מרמות אחרות.',
    ],
  },
  {
    id: 'update-1-0-33',
    titleHe: 'מה חדש בעדכון',
    bulletsHe: [
      'חזרה על טעויות גם במילים ובמשפטים: כפתור קטן בראש המסך פותח רשימה של מה שטעית בו ומאפשר לתרגל אותו שוב.',
      'יעד יומי, רצף ימים ותרשים של 7 הימים האחרונים בכל הרמות. במילים ובמשפטים יש עיגול קטן בפינה, ולחיצה עליו פותחת את הנתונים.',
      'אפשר לראות כמה זמן לקח לך לענות על כל שאלה, ובסוף סיפור מופיע "שיא אישי חדש" כשמשתפרים.',
      'במבחן אפשר לסמן שאלה לבדיקה, ובסיום רואים את הרשימה.',
      'בהגדרות אפשר לכבות את ההקראה האוטומטית, ויש כפתור השתקה קטן על המסך.',
      'צבע המסך: לפי הטלפון, בהיר או כהה.',
    ],
  },
  {
    id: 'beginner-tracks-1',
    titleHe: 'מה חדש באפליקציה',
    bulletsHe: [
      'עכשיו יש שלוש רמות בראש המסך: מילים, משפטים וסיפורים.',
      'מילים ומשפטים מתאימים למי שרק מתחיל באנגלית: הכל מוקרא, הכתב גדול וההסברים בעברית.',
      'הפס הקטן מתחת לכל רמה מראה כמה תשובות נכונות היו לך ב־20 התשובות האחרונות. הוא עולה כשאתה עונה נכון ויורד כשאתה טועה. ההסבר המלא נמצא בהדרכה (כפתור העזרה).',
      'סיפורים נשארו כמו שהיו, עם מבחן, יעד יומי וחזרה על טעויות.',
      'ההדרכה בכפתור העזרה עודכנה ומסבירה את שלוש הרמות.',
    ],
  },
];

export const LATEST_NEWS_ID = NEWS[0].id;

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onOpenTutorial: () => void;
}

export function WhatsNewModal({ isOpen, onClose, onOpenTutorial }: Props) {
  if (!isOpen) return null;
  const entry = NEWS[0];
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={entry.titleHe}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-stone-900/50 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-2xl border border-teal-200 bg-[#FAF9F5] p-6 shadow-2xl dark:border-teal-900 dark:bg-slate-900">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
          <Sparkles className="h-7 w-7" />
        </div>
        <h2 className="mt-4 text-center text-xl font-bold text-stone-900 dark:text-slate-50">
          {entry.titleHe}
        </h2>
        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-stone-700 dark:text-slate-300">
          {entry.bulletsHe.map((b) => (
            <li key={b} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onOpenTutorial}
          className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-base font-bold text-white cursor-pointer hover:bg-teal-800"
        >
          <span>הצג לי את ההדרכה</span>
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onClose}
          className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold text-teal-800 cursor-pointer hover:underline dark:text-teal-300"
        >
          הבנתי, תודה
        </button>
      </div>
    </div>
  );
}
