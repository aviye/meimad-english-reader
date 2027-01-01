import { useMemo, useState } from 'react';
import { Award, CheckCircle2, RotateCcw, Turtle, Volume2, XCircle } from 'lucide-react';
import type { PronLesson } from '../data/pronunciation';
import { speakText } from '../utils/speakOnce';

interface QuizQuestion {
  target: string;
  options: string[];
  correctIndex: number;
  hintHe?: string;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Builds up to 5 listening quiz questions from the lesson's contrast pairs and example groups. */
function buildLessonQuiz(lesson: PronLesson): QuizQuestion[] {
  const allWords: string[] = [];
  const seen = new Set<string>();
  const addWord = (w: string) => {
    const clean = w.trim();
    const k = clean.toLowerCase();
    if (!clean || seen.has(k)) return;
    seen.add(k);
    allWords.push(clean);
  };

  const pairItems: { a: string; b: string; noteHe?: string }[] = [];
  for (const s of lesson.sections) {
    for (const pair of s.pairs ?? []) {
      addWord(pair.a.en);
      addWord(pair.b.en);
      if (pair.a.en.toLowerCase() !== pair.b.en.toLowerCase()) {
        pairItems.push({ a: pair.a.en, b: pair.b.en, noteHe: pair.noteHe });
      }
    }
    for (const grp of s.groups ?? []) {
      for (const it of grp.items) addWord(it.en);
    }
  }

  const questions: QuizQuestion[] = [];
  const usedTargets = new Set<string>();

  // Prioritize contrast pairs (most educational for ear training).
  for (const pr of shuffle(pairItems)) {
    if (questions.length >= 3) break;
    const pickA = Math.random() < 0.5;
    const target = pickA ? pr.a : pr.b;
    const distractor = pickA ? pr.b : pr.a;
    if (usedTargets.has(target.toLowerCase())) continue;
    usedTargets.add(target.toLowerCase());
    const others = shuffle(
      allWords.filter(
        (w) => w.toLowerCase() !== target.toLowerCase() && w.toLowerCase() !== distractor.toLowerCase()
      )
    ).slice(0, 1);
    const options = shuffle([target, distractor, ...others]);
    questions.push({
      target,
      options,
      correctIndex: options.indexOf(target),
      hintHe: pr.noteHe,
    });
  }

  // Fill up to 5 questions from remaining lesson words.
  for (const target of shuffle(allWords)) {
    if (questions.length >= 5) break;
    if (usedTargets.has(target.toLowerCase())) continue;
    const distractors = shuffle(allWords.filter((w) => w.toLowerCase() !== target.toLowerCase())).slice(0, 2);
    if (distractors.length < 2) continue;
    usedTargets.add(target.toLowerCase());
    const options = shuffle([target, ...distractors]);
    questions.push({
      target,
      options,
      correctIndex: options.indexOf(target),
    });
  }

  return questions;
}

interface PronunciationQuizProps {
  lesson: PronLesson;
  slow: boolean;
  passedBefore: boolean;
  onPass: () => void;
}

export function PronunciationQuiz({ lesson, slow, passedBefore, onPass }: PronunciationQuizProps) {
  const [attempt, setAttempt] = useState(0);
  const [started, setStarted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = useMemo(() => buildLessonQuiz(lesson), [lesson, attempt]);
  if (questions.length === 0) return null;

  const q = questions[idx];
  const passThreshold = Math.ceil(questions.length * 0.6);

  const start = () => {
    setStarted(true);
    setIdx(0);
    setChosen(null);
    setCorrectCount(0);
    setFinished(false);
    void speakText(questions[0].target, slow);
  };

  const restart = () => {
    setAttempt((a) => a + 1);
    setStarted(true);
    setIdx(0);
    setChosen(null);
    setCorrectCount(0);
    setFinished(false);
  };

  const pick = (optIdx: number) => {
    if (chosen !== null) return;
    setChosen(optIdx);
    if (optIdx === q.correctIndex) {
      setCorrectCount((c) => c + 1);
    }
  };

  const next = () => {
    if (idx < questions.length - 1) {
      const nextIdx = idx + 1;
      setIdx(nextIdx);
      setChosen(null);
      void speakText(questions[nextIdx].target, slow);
    } else {
      setFinished(true);
      if (correctCount >= passThreshold) {
        onPass();
      }
    }
  };

  if (!started) {
    return (
      <section className="rounded-2xl border border-teal-200 bg-teal-50/70 p-4 dark:border-teal-800/80 dark:bg-teal-950/30">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="flex items-center gap-2 text-base font-bold text-stone-900 dark:text-slate-50">
              <Award className={`h-4.5 w-4.5 ${passedBefore ? 'text-emerald-600 dark:text-emerald-400' : 'text-teal-700 dark:text-teal-400'}`} />
              <span>{passedBefore ? 'בחן את עצמך (הושלם!)' : 'בחן את עצמך'}</span>
            </h3>
            <p className="mt-0.5 text-xs text-stone-600 dark:text-slate-300">
              {questions.length} שאלות שמיעה קצרות מתוך המילים של השיעור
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
          <strong className="font-num">{questions.length}</strong> שאלות.
          {passed ? ' השיעור סומן כהושלם.' : ' נסה שוב כדי לסמן שליטה בשיעור.'}
        </p>
        <button
          type="button"
          onClick={restart}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-sm font-bold text-white cursor-pointer hover:bg-teal-800 dark:bg-teal-600"
        >
          <RotateCcw className="h-4 w-4" />
          <span>נסה סט חדש</span>
        </button>
      </section>
    );
  }

  return (
    <section className="space-y-3 rounded-2xl border border-teal-200 bg-white p-4 dark:border-teal-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-stone-500 dark:text-slate-400">
        <span>בוחן שמיעה</span>
        <span className="font-num" dir="ltr">
          {idx + 1} / {questions.length}
        </span>
      </div>
      <p className="text-sm font-bold text-stone-800 dark:text-slate-100">
        הקשב למילה ובחר את הכתיב הנכון:
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => void speakText(q.target, false)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-teal-700 px-4 py-2 text-sm font-bold text-white cursor-pointer hover:bg-teal-800 dark:bg-teal-600"
        >
          <Volume2 className="h-4 w-4" />
          <span>השמע</span>
        </button>
        <button
          type="button"
          onClick={() => void speakText(q.target, true)}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-700 cursor-pointer hover:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          <Turtle className="h-4 w-4 text-teal-700 dark:text-teal-400" />
          <span>לאט</span>
        </button>
      </div>
      <div dir="ltr" className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {q.options.map((opt, oi) => {
          const isRight = oi === q.correctIndex;
          const isPicked = oi === chosen;
          let cls =
            'border-stone-300 bg-[#FAF9F5] text-stone-900 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100';
          if (chosen !== null && isRight) {
            cls = 'border-emerald-600 bg-emerald-600 text-white';
          } else if (chosen !== null && isPicked) {
            cls = 'border-rose-600 bg-rose-600 text-white';
          } else if (chosen !== null) {
            cls = 'border-stone-200 bg-stone-50 text-stone-400 opacity-75 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';
          }
          return (
            <button
              key={`${idx}_${opt}`}
              type="button"
              disabled={chosen !== null}
              onClick={() => pick(oi)}
              className={`inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2 font-reading text-base font-bold transition-colors ${
                chosen === null ? 'cursor-pointer' : 'cursor-default'
              } ${cls}`}
            >
              <span>{opt}</span>
              {chosen !== null && isRight && <CheckCircle2 className="h-4 w-4 shrink-0" />}
              {chosen !== null && isPicked && !isRight && <XCircle className="h-4 w-4 shrink-0" />}
            </button>
          );
        })}
      </div>
      {chosen !== null && (
        <div className="space-y-2 pt-1">
          {q.hintHe && (
            <p className="text-xs text-stone-600 dark:text-slate-300" dir="rtl">
              {q.hintHe}
            </p>
          )}
          <button
            type="button"
            onClick={next}
            className="min-h-[44px] w-full rounded-xl bg-teal-700 px-4 py-2 text-sm font-bold text-white cursor-pointer hover:bg-teal-800 dark:bg-teal-600"
          >
            {idx < questions.length - 1 ? 'שאלה הבאה' : 'סיום וצפייה בציון'}
          </button>
        </div>
      )}
    </section>
  );
}
