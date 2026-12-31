import { useEffect } from 'react';
import { Bookmark, Turtle, Volume2, VolumeX } from 'lucide-react';
import { CompletionOutcome, PresentedCompletion } from '../types/story';

interface BeginnerPaneProps {
  exercise: PresentedCompletion;
  outcome: CompletionOutcome;
  fontScale: number;
  onSelectOption: (idx: number) => void;
  onContinue: () => void;
  /** Reads English text aloud (a word or a whole sentence). */
  autoRead: boolean;
  inlineSlow: boolean;
  onToggleSlow: () => void;
  isSaved?: boolean;
  onToggleSave?: () => void;
  /** Set during a mistakes review session, e.g. 'חזרה על טעויות 2/5'. */
  reviewLabel?: string;
  onExitReview?: () => void;
  onToggleAutoRead: () => void;
  onSpeak: (text: string) => void;
}

/** Splits the sentence into pieces, marking the clue word (case-insensitive, whole word). */
function splitWithClue(sentence: string, clue?: string): { text: string; isClue: boolean }[] {
  const tokens = sentence.split(/(\s+)/);
  const clueWords = (clue ?? '').toLowerCase().split(/\s+/).filter(Boolean);
  return tokens.map((t) => ({
    text: t,
    isClue: clueWords.includes(t.toLowerCase().replace(/[^a-z']/g, '')) && t.trim() !== '',
  }));
}

/** Practice screen for beginners: one word or one short sentence, big text, audio on everything. */
export function BeginnerPane({
  exercise,
  outcome,
  fontScale,
  onSelectOption,
  onContinue,
  autoRead,
  inlineSlow,
  onToggleSlow,
  isSaved = false,
  onToggleSave,
  reviewLabel,
  onExitReview,
  onToggleAutoRead,
  onSpeak,
}: BeginnerPaneProps) {
  const answered = outcome.status !== 'unanswered';
  const isWord = exercise.kind === 'word';
  const mainSize = Math.round((isWord ? 52 : 34) * fontScale);
  const optionSize = Math.round(22 * fontScale);

  useEffect(() => {
    if (!autoRead) return;
    onSpeak(exercise.sentence);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exercise.id]);

  const pieces = splitWithClue(exercise.sentence, exercise.clue);

  return (
    <section className="mx-auto max-w-2xl rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xs sm:p-7 dark:border-slate-800 dark:bg-slate-900">
      {reviewLabel && (
        <div className="mb-3 flex items-center justify-between gap-2 rounded-xl bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
          <span>{reviewLabel}</span>
          <button type="button" onClick={onExitReview} className="min-h-[32px] cursor-pointer px-2 underline">
            סיום החזרה
          </button>
        </div>
      )}
      <p className="text-center text-sm font-semibold text-stone-600 dark:text-slate-300">
        {isWord
          ? 'לחץ על הרמקול, שמע את המילה, ובחר מה הפירוש שלה'
          : 'לחץ על הרמקול, שמע את המשפט, וענה על השאלה'}
      </p>

      <div className="mt-4 flex flex-col items-center gap-3">
        <p
          dir="ltr"
          lang="en"
          data-tour="beginner-item"
          className="font-reading text-center font-bold leading-snug text-stone-900 dark:text-slate-50"
          style={{ fontSize: `${mainSize}px` }}
        >
          {isWord
            ? exercise.sentence
            : pieces.map((p, i) =>
                p.text.trim() === '' ? (
                  <span key={i}>{p.text}</span>
                ) : (
                  <button
                    key={i}
                    type="button"
                    onClick={() => onSpeak(p.text.replace(/[^A-Za-z']/g, ''))}
                    aria-label={`השמע ${p.text}`}
                    className={`cursor-pointer rounded-md px-0.5 ${
                      answered && p.isClue
                        ? 'bg-amber-200 text-amber-950 dark:bg-amber-500/40 dark:text-amber-50'
                        : ''
                    }`}
                  >
                    {p.text}
                  </button>
                ),
              )}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => onSpeak(exercise.sentence)}
            aria-label="השמע שוב"
            className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl bg-teal-700 px-6 py-3 text-base font-bold text-white cursor-pointer active:scale-95 dark:bg-teal-600"
          >
            <Volume2 className="h-5 w-5" />
            <span>השמע</span>
          </button>
          <button
            type="button"
            onClick={onToggleSlow}
            aria-pressed={inlineSlow}
            aria-label={inlineSlow ? 'הקראה איטית פעילה' : 'הפעל הקראה איטית'}
            title={inlineSlow ? 'איטי (0.7x) פעיל' : 'הקראה איטית'}
            className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border ${
              inlineSlow
                ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                : 'border-stone-300 text-stone-600 dark:border-slate-600 dark:text-slate-300'
            }`}
          >
            <Turtle className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={onToggleAutoRead}
            aria-pressed={autoRead}
            aria-label={autoRead ? 'הקראה אוטומטית פועלת, לחץ להשתקה' : 'הקראה אוטומטית כבויה, לחץ להפעלה'}
            title={autoRead ? 'הקראה אוטומטית פועלת' : 'הקראה אוטומטית כבויה'}
            className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border ${
              autoRead
                ? 'border-teal-700 text-teal-800 dark:border-teal-500 dark:text-teal-300'
                : 'border-stone-300 text-stone-500 dark:border-slate-600 dark:text-slate-400'
            }`}
          >
            {autoRead ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
          </button>
          {isWord && onToggleSave && (
            <button
              type="button"
              onClick={onToggleSave}
              aria-pressed={isSaved}
              aria-label={isSaved ? 'הסר מהכרטיסיות' : 'שמור לכרטיסיות'}
              title={isSaved ? 'נשמר לכרטיסיות' : 'שמור לכרטיסיות'}
              className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border ${
                isSaved
                  ? 'border-amber-500 bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300'
                  : 'border-stone-300 text-stone-500 dark:border-slate-600 dark:text-slate-400'
              }`}
            >
              <Bookmark className={`h-5 w-5 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          )}
        </div>
        {!isWord && (
          <p className="text-xs text-stone-500 dark:text-slate-400">אפשר ללחוץ גם על כל מילה כדי לשמוע אותה</p>
        )}
      </div>

      <p className="mt-5 text-center text-lg font-bold text-stone-800 dark:text-slate-100">
        {exercise.promptHe}
      </p>

      <div data-tour="options" className="mt-3 space-y-3">
        {exercise.options.map((text, idx) => {
          const isCorrect = idx === exercise.correctIndex;
          const chosen =
            (outcome.status === 'correct' || outcome.status === 'incorrect') &&
            outcome.selectedIndex === idx;
          let cls =
            'border-stone-300 bg-white text-stone-900 hover:border-teal-600 hover:bg-teal-50/50 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100';
          if (answered && isCorrect) cls = 'border-emerald-600 bg-emerald-600 text-white';
          else if (answered && chosen) cls = 'border-rose-600 bg-rose-600 text-white';
          else if (answered)
            cls =
              'border-stone-200/60 bg-stone-50/70 text-stone-500 opacity-75 dark:border-slate-800/60 dark:bg-slate-950/30 dark:text-slate-400';
          return (
            <button
              key={`${exercise.id}_${idx}`}
              type="button"
              disabled={answered}
              onClick={() => onSelectOption(idx)}
              className={`flex min-h-[60px] w-full items-center justify-center rounded-2xl border px-4 py-3 text-center font-semibold transition-all ${
                answered ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
              } ${cls}`}
              style={{ fontSize: `${optionSize}px` }}
            >
              {text}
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
          <div>
            <div className="space-y-1.5 text-base">
              <p className="font-bold">
                {outcome.status === 'correct'
                  ? `כל הכבוד! תשובה נכונה (+${outcome.pointsEarned} נקודות)`
                  : outcome.status === 'timed_out'
                  ? 'נגמר הזמן. התשובה הנכונה מסומנת בירוק.'
                  : 'לא נורא, ננסה שוב בפעם הבאה. התשובה הנכונה מסומנת בירוק.'}
              </p>
              {!isWord && <p className="opacity-90">תרגום: {exercise.sentenceHe}</p>}
              <p className="opacity-95">{exercise.explanationHe}</p>
            </div>
          </div>
        </div>
      )}

      {answered && (
        <div className="mt-5">
          <button
            type="button"
            onClick={onContinue}
            className="inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-teal-700 px-5 py-3 text-base font-bold text-white hover:bg-teal-800 cursor-pointer dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            <span>המשך</span>
          </button>
        </div>
      )}
    </section>
  );
}
