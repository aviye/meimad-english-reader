import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  EyeOff,
  Lightbulb,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  Volume2,
} from 'lucide-react';
import {
  AnswerOutcome,
  AudioState,
  LEVEL_LABELS_HE,
  PresentedStory,
} from '../types/story';

interface PassagePaneProps {
  story: PresentedStory;
  evidenceIndices: number[];
  outcome: AnswerOutcome;
  fontScale: number;
  challengeMode: boolean;
  hideHebrewTitles: boolean;
  audioState: AudioState;
  storyChangedNotice: boolean;
  onTogglePlayPause: () => void;
  onReplay: () => void;
  onPronounceWord: (word: string) => void;
  onDisableChallengeMode: () => void;
  onSkipStory: () => void;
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
  onTogglePlayPause,
  onReplay,
  onPronounceWord,
  onDisableChallengeMode,
  onSkipStory,
}: PassagePaneProps) {
  const [wordBankExpanded, setWordBankExpanded] = useState(true);
  const sentenceRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  const isAnswered = outcome.status !== 'unanswered';
  const needsEvidenceAttention =
    outcome.status === 'incorrect' || outcome.status === 'timed_out';

  const isPlaying =
    audioState.status === 'playing_google' || audioState.status === 'playing_device';
  const isLoading = audioState.status === 'loading';
  const isPaused = audioState.status === 'paused';

  // Auto-scroll to the primary supporting sentence when wrong or timed out
  useEffect(() => {
    if (!needsEvidenceAttention || evidenceIndices.length === 0) return;
    const targetIdx = evidenceIndices[0];
    const el = sentenceRefs.current[targetIdx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [needsEvidenceAttention, evidenceIndices, story.id]);

  const baseEnglishPx = Math.round(18 * fontScale);

  const renderTtsControls = () => (
    <div data-tour="audio" className="flex shrink-0 items-center gap-1.5" title={audioState.statusMessageHe}>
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

        {/* English Story Reading Surface — Each sentence on its own line */}
        <article
          dir="ltr"
          lang="en"
          className="font-reading mt-4 max-w-[68ch] rounded-xl border border-stone-200/80 bg-white/95 p-5 leading-[1.85] text-stone-900 sm:p-6 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-100"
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

              return (
                <p
                  key={`${story.id}_s_${idx}`}
                  ref={(el) => {
                    sentenceRefs.current[idx] = el;
                  }}
                  className={`transition-colors duration-200 ${highlightClass}`}
                >
                  {isEvidence && needsEvidenceAttention && (
                    <span
                      dir="rtl"
                      className="mr-2 inline-flex items-center gap-1 rounded bg-amber-200/95 px-2 py-0.5 font-sans text-[11px] font-bold text-amber-950 align-middle dark:bg-amber-800 dark:text-amber-100"
                    >
                      <Lightbulb className="h-3 w-3" />
                      הרמז בטקסט
                    </span>
                  )}
                  {sentence}
                </p>
              );
            })}
          </div>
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
                  {story.wordBank.map((item) => (
                    <button
                      key={item.en}
                      type="button"
                      onClick={() => onPronounceWord(item.en)}
                      className="flex min-h-[44px] items-center justify-between gap-2 rounded-lg border border-stone-200/80 bg-[#FAF9F5] px-3 py-2 text-right transition-colors hover:border-teal-500/60 hover:bg-teal-50/40 cursor-pointer dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-500/50 dark:hover:bg-slate-800"
                      title="הקש לשמיעת המילה באנגלית"
                    >
                      <span className="text-sm font-medium text-stone-700 dark:text-slate-300">
                        {item.he}
                      </span>
                      <span
                        dir="ltr"
                        className="inline-flex items-center gap-1.5 font-reading text-sm font-semibold text-teal-800 dark:text-teal-300"
                      >
                        <Volume2 className="h-3.5 w-3.5 shrink-0 opacity-75" />
                        {item.en}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Distinct story-level switch action separated from Questions card */}
      <div className="flex justify-start">
        <button
          type="button"
          data-tour="skip"
          onClick={onSkipStory}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-dashed border-stone-300 bg-transparent px-4 py-2 text-xs font-semibold text-stone-600 transition-colors hover:border-teal-600 hover:bg-white/70 hover:text-teal-800 cursor-pointer dark:border-slate-700 dark:text-slate-400 dark:hover:border-teal-500 dark:hover:bg-slate-900/70 dark:hover:text-teal-300"
        >
          <Shuffle className="h-3.5 w-3.5" />
          <span>החלף לסיפור אקראי אחר</span>
        </button>
      </div>
    </div>
  );
}
