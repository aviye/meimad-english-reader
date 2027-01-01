import { useCallback, useLayoutEffect, useMemo, useState } from 'react';

interface TourStep {
  target: string;
  title: string;
  text: string;
}

const TOUR_STEPS: TourStep[] = [
  {
    target: 'mode-tabs',
    title: 'מילים, משפטים וסיפורים',
    text: 'מילים ומשפטים מיועדים למתחילים. סיפורים מיועדים לקוראים מתקדמים יותר. אפשר לעבור ביניהם בכל רגע, הפס הקטן מתחת לכל רמה מראה את אחוז התשובות הנכונות ב־20 התשובות האחרונות באותה רמה. הוא עולה כשעונים נכון ויורד כשטועים.',
  },
  {
    target: 'track-level',
    title: 'כמה קל או קשה',
    text: 'בשורת "רמה" בוחרים את הקושי: במילים ובמשפטים בסיסי, בינוני או מתקדם, ובסיפורים לפי רמת הסיפור. לכל לשונית יש בחירה משלה והיא נשמרת. הטעויות וההתקדמות נשמרות בין הרמות.',
  },
  {
    target: 'lessons',
    title: 'שיעורים וקורס',
    text: 'כאן נמצאים 34 שיעורים בארבע קטגוריות: דקדוק ומבנה המשפט, כללי אותיות וצלילים, סיומות והגייה, וקריאה מתקדמת. בכל שיעור יש הסבר, דוגמאות שלוחצים עליהן כדי לשמוע, טעויות נפוצות ובוחן בסוף. בתוך אותו מסך יש גם לשונית קורס עם 10 השבועות של הקורס, השיעור שמתרגל כל שבוע והטקסט של אותו שבוע.',
  },
  {
    target: 'daily',
    title: 'יעד יומי וסימולציית מבחן',
    text: 'הטבעת מציגה את ההתקדמות ביעד היומי ואת רצף הימים שלך.',
  },
  {
    target: 'exam',
    title: 'סימולציית מבחן',
    text: 'לחיצה כאן פותחת סימולציית מבחן של 25 דקות המשלבת סיפורים והשלמות משפט עם סיכום מפורט בסוף.',
  },
  {
    target: 'beginner-item',
    title: 'המילה או המשפט',
    text: 'לחץ על כפתור ההשמעה כדי לשמוע, ואז בחר את התשובה הנכונה. במשפטים אפשר ללחוץ גם על כל מילה כדי לשמוע אותה.',
  },
  {
    target: 'audio',
    title: 'הקראה',
    text: 'לחץ כאן כדי לשמוע את הסיפור באנגלית. אפשר גם ללחוץ על כל מילה בסיפור כדי לשמוע אותה, או על הרמקול שבתחילת משפט כדי להתחיל ממנו.',
  },
  {
    target: 'wordbank',
    title: 'מילים שיעזרו',
    text: 'כאן יש תרגום של המילים הקשות בסיפור. הקש על מילה כדי לשמוע איך אומרים אותה, או על סמל הסימנייה כדי לשמור אותה לכרטיסיות תרגול.',
  },
  {
    target: 'options',
    title: 'התשובות',
    text: 'קרא את השאלה ובחר את התשובה הנכונה. אם טעית, יוצג הסבר והמשפט שמוכיח את התשובה.',
  },
  {
    target: 'timer',
    title: 'טיימר',
    text: 'הזמן שנשאר לסיפור. לחיצה עליו עוצרת את הזמן כדי לנוח.',
  },
  {
    target: 'stats',
    title: 'ההתקדמות שלך',
    text: 'הניקוד, רצף התשובות הנכונות והאחוז הכללי. לחץ לפרטים נוספים.',
  },
  {
    target: 'mistakes',
    title: 'חזרה על טעויות',
    text: 'מילים, משפטים ושאלות שטעית בהם נשמרים כאן, והמספר מראה כמה פתוחים. אפשר להתחיל חזרה ולתרגל אותם שוב. במילים ובמשפטים, שתי תשובות נכונות ברצף מוציאות אותם מהרשימה.',
  },
  {
    target: 'skip',
    title: 'סיפור אחר',
    text: 'לא מתחשק לסיפור הזה? לחץ כאן כדי לעבור לסיפור אקראי אחר.',
  },
  {
    target: 'settings',
    title: 'הגדרות',
    text: 'כאן בוחרים רמת קושי (כולל "קצרים וקלים מאוד"), זמן לסיפור, גודל כתב, מצב כהה ועוד. כאן גם מפעילים את התזכורת היומית ובוחרים את השעה שלה. אפשר גם להפעיל מחדש את ההדרכה הזאת.',
  },
];

interface CoachMarkTourProps {
  isOpen: boolean;
  onClose: () => void;
  /** Opens the "what's new" sheet from inside the tour, so the news is reachable from here. */
  onOpenNews?: () => void;
}

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

function findTarget(name: string): HTMLElement | null {
  const el = document.querySelector<HTMLElement>(`[data-tour="${name}"]`);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.height > 0 ? el : null;
}

export function CoachMarkTour({ isOpen, onClose, onOpenNews }: CoachMarkTourProps) {
  const [index, setIndex] = useState(0);
  const [rect, setRect] = useState<Rect | null>(null);
  const [viewport, setViewport] = useState({ w: 0, h: 0 });
  const [steps, setSteps] = useState<TourStep[]>([]);

  // Decide which steps to show when the tour opens (skip controls that are
  // not on screen right now, e.g. no timer in review mode).
  useLayoutEffect(() => {
    if (!isOpen) return;
    setSteps(TOUR_STEPS.filter((s) => findTarget(s.target)));
    setIndex(0);
  }, [isOpen]);

  const step = steps[index];

  const measure = useCallback(() => {
    setViewport({ w: window.innerWidth, h: window.innerHeight });
    if (!step) return;
    const el = findTarget(step.target);
    if (!el) {
      setRect(null);
      return;
    }
    const r = el.getBoundingClientRect();
    setRect({ top: r.top, left: r.left, width: r.width, height: r.height });
  }, [step]);

  useLayoutEffect(() => {
    if (!isOpen || !step) return;
    const el = findTarget(step.target);
    el?.scrollIntoView({ block: 'center', inline: 'nearest' });
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, true);
    return () => {
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure, true);
    };
  }, [isOpen, step, measure]);

  const popupStyle = useMemo(() => {
    const width = Math.min(300, viewport.w - 24);
    if (!rect) {
      return { width, top: Math.max(12, viewport.h / 2 - 90), left: (viewport.w - width) / 2 };
    }
    const estHeight = 190;
    const spaceBelow = viewport.h - (rect.top + rect.height);
    const placeBelow = spaceBelow >= estHeight + 16 || rect.top < estHeight + 16;
    const top = placeBelow
      ? Math.min(rect.top + rect.height + 12, viewport.h - estHeight - 8)
      : rect.top - estHeight - 12;
    const center = rect.left + rect.width / 2;
    const left = Math.max(12, Math.min(center - width / 2, viewport.w - width - 12));
    return { width, top: Math.max(8, top), left };
  }, [rect, viewport]);

  if (!isOpen || steps.length === 0 || !step) return null;

  const isLast = index === steps.length - 1;

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-label="הדרכה למשתמש חדש" dir="rtl">
      {/* Blocks taps on the app underneath while the tour is open */}
      <div className="absolute inset-0" />
      {rect ? (
        <div
          className="pointer-events-none absolute rounded-xl"
          style={{
            top: rect.top - 4,
            left: rect.left - 4,
            width: rect.width + 8,
            height: rect.height + 8,
            boxShadow: '0 0 0 3px #fbbf24, 0 0 0 9999px rgba(0,0,0,0.6)',
          }}
        />
      ) : (
        <div className="pointer-events-none absolute inset-0 bg-black/55" />
      )}

      <div
        className="absolute rounded-2xl border border-stone-200 bg-[#FAF9F5] p-4 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        style={popupStyle}
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-bold text-stone-900 dark:text-slate-50">{step.title}</h2>
          <span dir="ltr" className="font-num text-xs text-stone-500 dark:text-slate-400">
            {index + 1} / {steps.length}
          </span>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-stone-700 dark:text-slate-300">
          {step.text}
        </p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {onOpenNews && (
              <button
                type="button"
                onClick={onOpenNews}
                className="min-h-[40px] rounded-lg border border-teal-300 bg-white px-2.5 text-xs font-bold text-teal-800 hover:bg-teal-50 cursor-pointer dark:border-teal-700 dark:bg-slate-800 dark:text-teal-300 dark:hover:bg-teal-950/40"
              >
                מה חדש
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] rounded-lg px-2 text-xs font-semibold text-stone-500 hover:text-stone-800 cursor-pointer dark:text-slate-400 dark:hover:text-slate-200"
            >
              דלג על ההדרכה
            </button>
          </div>
          <div className="flex items-center gap-2">
            {index > 0 && (
              <button
                type="button"
                onClick={() => setIndex((i) => i - 1)}
                className="min-h-[40px] rounded-lg border border-stone-300 bg-white px-3 text-xs font-semibold text-stone-700 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                הקודם
              </button>
            )}
            <button
              type="button"
              onClick={() => (isLast ? onClose() : setIndex((i) => i + 1))}
              className="min-h-[40px] rounded-lg bg-teal-700 px-4 text-xs font-bold text-white hover:bg-teal-800 cursor-pointer dark:bg-teal-600"
            >
              {isLast ? 'סיום' : 'הבא'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
