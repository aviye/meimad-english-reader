import { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Layers,
  RotateCcw,
  Trash2,
  Turtle,
  Volume2,
  X,
} from 'lucide-react';
import { BeginnerMistake, SavedWord } from '../types/story';
import { BEGINNER_WORDS, beginnerItemLabel } from '../data/beginner';
import { speakText, stopSpeaking } from '../utils/speakOnce';

type DeckSource = 'saved' | 'mistakes' | 'random';

interface Flashcard {
  id: string;
  en: string;
  he: string;
  saved?: boolean;
}

interface FlashcardsModalProps {
  isOpen: boolean;
  savedWords: SavedWord[];
  wordMistakes: BeginnerMistake[];
  onClose: () => void;
  onRemoveSavedWord: (en: string) => void;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function FlashcardsModal({
  isOpen,
  savedWords,
  wordMistakes,
  onClose,
  onRemoveSavedWord,
}: FlashcardsModalProps) {
  const defaultSource: DeckSource =
    savedWords.length > 0 ? 'saved' : wordMistakes.length > 0 ? 'mistakes' : 'random';
  const [source, setSource] = useState<DeckSource>(defaultSource);
  const [round, setRound] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [retryQueue, setRetryQueue] = useState<Flashcard[]>([]);
  const [done, setDone] = useState(false);
  const [deckOverride, setDeckOverride] = useState<Flashcard[] | null>(null);

  const baseDeck = useMemo<Flashcard[]>(() => {
    if (source === 'saved') {
      return savedWords.map((w) => ({
        id: `saved_${w.en.toLowerCase()}`,
        en: w.en,
        he: w.he,
        saved: true,
      }));
    }
    if (source === 'mistakes') {
      return wordMistakes
        .map((m) => {
          const lbl = beginnerItemLabel(m.id);
          return lbl ? { id: m.id, en: lbl.en, he: lbl.he } : null;
        })
        .filter((x): x is Flashcard => x !== null);
    }
    return shuffle(BEGINNER_WORDS)
      .slice(0, 12)
      .map((w) => ({ id: w.id, en: w.en, he: w.he }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [source, round, savedWords.length, wordMistakes.length]);

  const deck = deckOverride ?? baseDeck;

  if (!isOpen) return null;

  const resetDeck = (nextSource: DeckSource = source) => {
    stopSpeaking();
    setSource(nextSource);
    setDeckOverride(null);
    setIndex(0);
    setFlipped(false);
    setKnown(0);
    setRetryQueue([]);
    setDone(false);
    setRound((r) => r + 1);
  };

  const current = deck[index];

  const handleGrade = (knewIt: boolean) => {
    if (!current) return;
    stopSpeaking();
    const nextRetry = knewIt ? retryQueue : [...retryQueue, current];
    if (knewIt) setKnown((k) => k + 1);
    else setRetryQueue(nextRetry);

    if (index < deck.length - 1) {
      setIndex((i) => i + 1);
      setFlipped(false);
    } else {
      setDone(true);
    }
  };

  const close = () => {
    stopSpeaking();
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="כרטיסיות אוצר מילים"
      className="fixed inset-0 z-[65] flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={close}
    >
      <div
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-stone-200 bg-[#FAF9F5] p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 border-b border-stone-200 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-lg font-bold text-stone-900 dark:text-slate-50">
              כרטיסיות תרגול
            </h2>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="סגור"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-stone-500 cursor-pointer hover:bg-stone-200/70 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Deck picker */}
        <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl border border-stone-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-950/60">
          {([
            { id: 'saved', label: `שמורות (${savedWords.length})` },
            { id: 'mistakes', label: `טעויות (${wordMistakes.length})` },
            { id: 'random', label: 'אקראי (12)' },
          ] as const).map((tab) => {
            const active = source === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => resetDeck(tab.id)}
                className={`min-h-[38px] rounded-lg px-2 py-1 text-xs font-bold cursor-pointer transition-colors ${
                  active
                    ? 'bg-teal-700 text-white dark:bg-teal-600'
                    : 'text-stone-600 hover:bg-stone-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {deck.length === 0 ? (
          <div className="py-10 text-center">
            <Bookmark className="mx-auto h-9 w-9 text-stone-400" />
            <p className="mt-3 text-base font-bold text-stone-800 dark:text-slate-100">
              {source === 'saved' ? 'עדיין לא שמרת מילים' : 'אין מילים בטעויות'}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-stone-500 dark:text-slate-400">
              {source === 'saved'
                ? 'לחץ על סמל הסימנייה ליד מילה במחסן המילים של סיפור כדי לשמור אותה לכרטיסיות.'
                : 'מילים שתטעה בהן במסלול המילים יופיעו כאן אוטומטית.'}
            </p>
            <button
              type="button"
              onClick={() => resetDeck('random')}
              className="mt-4 min-h-[42px] rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white cursor-pointer hover:bg-teal-800"
            >
              תרגל 12 מילים אקראיות
            </button>
          </div>
        ) : done ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-600 dark:text-emerald-400" />
            <h3 className="mt-3 text-xl font-bold text-stone-900 dark:text-slate-50">
              סיימת את החפיסה!
            </h3>
            <p className="mt-1 text-sm text-stone-600 dark:text-slate-300">
              ידעת <strong className="font-num">{known}</strong> מתוך{' '}
              <strong className="font-num">{deck.length}</strong> מילים.
            </p>
            {retryQueue.length > 0 && (
              <p className="mt-1 text-xs text-amber-700 dark:text-amber-400">
                סימנת <span className="font-num font-bold">{retryQueue.length}</span> מילים לעוד חזרה.
              </p>
            )}
            <div className="mt-5 flex flex-col gap-2">
              {retryQueue.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setDeckOverride(retryQueue);
                    setIndex(0);
                    setFlipped(false);
                    setKnown(0);
                    setRetryQueue([]);
                    setDone(false);
                  }}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-bold text-white cursor-pointer hover:bg-amber-700"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>חזור על {retryQueue.length} שסימנת</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => resetDeck(source)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white cursor-pointer hover:bg-teal-800"
              >
                <RotateCcw className="h-4 w-4" />
                <span>סבב חדש</span>
              </button>
            </div>
          </div>
        ) : (
          current && (
            <div className="mt-4 space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold text-stone-500 dark:text-slate-400">
                <span className="font-num">
                  כרטיס {index + 1} מתוך {deck.length}
                </span>
                {current.saved && (
                  <button
                    type="button"
                    onClick={() => {
                      onRemoveSavedWord(current.en);
                      if (deck.length <= 1) resetDeck('saved');
                      else if (index >= deck.length - 1) setIndex((i) => Math.max(0, i - 1));
                    }}
                    className="inline-flex items-center gap-1 text-rose-600 cursor-pointer hover:underline dark:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    הסר מהשמורות
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="flex min-h-[190px] w-full flex-col items-center justify-center rounded-2xl border-2 border-teal-200 bg-white p-6 text-center shadow-xs transition-colors hover:border-teal-400 cursor-pointer dark:border-teal-800 dark:bg-slate-950/80"
              >
                {!flipped ? (
                  <>
                    <span dir="ltr" lang="en" className="font-reading text-3xl font-bold text-stone-900 dark:text-slate-50">
                      {current.en}
                    </span>
                    <span className="mt-4 text-xs font-semibold text-teal-700 dark:text-teal-400">
                      לחץ כדי לגלות את הפירוש
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-2xl font-bold text-teal-800 dark:text-teal-300">
                      {current.he}
                    </span>
                    <span dir="ltr" lang="en" className="mt-2 font-reading text-sm text-stone-500 dark:text-slate-400">
                      {current.en}
                    </span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => void speakText(current.en, false)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-bold text-stone-700 cursor-pointer hover:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <Volume2 className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                  השמע
                </button>
                <button
                  type="button"
                  onClick={() => void speakText(current.en, true)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-700 cursor-pointer hover:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <Turtle className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                  לאט
                </button>
              </div>

              {flipped ? (
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleGrade(false)}
                    className="min-h-[48px] rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-bold text-amber-900 cursor-pointer hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200"
                  >
                    עוד חזרה
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGrade(true)}
                    className="min-h-[48px] rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white cursor-pointer hover:bg-emerald-700"
                  >
                    ידעתי!
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  className="min-h-[48px] w-full rounded-xl bg-teal-700 px-4 py-2 text-sm font-bold text-white cursor-pointer hover:bg-teal-800 dark:bg-teal-600"
                >
                  הצג פירוש
                </button>
              )}
            </div>
          )
        )}
      </div>
    </div>
  );
}
