import { Bell, X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  /** Turns the reminder on and opens the setting so the time can be chosen. */
  onAccept: () => void;
  /** Asks later / not now: closes for good. */
  onDismiss: () => void;
}

/**
 * Shown once, on the first launch after the reminder arrives on the phone.
 * The reminder is off by default, so this is the only place that offers it
 * without the user having to find it in Settings.
 */
export function ReminderPromptModal({ isOpen, onAccept, onDismiss }: Props) {
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="תזכורת יומית"
    >
      <div className="w-full max-w-sm rounded-2xl bg-white p-5 text-right shadow-xl dark:bg-slate-900">
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-400">
            <Bell className="h-5 w-5" />
          </div>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="סגור"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-stone-500 hover:bg-stone-100 cursor-pointer dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-base font-bold text-stone-900 dark:text-slate-100">תזכורת יומית</p>
        <p className="mt-1 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
          אפשר לקבל התראה בשעה שתבחר, כדי לא לשבור את רצף הימים. כבוי כברירת מחדל, ואפשר לכבות בכל
          רגע בהגדרות.
        </p>

        <div className="mt-4 flex flex-col gap-2">
          <button
            type="button"
            onClick={onAccept}
            className="flex min-h-[46px] w-full items-center justify-center rounded-xl bg-teal-700 px-4 text-sm font-bold text-white transition-colors hover:bg-teal-800 cursor-pointer dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            קבע תזכורת
          </button>
          <button
            type="button"
            onClick={onDismiss}
            className="min-h-[44px] w-full rounded-xl border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-700 transition-colors hover:bg-stone-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            לא עכשיו
          </button>
        </div>
      </div>
    </div>
  );
}
