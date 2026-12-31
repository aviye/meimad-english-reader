import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  ChevronDown,
  ChevronUp,
  EyeOff,
  Filter,
  Lightbulb,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  Turtle,
  Volume2,
} from 'lucide-react';
import {
  AnswerOutcome,
  AudioState,
  LEVEL_LABELS_HE,
  PresentedStory,
  SavedWord,
} from '../types/story';
import { isWordSaved } from '../utils/progress';

interface PassagePaneProps {
  story: PresentedStory;
  evidenceIndices: number[];
  outcome: AnswerOutcome;
  fontScale: number;
  challengeMode: boolean;
  hideHebrewTitles: boolean;
  audioState: AudioState;
  storyChangedNotice: boolean;
  inlineSlow: boolean;
  savedWords: SavedWord[];
  categories?: string[];
  selectedCategory?: string;
  onSelectCategory?: (category: string) => void;
  onToggleSlow: () => void;
  onTogglePlayPause: () => void;
  onReplay: () => void;
  onStartFromSentence: (sentenceIndex: number) => void;
  onPronounceWord: (word: string) => void;
  onToggleSaveWord: (word: { en: string; he: string; storyId?: string }) => void;
  onDisableChallengeMode: () => void;
  onSkipStory: () => void;
}

function cleanWordToken(raw: string): string {
  return raw.replace(/^[^A-Za-z']+|[^A-Za-z']+$/g, '');
}

export function PassagePane({
  story,
  evidenceIndices,
  outcome,
  fontScale,
  challengeMode,
  hideHebrewTitles,
  audioState,
  storyChangedNotice,
  inlineSlow,
  savedWords,
  categories,
  selectedCategory = 'ALL',
  onSelectCategory,
  onToggleSlow,
  onTogglePlayPause,
  onReplay,
  onStartFromSentence,
  onPronounceWord,
  onToggleSaveWord,
  onDisableChallengeMode,
  onSkipStory,
}: PassagePaneProps) {
  const [wordBankExpanded, setWordBankExpanded] = useState(true);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [tappedWord, setTappedWord] = useState<string | null>(null);
  const sentenceRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  const isAnswered = outcome.status !== 'unanswered';
  const needsEvidenceAttention =
    outcome.status === 'incorrect' || outcome.status === 'timed_out';

  const isPlaying =
    audioState.status === 'playing_google' || audioState.status === 'playing_device';
  const isLoading = audioState.status === 'loading';
  const isPaused = audioState.status === 'paused';

  const wordBankSet = useMemo(() => {
    const set = new Set<string>();
    for (const item of story.wordBank) {
      for (const part of item.en.toLowerCase().split(/\s+/)) {
        const cleaned = cleanWordToken(part);
        if (cleaned.length >= 2) set.add(cleaned);
      }
    }
    return set;
  }, [story.wordBank]);

  useEffect(() => {
    if (!needsEvidenceAttention || evidenceIndices.length === 0) return;
    const targetIdx = evidenceIndices[0];
    const el = sentenceRefs.current[targetIdx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [needsEvidenceAttention, evidenceIndices, story.id]);

  useEffect(() => {
    if (!tappedWord) return;
    const t = window.setTimeout(() => setTappedWord(null), 900);
    return () => window.clearTimeout(t);
  }, [tappedWord]);

  const baseEnglishPx = Math.round(18 * fontScale);

  const handleWordTap = (raw: string) => {
    const clean = cleanWordToken(raw);
    if (!clean) return;
    setTappedWord(clean.toLowerCase());
    onPronounceWord(clean);
  };

  const renderTtsControls = () => (
    <div data-tour="audio" className="flex shrink-0 items-center gap-1.5" title={audioState.statusMessageHe}>
      <button
        type="button"
        onClick={onToggleSlow}
        aria-pressed={inlineSlow}
        aria-label={inlineSlow ? 'הקראה איטית פעילה' : 'הפעל הקראה איטית'}
        title={inlineSlow ? 'איטי (0.7x) פעיל' : 'הקראה איטית'}
        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
          inlineSlow
            ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
            : 'border-stone-300 bg-white text-stone-600 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
        }`}
      >
        <Turtle className="h-4 w-4" />
      </button>

      <button
        type="button"
        onClick={onTogglePlayPause}
        disabled={isLoading}
        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors cursor-pointer disabled:opacity-60 ${
          isPlaying
            ? 'border-teal-700 bg-teal-700 text-white hover:bg-teal-800 dark:border-teal-500 dark:bg-teal-600'
            : 'border-stone-300 bg-white text-teal-700 hover:border-teal-600 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-800 dark:text-teal-300 dark:hover:bg-slate-700'
        }`}
        aria-label={
          isLoading
            ? 'טוען הקראה'
            : isPlaying
            ? 'השהה הקראה'
            : isPaused
            ? 'המשך הקראה'
            : 'הקרא סיפור'
        }
        title={
          isLoading
            ? 'טוען הקראה...'
            : isPlaying
            ? 'השהה הקראה'
            : isPaused
            ? 'המשך הקראה'
            : 'הקרא סיפור'
        }
      >
        {isLoading ? (
          <Loader2 className="h-4.5 w-4.5 animate-spin" />
        ) : isPlaying ? (
          <Pause className="h-4.5 w-4.5" />
        ) : isPaused ? (
          <Play className="h-4.5 w-4.5" />
        ) : (
          <Volume2 className="h-4.5 w-4.5" />
        )}
      </button>

      {(isPlaying || isPaused) && (
        <button
          type="button"
          onClick={onReplay}
          disabled={isLoading}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-300 bg-white text-stone-700 transition-colors hover:border-teal-600 hover:bg-stone-50 disabled:opacity-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          aria-label="הפעל הקראה מההתחלה"
          title="הפעל מההתחלה"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      )}
    </div>
  );

  return (
    <div className="flex flex-col gap-3">
      <section className="flex flex-col rounded-2xl border border-stone-200/90 bg-[#FAF9F5] p-5 shadow-xs sm:p-7 dark:border-slate-800 dark:bg-slate-900">
        {/* Top Metadata + Compact Speaker Button */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs font-semibold text-stone-500 dark:text-slate-400">
              <span>
                {hideHebrewTitles
                  ? `קטע קריאה · ${LEVEL_LABELS_HE[story.level]}`
                  : `${story.categoryHe} · ${LEVEL_LABELS_HE[story.level]}`}
              </span>

              {storyChangedNotice && !isAnswered && (
                <span className="font-semibold text-teal-700 dark:text-teal-400">
                  · נפתח סיפור חדש
                </span>
              )}

              {isAnswered && evidenceIndices.length > 0 && (
                <span
                  className={`inline-flex items-center gap-1 font-semibold ${
                    outcome.status === 'correct'
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-amber-700 dark:text-amber-400'
                  }`}
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  הרמז מודגש בטקסט
                </span>
              )}
            </div>

            {hideHebrewTitles ? (
              <h2 className="text-lg font-bold text-stone-800 dark:text-slate-100">
                קרא את הקטע וענה על השאלות
              </h2>
            ) : (
              <>
                <h2 className="text-xl font-bold leading-snug text-stone-900 sm:text-2xl dark:text-slate-50">
                  {story.titleHe}
                </h2>
                <p className="mt-1 text-sm text-stone-600 dark:text-slate-300">
                  {story.instructionHe}
                </p>
              </>
            )}
          </div>

          {renderTtsControls()}
        </div>

        {/* English Story Reading Surface — Each word is tappable, each sentence can start narration */}
        <article
          dir="ltr"
          lang="en"
          className="font-reading mt-4 max-w-[68ch] rounded-xl border border-stone-200/80 bg-white/95 p-4 leading-[1.85] text-stone-900 sm:p-6 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-100"
          style={{ fontSize: `${baseEnglishPx}px` }}
        >
          <div className="space-y-4">
            {story.sentences.map((sentence, idx) => {
              const isEvidence = isAnswered && evidenceIndices.includes(idx);
              const isSpoken = audioState.activeSentenceIndex === idx;

              let highlightClass = '';
              if (isEvidence && outcome.status === 'correct') {
                highlightClass =
                  'rounded-lg bg-emerald-100/85 px-2.5 py-1.5 text-emerald-950 ring-1 ring-emerald-300/80 dark:bg-emerald-950/60 dark:text-emerald-100 dark:ring-emerald-700/70';
              } else if (isEvidence && needsEvidenceAttention) {
                highlightClass =
                  'rounded-lg bg-amber-100 px-2.5 py-1.5 text-amber-950 ring-1 ring-amber-400/90 dark:bg-amber-950/70 dark:text-amber-100 dark:ring-amber-600/80';
              } else if (isSpoken) {
                highlightClass =
                  'rounded-lg bg-teal-100/80 px-2.5 py-1.5 text-teal-950 dark:bg-teal-950/60 dark:text-teal-100';
              }

              const tokens = sentence.split(/(\s+)/);

              return (
                <p
                  key={`${story.id}_s_${idx}`}
                  ref={(el) => {
                    sentenceRefs.current[idx] = el;
                  }}
                  className={`group transition-colors duration-200 ${highlightClass}`}
                >
                  <button
                    type="button"
                    onClick={() => onStartFromSentence(idx)}
                    aria-label={`הקרא מהמשפט ${idx + 1}`}
                    title="הקרא ממשפט זה"
                    className="mr-1.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-stone-400 align-middle transition-colors hover:bg-teal-50 hover:text-teal-700 cursor-pointer dark:text-slate-500 dark:hover:bg-teal-950/60 dark:hover:text-teal-300"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                  {isEvidence && needsEvidenceAttention && (
                    <span
                      dir="rtl"
                      className="mr-2 inline-flex items-center gap-1 rounded bg-amber-200/95 px-2 py-0.5 font-sans text-[11px] font-bold text-amber-950 align-middle dark:bg-amber-800 dark:text-amber-100"
                    >
                      <Lightbulb className="h-3 w-3" />
                      הרמז בטקסט
                    </span>
                  )}
                  {tokens.map((tok, ti) => {
                    if (!tok.trim()) return <span key={ti}>{tok}</span>;
                    const cleaned = cleanWordToken(tok).toLowerCase();
                    const isBankWord = !challengeMode && cleaned.length >= 2 && wordBankSet.has(cleaned);
                    const isActive = cleaned && tappedWord === cleaned;
                    return (
                      <span
                        key={ti}
                        role="button"
                        tabIndex={0}
                        onClick={() => handleWordTap(tok)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleWordTap(tok);
                          }
                        }}
                        className={`cursor-pointer rounded px-0.5 transition-colors hover:bg-teal-100/70 dark:hover:bg-teal-900/50 ${
                          isActive
                            ? 'bg-teal-200/80 text-teal-950 dark:bg-teal-800/70 dark:text-teal-50'
                            : isBankWord
                            ? 'decoration-teal-600/50 underline decoration-dotted underline-offset-4 dark:decoration-teal-400/50'
                            : ''
                        }`}
                      >
                        {tok}
                      </span>
                    );
                  })}
                </p>
              );
            })}
          </div>
          <p dir="rtl" className="mt-3 font-sans text-[11px] text-stone-400 dark:text-slate-500">
            טיפ: לחץ על כל מילה כדי לשמוע אותה, או על הרמקול שבתחילת משפט כדי להתחיל הקראה ממנו.
          </p>
        </article>

        {/* Collapsible Word Bank ("מילים שיעזרו") */}
        <div className="mt-4" data-tour="wordbank">
          {challengeMode ? (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-200/90 bg-stone-100/70 px-4 py-3 text-sm text-stone-600 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300">
              <span className="flex items-center gap-2 font-medium">
                <EyeOff className="h-4 w-4 text-stone-500 dark:text-slate-400" />
                מצב אתגר פעיל — מחסן המילים מוסתר
              </span>
              <button
                type="button"
                onClick={onDisableChallengeMode}
                className="min-h-[36px] text-xs font-semibold text-teal-700 hover:underline cursor-pointer dark:text-teal-400"
              >
                הצג מילים שיעזרו
              </button>
            </div>
          ) : (
            <div className="rounded-xl border border-stone-200/90 bg-white/80 dark:border-slate-800 dark:bg-slate-950/50">
              <button
                type="button"
                onClick={() => setWordBankExpanded((prev) => !prev)}
                className="flex min-h-[48px] w-full items-center justify-between px-4 py-3 text-right cursor-pointer"
                aria-expanded={wordBankExpanded}
              >
                <span className="text-sm font-bold text-stone-800 dark:text-slate-200">
                  מילים שיעזרו ({story.wordBank.length})
                </span>
                <span className="flex items-center gap-1 text-xs font-medium text-stone-500 dark:text-slate-400">
                  {wordBankExpanded ? 'הסתר' : 'הצג'}
                  {wordBankExpanded ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </span>
              </button>

              {wordBankExpanded && (
                <div className="grid grid-cols-1 gap-2 border-t border-stone-200/80 p-3 sm:grid-cols-2 dark:border-slate-800">
                  {story.wordBank.map((item) => {
                    const saved = isWordSaved(savedWords, item.en);
                    return (
                      <div
                        key={item.en}
                        className="flex min-h-[44px] items-center justify-between gap-1 rounded-lg border border-stone-200/80 bg-[#FAF9F5] pe-1 ps-2 py-1 transition-colors hover:border-teal-500/60 dark:border-slate-800 dark:bg-slate-900"
                      >
                        <button
                          type="button"
                          onClick={() => onPronounceWord(item.en)}
                          className="flex min-w-0 flex-1 items-center justify-between gap-2 py-1 text-right cursor-pointer"
                          title="הקש לשמיעת המילה באנגלית"
                        >
                          <span className="truncate text-sm font-medium text-stone-700 dark:text-slate-300">
                            {item.he}
                          </span>
                          <span
                            dir="ltr"
                            className="inline-flex shrink-0 items-center gap-1 font-reading text-sm font-semibold text-teal-800 dark:text-teal-300"
                          >
                            <Volume2 className="h-3.5 w-3.5 shrink-0 opacity-75" />
                            {item.en}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onToggleSaveWord({ en: item.en, he: item.he, storyId: story.id })
                          }
                          aria-pressed={saved}
                          aria-label={saved ? `הסר ${item.en} מהכרטיסיות` : `שמור ${item.en} לכרטיסיות`}
                          title={saved ? 'נשמר לכרטיסיות' : 'שמור לכרטיסיות'}
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg cursor-pointer transition-colors ${
                            saved
                              ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300'
                              : 'text-stone-400 hover:bg-stone-200/70 hover:text-stone-700 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-200'
                          }`}
                        >
                          <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Story switcher + optional topic filter */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          data-tour="skip"
          onClick={onSkipStory}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-dashed border-stone-300 bg-transparent px-4 py-2 text-xs font-semibold text-stone-600 transition-colors hover:border-teal-600 hover:bg-white/70 hover:text-teal-800 cursor-pointer dark:border-slate-700 dark:text-slate-400 dark:hover:border-teal-500 dark:hover:bg-slate-900/70 dark:hover:text-teal-300"
        >
          <Shuffle className="h-3.5 w-3.5" />
          <span>החלף לסיפור אקראי אחר</span>
        </button>

        {categories && categories.length > 0 && onSelectCategory && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setCategoryOpen((o) => !o)}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                selectedCategory !== 'ALL'
                  ? 'border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/50 dark:text-teal-300'
                  : 'border-stone-300 bg-white text-stone-600 hover:border-teal-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <Filter className="h-3.5 w-3.5" />
              <span>{selectedCategory === 'ALL' ? 'כל הנושאים' : selectedCategory}</span>
            </button>
            {categoryOpen && (
              <div className="absolute bottom-12 left-0 z-20 max-h-60 w-56 overflow-y-auto rounded-xl border border-stone-200 bg-white p-1.5 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('ALL');
                    setCategoryOpen(false);
                  }}
                  className={`flex w-full rounded-lg px-3 py-2 text-right text-xs font-semibold cursor-pointer ${
                    selectedCategory === 'ALL'
                      ? 'bg-teal-700 text-white'
                      : 'text-stone-700 hover:bg-stone-100 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  כל הנושאים
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat);
                      setCategoryOpen(false);
                    }}
                    className={`flex w-full rounded-lg px-3 py-2 text-right text-xs font-semibold cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-teal-700 text-white'
                        : 'text-stone-700 hover:bg-stone-100 dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
