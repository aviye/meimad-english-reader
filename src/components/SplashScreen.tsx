import { useState } from 'react';
import { BookOpen } from 'lucide-react';

export function greetingFor(date: Date): string {
  const h = date.getHours();
  if (h >= 5 && h < 12) return 'בוקר טוב';
  if (h >= 12 && h < 18) return 'צהריים טובים';
  if (h >= 18 && h < 22) return 'ערב טוב';
  return 'לילה טוב';
}

interface SplashScreenProps {
  /** null = never asked. '' = asked and skipped. */
  userName: string | null;
  onStart: (name: string | null) => void;
}

export function SplashScreen({ userName, onStart }: SplashScreenProps) {
  const needsName = userName === null;
  const [draft, setDraft] = useState('');
  const greeting = greetingFor(new Date());
  const name = needsName ? draft.trim() : (userName ?? '').trim();

  const submit = () => onStart(needsName ? draft.trim() : null);

  return (
    <div
      role="dialog"
      aria-label="ברוך הבא"
      className="safe-area-header fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#F7F5F0] px-6 text-center dark:bg-slate-950"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-700 text-white dark:bg-teal-600">
        <BookOpen className="h-8 w-8" />
      </div>
      <h1 className="mt-5 text-2xl font-bold text-stone-900 dark:text-slate-50">
        מימ״ד באנגלית
      </h1>

      {needsName ? (
        <form
          className="mt-8 w-full max-w-xs"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <label
            htmlFor="splash-name"
            className="block text-base font-semibold text-stone-800 dark:text-slate-100"
          >
            איך תרצה שנקרא לך?
          </label>
          <input
            id="splash-name"
            type="text"
            value={draft}
            maxLength={30}
            autoComplete="given-name"
            onChange={(e) => setDraft(e.target.value)}
            placeholder="השם שלך"
            className="mt-3 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-center text-base text-stone-900 outline-none focus:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
          />
          <button
            type="submit"
            className="mt-4 min-h-[48px] w-full rounded-xl bg-teal-700 px-6 py-3 text-base font-bold text-white hover:bg-teal-800 cursor-pointer dark:bg-teal-600"
          >
            {name ? 'שמור והתחל' : 'המשך בלי שם'}
          </button>
        </form>
      ) : (
        <div className="mt-8 w-full max-w-xs">
          <p className="text-xl font-bold text-teal-800 dark:text-teal-300">
            {greeting}
            {name ? ` ${name}` : ''}
          </p>
          <p className="mt-2 text-sm text-stone-600 dark:text-slate-300">
            מוכן להתחיל לתרגל?
          </p>
          <button
            type="button"
            autoFocus
            onClick={submit}
            className="mt-6 min-h-[48px] w-full rounded-xl bg-teal-700 px-6 py-3 text-base font-bold text-white hover:bg-teal-800 cursor-pointer dark:bg-teal-600"
          >
            בואו נתחיל
          </button>
        </div>
      )}
    </div>
  );
}
