import { AlertCircle, ArrowLeft, CheckCircle2, Lightbulb, PenLine, Turtle, Volume2 } from 'lucide-react';
import {
  CompletionOutcome,
  LEVEL_LABELS_HE,
  PresentedCompletion,
} from '../types/story';

interface CompletionPaneProps {
  exercise: PresentedCompletion;
  outcome: CompletionOutcome;
  fontScale: number;
  inlineSlow: boolean;
  reviewLabel?: string;
  onExitReview?: () => void;
  onToggleSlow: () => void;
  onSpeak: (text: string) => void;
  onSelectOption: (idx: number) => void;
  onContinue: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

export function CompletionPane({
  exercise,
  outcome,
  fontScale,
  inlineSlow,
  reviewLabel,
  onExitReview,
  onToggleSlow,
  onSpeak,
  onSelectOption,
  onContinue,
}: CompletionPaneProps) {
  const answered = outcome.status !== 'unanswered';
  const [before, after] = exercise.sentence.split('___');
  const filledWord = answered ? exercise.options[exercise.correctIndex] : null;
  const sentenceSize = Math.round(22 * fontScale);
  const optionSize = Math.round(16 * fontScale);
  const spokenText = filledWord
    ? exercise.sentence.replace('___', filledWord)
    : exercise.sentence.replace('___', 'blank');

  return (
    <section className="mx-auto max-w-2xl rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xs sm:p-7 dark:border-slate-800 dark:bg-slate-900">
      {reviewLabel && (
        <div className="mb-3 flex items-center justify-between gap-2 rounded-xl bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
          <span>{reviewLabel}</span>
          {onExitReview && (
            <button type="button" onClick={onExitReview} className="min-h-[32px] cursor-pointer px-2 underline">
              סיום החזרה
            </button>
          )}
        </div>
      )}
      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-stone-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5 text-teal-700 dark:text-teal-400">
          <PenLine className="h-4 w-4" />
          השלמת משפט
        </span>
        <div className="flex items-center gap-1.5">
          <span>{LEVEL_LABELS_HE[exercise.level]}</span>
          <button
            type="button"
            onClick={onToggleSlow}
            aria-pressed={inlineSlow}
            aria-label={inlineSlow ? 'הקראה איטית פעילה' : 'הפעל הקראה איטית'}
            title={inlineSlow ? 'איטי (0.7x) פעיל' : 'הקראה איטית'}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border cursor-pointer ${
              inlineSlow
                ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                : 'border-stone-300 bg-white text-stone-600 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <Turtle className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onSpeak(spokenText)}
            aria-label="השמע משפט"
            title="השמע משפט"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-300 bg-white text-teal-700 hover:border-teal-600 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-teal-300"
          >
            <Volume2 className="h-4 w-4" />
          </button>
        </div>
      </div>
      <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
        בחר את המילה שמתאימה למקום הריק
      </p>

      <p
        dir="ltr"
        lang="en"
        className="font-reading mt-4 font-semibold leading-relaxed text-stone-900 dark:text-slate-50"
        style={{ fontSize: `${sentenceSize}px` }}
      >
        {before}
        {filledWord ? (
          <span className="rounded-md bg-emerald-100 px-1.5 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-100">
            {filledWord}
          </span>
        ) : (
          <span className="mx-1 inline-block min-w-[3.5rem] border-b-2 border-stone-400 align-baseline dark:border-slate-500">
            &nbsp;
          </span>
        )}
        {after}
      </p>

      <div dir="ltr" lang="en" data-tour="options" className="mt-5 space-y-2.5">
        {exercise.options.map((text, idx) => {
          const isCorrect = idx === exercise.correctIndex;
          const chosen =
            (outcome.status === 'correct' || outcome.status === 'incorrect') &&
            outcome.selectedIndex === idx;
          let cls =
            'border-stone-300 bg-white text-stone-900 hover:border-teal-600 hover:bg-teal-50/50 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100';
          if (answered && isCorrect) {
            cls = 'border-emerald-600 bg-emerald-600 text-white';
          } else if (answered && chosen) {
            cls = 'border-rose-600 bg-rose-600 text-white';
          } else if (answered) {
            cls = 'border-stone-200/60 bg-stone-50/70 text-stone-500 opacity-75 dark:border-slate-800/60 dark:bg-slate-950/30 dark:text-slate-400';
          }
          return (
            <button
              key={`${exercise.id}_${idx}`}
              type="button"
              disabled={answered}
              onClick={() => onSelectOption(idx)}
              className={`flex min-h-[52px] w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-all ${
                answered ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
              } ${cls}`}
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current/30 text-xs font-bold font-num">
                {OPTION_LETTERS[idx] ?? idx + 1}
              </span>
              <span className="font-reading" style={{ fontSize: `${optionSize}px` }}>
                {text}
              </span>
            </button>
          );
        })}
      </div>

      {answered && (
        <div
          className={`mt-4 rounded-xl border p-4 ${
            outcome.status === 'correct'
              ? 'border-emerald-300 bg-emerald-50/90 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-100'
              : 'border-rose-300 bg-rose-50/90 text-rose-950 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-100'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {outcome.status === 'correct' ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-700 dark:text-rose-400" />
            )}
            <div className="space-y-1.5 text-sm">
              <p className="font-bold">
                {outcome.status === 'correct'
                  ? `כל הכבוד! תשובה נכונה (+${outcome.pointsEarned} נקודות)`
                  : outcome.status === 'timed_out'
                  ? 'נגמר הזמן. התשובה הנכונה מסומנת בירוק.'
                  : 'לא מדויק הפעם. התשובה הנכונה מסומנת בירוק.'}
              </p>
              <p className="opacity-90">תרגום: {exercise.sentenceHe}</p>
              <p className="flex items-start gap-1.5 leading-relaxed opacity-95">
                <Lightbulb className="mt-1 h-3.5 w-3.5 shrink-0" />
                <span>{exercise.explanationHe}</span>
              </p>
            </div>
          </div>
        </div>
      )}

      {answered && (
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onContinue}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800 cursor-pointer sm:w-auto dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            <span>המשך</span>
            <ArrowLeft className="h-4 w-4" />
          </button>
        </div>
      )}
    </section>
  );
}
