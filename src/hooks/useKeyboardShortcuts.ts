import { useEffect } from 'react';

interface UseKeyboardShortcutsOptions {
  enabled: boolean;
  isAnswered: boolean;
  optionCount: number;
  onSelectOption: (index: number) => void;
  onNext: () => void;
  onReplayAudio?: () => void;
}

const LETTER_KEYS: Record<string, number> = {
  a: 0,
  b: 1,
  c: 2,
  d: 3,
  e: 4,
};

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

/**
 * True when the current question card is actually on screen. Answer keys stay
 * dead while the user is reading the passage above it, so a stray letter can
 * never submit an answer they cannot see.
 */
function answerSurfaceVisible(): boolean {
  if (typeof document === 'undefined') return false;
  const el = document.querySelector('[data-answer-surface]');
  if (!el) return false;
  const rect = el.getBoundingClientRect();
  const viewport = window.innerHeight || 0;
  return rect.height > 0 && rect.bottom > 0 && rect.top < viewport;
}

/**
 * Desktop/tablet keyboard shortcuts:
 * - 1-4 (or A-D) picks an answer before answering
 * - Enter / Space advances after answering
 * - R replays audio
 */
export function useKeyboardShortcuts({
  enabled,
  isAnswered,
  optionCount,
  onSelectOption,
  onNext,
  onReplayAudio,
}: UseKeyboardShortcutsOptions) {
  useEffect(() => {
    if (!enabled) return;
    const handler = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(e.target)) return;
      const key = e.key.toLowerCase();

      if (key === 'r' && onReplayAudio) {
        e.preventDefault();
        onReplayAudio();
        return;
      }

      if (isAnswered) {
        if (key === 'enter' || key === ' ') {
          e.preventDefault();
          onNext();
        }
        return;
      }

      if (key >= '1' && key <= '5') {
        if (!answerSurfaceVisible()) return;
        const idx = Number(key) - 1;
        if (idx < optionCount) {
          e.preventDefault();
          onSelectOption(idx);
        }
        return;
      }

      if (key in LETTER_KEYS) {
        if (!answerSurfaceVisible()) return;
        const idx = LETTER_KEYS[key];
        if (idx < optionCount) {
          e.preventDefault();
          onSelectOption(idx);
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [enabled, isAnswered, optionCount, onSelectOption, onNext, onReplayAudio]);
}
