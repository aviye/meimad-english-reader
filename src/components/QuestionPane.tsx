import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock3,
  Lightbulb,
  XCircle,
} from 'lucide-react';
import { AnswerOutcome, PresentedQuestion } from '../types/story';

interface QuestionPaneProps {
  question: PresentedQuestion;
  questionIndex: number;
  totalQuestions: number;
  outcome: AnswerOutcome;
  fontScale: number;
  isLastQuestion: boolean;
  isReviewMode: boolean;
  reviewLabel?: string;
  onExitReview?: () => void;
  onSelectOption: (index: number) => void;
  onNextStep: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function QuestionPane({
  question,
  questionIndex,
  totalQuestions,
  outcome,
  fontScale,
  isLastQuestion,
  isReviewMode,
  reviewLabel,
  onExitReview,
  onSelectOption,
  onNextStep,
}: QuestionPaneProps) {
  const isAnswered = outcome.status !== 'unanswered';
  const promptFontSize = Math.round(17 * fontScale);
  const optionFontSize = Math.round(15.5 * fontScale);

  return (
    <section data-answer-surface className="flex flex-col rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      {reviewLabel && (
        <div className="mb-3 flex items-center justify-between gap-2 rounded-xl bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
          <span>{reviewLabel}</span>
          {onExitReview && (
            <button type="button" onClick={onExitReview} className="min-h-[30px] cursor-pointer px-2 underline">
              סיום החזרה
            </button>
          )}
        </div>
      )}
      {/* Unboxed header metadata */}
      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-stone-500 dark:text-slate-400">
        <span>
          {isReviewMode
            ? 'שאלה מתוך רשימת החזרה'
            : `שאלה ${questionIndex + 1} מתוך ${totalQuestions}`}
        </span>
        <span className="font-num">
          {isAnswered ? 'נבדק' : 'בחר תשובה אחת'}
        </span>
      </div>

      {/* Question Prompt (LTR English) */}
      <div dir="ltr" lang="en" className="mt-3">
        <h3
          className="font-reading font-semibold leading-snug text-stone-900 dark:text-slate-50"
          style={{ fontSize: `${promptFontSize}px` }}
        >
          {question.promptEn}
        </h3>
        {question.promptHe && (
          <p dir="rtl" className="mt-1 text-xs text-stone-500 dark:text-slate-400">
            {question.promptHe}
          </p>
        )}
      </div>

      {/* Options */}
      <div dir="ltr" lang="en" data-tour="options" className="mt-4 space-y-2.5">
        {question.options.map((optionText, idx) => {
          const letter = OPTION_LETTERS[idx] ?? String(idx + 1);
          const isCorrectOption = idx === question.correctIndex;
          const isChosenWrong =
            outcome.status === 'incorrect' && outcome.selectedIndex === idx;
          const isChosenRight =
            outcome.status === 'correct' && outcome.selectedIndex === idx;
          const revealAsRight =
            isAnswered &&
            isCorrectOption &&
            (outcome.status === 'incorrect' || outcome.status === 'timed_out');

          let containerClass =
            'border-stone-200/90 bg-[#FAF9F5] text-stone-900 hover:border-teal-600/60 hover:bg-teal-50/40 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-100 dark:hover:border-teal-500/60 dark:hover:bg-slate-800/80';
          let letterClass =
            'border-stone-300 bg-white text-stone-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300';

          if (isChosenRight || revealAsRight) {
            containerClass =
              'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-50';
            letterClass =
              'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500';
          } else if (isChosenWrong) {
            containerClass =
              'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-50';
            letterClass =
              'border-rose-600 bg-rose-600 text-white dark:border-rose-500 dark:bg-rose-500';
          } else if (isAnswered) {
            containerClass =
              'border-stone-200/60 bg-stone-50/70 text-stone-500 opacity-75 dark:border-slate-800/60 dark:bg-slate-950/30 dark:text-slate-400';
          }

          return (
            <button
              key={`${question.id}_opt_${idx}`}
              type="button"
              disabled={isAnswered}
              onClick={() => onSelectOption(idx)}
              className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-all ${
                isAnswered ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
              } ${containerClass}`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold font-num ${letterClass}`}
                >
                  {letter}
                </span>
                <span
                  className="font-reading leading-snug"
                  style={{ fontSize: `${optionFontSize}px` }}
                >
                  {optionText}
                </span>
              </div>

              {(isChosenRight || revealAsRight) && (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              )}
              {isChosenWrong && (
                <XCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
              )}
            </button>
          );
        })}
      </div>

      {/* Feedback Banner */}
      <AnimatePresence mode="wait">
        {isAnswered && (
          <motion.div
            key={`${question.id}_${outcome.status}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className={`mt-4 rounded-xl border p-4 ${
              outcome.status === 'correct'
                ? 'border-emerald-300 bg-emerald-50/90 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-100'
                : outcome.status === 'timed_out'
                ? 'border-amber-300 bg-amber-50/90 text-amber-950 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-100'
                : 'border-rose-300 bg-rose-50/90 text-rose-950 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-100'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {outcome.status === 'correct' ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" />
              ) : outcome.status === 'timed_out' ? (
                <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-700 dark:text-rose-400" />
              )}

              <div className="space-y-1 text-sm">
                <p className="font-bold">
                  {outcome.status === 'correct'
                    ? `כל הכבוד! תשובה נכונה (+${outcome.pointsEarned} נקודות)`
                    : outcome.status === 'timed_out'
                    ? 'נגמר הזמן! בדוק את התשובה הנכונה ואת הרמז בטקסט'
                    : 'לא מדויק הפעם — בדוק את הרמז המודגש בטקסט'}
                </p>
                <p className="flex items-start gap-1.5 leading-relaxed opacity-95">
                  <Lightbulb className="mt-1 h-3.5 w-3.5 shrink-0" />
                  <span>{question.explanationHe}</span>
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop / Tablet inline next question button */}
      {isAnswered && (
        <div className="mt-5 hidden justify-end pt-1 lg:flex">
          <button
            type="button"
            onClick={onNextStep}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-teal-800 cursor-pointer dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            <span>
              {isReviewMode
                ? 'חזור לרשימת הטעויות'
                : isLastQuestion
                ? 'לסיכום הסיפור'
                : 'שאלה הבאה'}
            </span>
            <ArrowLeft className="h-4 w-4" />
          </button>
        </div>
      )}
    </section>
  );
}
