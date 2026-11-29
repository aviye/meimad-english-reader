import { useState } from 'react';
import { Info } from 'lucide-react';

interface InfoTipProps {
  text: string;
  label?: string;
}

/** Small info icon. Tap to show or hide a short explanation (works on touch). */
export function InfoTip({ text, label = 'מה זה?' }: InfoTipProps) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-flex" data-html2canvas-ignore="true">
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((o) => !o);
        }}
        onBlur={() => setOpen(false)}
        className="inline-flex h-5 w-5 items-center justify-center rounded-full text-teal-700 hover:bg-teal-50 cursor-pointer dark:text-teal-400 dark:hover:bg-slate-800"
      >
        <Info className="h-4 w-4" />
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute right-0 top-6 z-40 w-52 rounded-xl border border-stone-200 bg-white p-2.5 text-start text-xs font-normal leading-relaxed text-stone-700 shadow-lg dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          {text}
        </span>
      )}
    </span>
  );
}

export const ACCURACY_TIP =
  'זה הציון שלך מ-100. ענית נכון על 8 מתוך 10 שאלות? הציון הוא 80.';
