import { useState } from 'react';
import { Award, CheckCircle2, RotateCcw, Volume2, XCircle } from 'lucide-react';
import type { LessonQuizQuestion } from '../data/pronunciation';
import { speakText } from '../utils/speakOnce';

interface Props {
  quiz: LessonQuizQuestion[];
  slow: boolean;
  passedBefore: boolean;
  onPass: () => void;
}

/** Hebrew text (option or prompt) needs RTL; English needs LTR. */
const HEBREW = /[\u0590-\u05FF]/;
const dirFor = (text: string) => (HEBREW.test(text) ? 'rtl' : 'ltr');

/**
 * Authored quiz for a grammar lesson: fixed questions, one explanation each.
 * Passing (60%) marks the lesson as mastered, exactly like the listening quiz does
 * for the pronunciation lessons.
 */
export function LessonQuiz({ quiz, slow, passedBefore, onPass }: Props) {
  const [started, setStarted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  if (quiz.length === 0) return null;

  const passThreshold = Math.ceil(quiz.length * 0.6);
  const q = quiz[idx];

  const start = () => {
    setStarted(true);
    setIdx(0);
    setChosen(null);
    setCorrectCount(0);
    setFinished(false);
  };

  const pick = (optionIdx: number) => {
    if (chosen !== null) return;
    setChosen(optionIdx);
    if (optionIdx === q.correctIndex) setCorrectCount((c) => c + 1);
  };

  const next = () => {
    if (idx < quiz.length - 1) {
      setIdx((i) => i + 1);
      setChosen(null);
    } else {
      setFinished(true);
      if (correctCount >= passThreshold) onPass();
    }
  };

  const spokenSentence = () => {
    if (!q.sentenceEn) return '';
    if (chosen === null) return q.sentenceEn.replace('___', 'blank');
    return q.sentenceEn.replace('___', q.options[q.correctIndex] ?? '');
  };

  if (!started) {
    return (
      <section className="rounded-2xl border border-teal-200 bg-teal-50/70 p-4 dark:border-teal-800/80 dark:bg-teal-950/30">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="flex items-center gap-2 text-base font-bold text-stone-900 dark:text-slate-50">
              <Award
                className={`h-4.5 w-4.5 ${
                  passedBefore ? 'text-emerald-600 dark:text-emerald-400' : 'text-teal-700 dark:text-teal-400'
                }`}
              />
              <span>{passedBefore ? 'בחן את עצמך (הושלם!)' : 'בחן את עצמך'}</span>
            </h3>
            <p className="mt-0.5 text-xs text-stone-600 dark:text-slate-300">
              {quiz.length} שאלות קצרות על השיעור, עם הסבר לכל תשובה
            </p>
          </div>
          <button
            type="button"
            onClick={start}
            className="min-h-[42px] shrink-0 rounded-xl bg-teal-700 px-4 py-2 text-sm font-bold text-white cursor-pointer hover:bg-teal-800 dark:bg-teal-600"
          >
            {passedBefore ? 'תרגל שוב' : 'התחל בוחן'}
          </button>
        </div>
      </section>
    );
  }

  if (finished) {
    const passed = correctCount >= passThreshold;
    return (
      <section className="space-y-3 rounded-2xl border border-stone-200 bg-white p-5 text-center dark:border-slate-700 dark:bg-slate-900">
        <div
          className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl ${
            passed
              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
              : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
          }`}
        >
          <Award className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-bold text-stone-900 dark:text-slate-50">
          {passed ? 'כל הכבוד! שלטת בשיעור' : 'כמעט שם!'}
        </h3>
        <p className="text-sm text-stone-600 dark:text-slate-300">
          ענית נכון על <strong className="font-num">{correctCount}</strong> מתוך{' '}
          <strong className="font-num">{quiz.length}</strong> שאלות.
          {passed ? ' השיעור סומן כהושלם.' : ' קרא שוב את השיעור ונסה שוב.'}
        </p>
        <button
          type="button"
          onClick={start}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-sm font-bold text-white cursor-pointer hover:bg-teal-800 dark:bg-teal-600"
        >
          <RotateCcw className="h-4 w-4" />
          <span>נסה שוב</span>
        </button>
      </section>
    );
  }

  return (
    <section className="space-y-3 rounded-2xl border border-teal-200 bg-white p-4 dark:border-teal-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-stone-500 dark:text-slate-400">
        <span>בוחן השיעור</span>
        <span className="font-num" dir="ltr">
          {idx + 1} / {quiz.length}
        </span>
      </div>

      {q.sentenceEn && (
        <div className="flex items-start justify-between gap-2 rounded-xl bg-[#FAF9F5] px-3 py-2.5 dark:bg-slate-950/60">
          <p dir="ltr" className="font-reading text-lg font-semibold leading-relaxed text-stone-900 dark:text-slate-100">
            {q.sentenceEn}
          </p>
          <button
            type="button"
            onClick={() => void speakText(spokenSentence(), slow)}
            aria-label="השמע את המשפט"
            title="השמע את המשפט"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-stone-300 bg-white text-teal-700 hover:border-teal-600 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-teal-300"
          >
            <Volume2 className="h-4 w-4" />
          </button>
        </div>
      )}

      <p className="text-sm font-bold text-stone-800 dark:text-slate-100" dir="rtl">
        {q.promptHe}
      </p>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {q.options.map((opt, oi) => {
          const isRight = oi === q.correctIndex;
          const isPicked = oi === chosen;
          let cls =
            'border-stone-300 bg-[#FAF9F5] text-stone-900 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100';
          if (chosen !== null && isRight) cls = 'border-emerald-600 bg-emerald-600 text-white';
          else if (chosen !== null && isPicked) cls = 'border-rose-600 bg-rose-600 text-white';
          else if (chosen !== null)
            cls = 'border-stone-200 bg-stone-50 text-stone-400 opacity-75 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';
          return (
            <button
              key={`${idx}_${oi}`}
              type="button"
              disabled={chosen !== null}
              onClick={() => pick(oi)}
              dir={dirFor(opt)}
              className={`inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-semibold transition-colors ${
                chosen === null ? 'cursor-pointer' : 'cursor-default'
              } ${cls}`}
            >
              <span className={HEBREW.test(opt) ? '' : 'font-reading'}>{opt}</span>
              {chosen !== null && isRight && <CheckCircle2 className="h-4 w-4 shrink-0" />}
              {chosen !== null && isPicked && !isRight && <XCircle className="h-4 w-4 shrink-0" />}
            </button>
          );
        })}
      </div>

      {chosen !== null && (
        <div className="space-y-2 pt-1">
          <p
            className={`rounded-xl px-3 py-2 text-xs leading-relaxed ${
              chosen === q.correctIndex
                ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                : 'bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200'
            }`}
            dir="rtl"
          >
            {q.explanationHe}
          </p>
          <button
            type="button"
            onClick={next}
            className="min-h-[44px] w-full rounded-xl bg-teal-700 px-4 py-2 text-sm font-bold text-white cursor-pointer hover:bg-teal-800 dark:bg-teal-600"
          >
            {idx < quiz.length - 1 ? 'שאלה הבאה' : 'סיום וצפייה בציון'}
          </button>
        </div>
      )}
    </section>
  );
}
