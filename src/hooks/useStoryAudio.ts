import { useCallback, useEffect, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { TextToSpeech } from '@capacitor-community/text-to-speech';
import { AudioState } from '../types/story';
import {
  clearTtsBlobCache,
  createEnUsUtterance,
  fetchGoogleTtsUrl,
  stopDeviceSpeech,
  ttsRate,
} from '../utils/audioCore';

export { ttsRate };

interface AudioChunk {
  sentenceIndex: number;
  text: string;
}

function splitIntoChunks(sentences: string[]): AudioChunk[] {
  const chunks: AudioChunk[] = [];
  sentences.forEach((raw, sentenceIndex) => {
    const clean = raw.trim();
    if (!clean) return;
    if (clean.length <= 180) {
      chunks.push({ sentenceIndex, text: clean });
    } else {
      let rest = clean;
      while (rest.length > 180) {
        const splitAt = rest.lastIndexOf(' ', 180);
        const cut = splitAt > 40 ? splitAt : 180;
        chunks.push({ sentenceIndex, text: rest.slice(0, cut).trim() });
        rest = rest.slice(cut).trim();
      }
      if (rest) chunks.push({ sentenceIndex, text: rest });
    }
  });
  return chunks;
}

export function useStoryAudio(sentences: string[]) {
  const [audioState, setAudioState] = useState<AudioState>({
    status: 'idle',
    activeSentenceIndex: null,
    statusMessageHe: 'מוכן להקראה',
  });

  const chunksRef = useRef<AudioChunk[]>([]);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const currentChunkIdxRef = useRef(0);
  const modeRef = useRef<'native' | 'google' | 'device' | null>(null);
  const isPausedRef = useRef(false);
  const sessionTokenRef = useRef(0);
  const deviceFallbackTimerRef = useRef<number | null>(null);
  const activeRateRef = useRef<number | null>(null);

  const effectiveRate = (override?: number) => override ?? activeRateRef.current ?? ttsRate.value;

  const stop = useCallback(() => {
    sessionTokenRef.current += 1;
    isPausedRef.current = false;
    modeRef.current = null;
    currentChunkIdxRef.current = 0;
    activeRateRef.current = null;

    if (deviceFallbackTimerRef.current !== null) {
      window.clearTimeout(deviceFallbackTimerRef.current);
      deviceFallbackTimerRef.current = null;
    }

    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current.onended = null;
      audioElRef.current.onerror = null;
      audioElRef.current = null;
    }

    stopDeviceSpeech();

    setAudioState({
      status: 'idle',
      activeSentenceIndex: null,
      statusMessageHe: 'מוכן להקראה',
    });
  }, []);

  useEffect(() => {
    chunksRef.current = splitIntoChunks(sentences);
    stop();
  }, [sentences, stop]);

  useEffect(() => {
    return () => {
      stop();
      clearTtsBlobCache();
    };
  }, [stop]);

  const playNativeChunk = useCallback(async (startIdx: number, token: number, rate?: number) => {
    modeRef.current = 'native';

    for (let idx = startIdx; idx < chunksRef.current.length; idx++) {
      if (token !== sessionTokenRef.current || isPausedRef.current) return;

      const chunk = chunksRef.current[idx];
      currentChunkIdxRef.current = idx;

      setAudioState({
        status: 'playing_device',
        activeSentenceIndex: chunk.sentenceIndex,
        statusMessageHe: 'מקריא (קול המכשיר)',
      });

      try {
        await TextToSpeech.speak({
          text: chunk.text,
          lang: 'en-US',
          rate: effectiveRate(rate),
          pitch: 1.0,
          volume: 1.0,
        });
      } catch {
        if (token !== sessionTokenRef.current || isPausedRef.current) return;
        setAudioState({
          status: 'error',
          activeSentenceIndex: null,
          statusMessageHe: 'לא ניתן להפעיל הקראה במכשיר כרגע',
        });
        return;
      }

      if (token !== sessionTokenRef.current || isPausedRef.current) return;
    }

    if (token === sessionTokenRef.current && !isPausedRef.current) {
      modeRef.current = null;
      setAudioState({
        status: 'idle',
        activeSentenceIndex: null,
        statusMessageHe: 'ההקראה הסתיימה',
      });
    }
  }, []);

  const playDeviceChunk = useCallback((idx: number, token: number, rate?: number) => {
    if (token !== sessionTokenRef.current) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setAudioState({
        status: 'error',
        activeSentenceIndex: null,
        statusMessageHe: 'הקראה אינה זמינה במכשיר זה',
      });
      return;
    }

    const chunk = chunksRef.current[idx];
    if (!chunk) {
      setAudioState({
        status: 'idle',
        activeSentenceIndex: null,
        statusMessageHe: 'ההקראה הסתיימה',
      });
      return;
    }

    modeRef.current = 'device';
    currentChunkIdxRef.current = idx;

    setAudioState({
      status: 'playing_device',
      activeSentenceIndex: chunk.sentenceIndex,
      statusMessageHe: 'מקריא (קול המכשיר)',
    });

    const utterance = createEnUsUtterance(chunk.text, effectiveRate(rate));

    utterance.onstart = () => {
      if (token !== sessionTokenRef.current) return;
      setAudioState({
        status: 'playing_device',
        activeSentenceIndex: chunk.sentenceIndex,
        statusMessageHe: 'מקריא (קול המכשיר)',
      });
    };

    utterance.onend = () => {
      if (token !== sessionTokenRef.current || isPausedRef.current) return;
      const next = idx + 1;
      if (next < chunksRef.current.length) {
        playDeviceChunk(next, token, rate);
      } else {
        modeRef.current = null;
        setAudioState({
          status: 'idle',
          activeSentenceIndex: null,
          statusMessageHe: 'ההקראה הסתיימה',
        });
      }
    };

    utterance.onerror = () => {
      if (token !== sessionTokenRef.current || isPausedRef.current) return;
      setAudioState({
        status: 'error',
        activeSentenceIndex: null,
        statusMessageHe: 'לא ניתן להפעיל הקראה כרגע',
      });
    };

    window.speechSynthesis.cancel();
    if (deviceFallbackTimerRef.current !== null) {
      window.clearTimeout(deviceFallbackTimerRef.current);
    }
    deviceFallbackTimerRef.current = window.setTimeout(() => {
      if (token !== sessionTokenRef.current || isPausedRef.current) return;
      window.speechSynthesis.speak(utterance);
    }, 30);
  }, []);

  const playGoogleChunk = useCallback(
    (idx: number, urls: (string | null)[], token: number, rate?: number) => {
      if (token !== sessionTokenRef.current) return;
      const chunk = chunksRef.current[idx];
      const url = urls[idx];
      if (!chunk || !url) {
        modeRef.current = null;
        setAudioState({
          status: 'idle',
          activeSentenceIndex: null,
          statusMessageHe: 'ההקראה הסתיימה',
        });
        return;
      }

      modeRef.current = 'google';
      currentChunkIdxRef.current = idx;

      const audio = new Audio(url);
      audio.playbackRate = effectiveRate(rate);
      audioElRef.current = audio;

      setAudioState({
        status: 'playing_google',
        activeSentenceIndex: chunk.sentenceIndex,
        statusMessageHe: 'מקריא (Google TTS)',
      });

      audio.onended = () => {
        if (token !== sessionTokenRef.current || isPausedRef.current) return;
        const next = idx + 1;
        if (next < chunksRef.current.length) {
          playGoogleChunk(next, urls, token, rate);
        } else {
          modeRef.current = null;
          setAudioState({
            status: 'idle',
            activeSentenceIndex: null,
            statusMessageHe: 'ההקראה הסתיימה',
          });
        }
      };

      audio.onerror = () => {
        if (token !== sessionTokenRef.current) return;
        playDeviceChunk(idx, token, rate);
      };

      audio.play().catch(() => {
        if (token !== sessionTokenRef.current) return;
        playDeviceChunk(idx, token, rate);
      });
    },
    [playDeviceChunk]
  );

  const startFromChunk = useCallback(
    async (startIdx: number, rateOverride?: number) => {
      if (chunksRef.current.length === 0) return;
      const safeStart = Math.max(0, Math.min(startIdx, chunksRef.current.length - 1));
      stop();
      const token = sessionTokenRef.current;
      isPausedRef.current = false;
      activeRateRef.current = rateOverride ?? null;

      if (Capacitor.isNativePlatform()) {
        playNativeChunk(safeStart, token, rateOverride);
        return;
      }

      setAudioState({
        status: 'loading',
        activeSentenceIndex: chunksRef.current[safeStart]?.sentenceIndex ?? 0,
        statusMessageHe: 'מכין הקראה...',
      });

      const slice = chunksRef.current.slice(safeStart);
      const urls = await Promise.all(slice.map((c) => fetchGoogleTtsUrl(c.text)));
      if (token !== sessionTokenRef.current) return;

      if (urls.every((u): u is string => Boolean(u))) {
        const padded: (string | null)[] = new Array(safeStart).fill(null).concat(urls);
        playGoogleChunk(safeStart, padded, token, rateOverride);
      } else {
        playDeviceChunk(safeStart, token, rateOverride);
      }
    },
    [playDeviceChunk, playGoogleChunk, playNativeChunk, stop]
  );

  const startFromSentence = useCallback(
    (sentenceIndex: number, rateOverride?: number) => {
      const idx = chunksRef.current.findIndex((c) => c.sentenceIndex === sentenceIndex);
      void startFromChunk(idx >= 0 ? idx : 0, rateOverride);
    },
    [startFromChunk]
  );

  const togglePlayPause = useCallback(
    (rateOverride?: number) => {
      const status = audioState.status;
      if (status === 'loading') return;

      if (status === 'playing_google') {
        isPausedRef.current = true;
        audioElRef.current?.pause();
        setAudioState((prev) => ({ ...prev, status: 'paused', statusMessageHe: 'מושהה' }));
        return;
      }

      if (status === 'playing_device') {
        isPausedRef.current = true;
        stopDeviceSpeech();
        setAudioState((prev) => ({ ...prev, status: 'paused', statusMessageHe: 'מושהה' }));
        return;
      }

      if (status === 'paused') {
        isPausedRef.current = false;
        const token = sessionTokenRef.current;
        if (rateOverride !== undefined) activeRateRef.current = rateOverride;
        if (Capacitor.isNativePlatform() || modeRef.current === 'native') {
          playNativeChunk(currentChunkIdxRef.current, token, rateOverride);
        } else if (modeRef.current === 'google' && audioElRef.current) {
          audioElRef.current.playbackRate = effectiveRate(rateOverride);
          audioElRef.current
            .play()
            .catch(() => playDeviceChunk(currentChunkIdxRef.current, token, rateOverride));
          setAudioState((prev) => ({
            ...prev,
            status: 'playing_google',
            statusMessageHe: 'מקריא (Google TTS)',
          }));
        } else {
          playDeviceChunk(currentChunkIdxRef.current, token, rateOverride);
        }
        return;
      }

      void startFromChunk(0, rateOverride);
    },
    [audioState.status, playDeviceChunk, playNativeChunk, startFromChunk]
  );

  const replay = useCallback(
    (rateOverride?: number) => {
      void startFromChunk(0, rateOverride);
    },
    [startFromChunk]
  );

  const pronounceWord = useCallback(
    async (word: string, rateOverride?: number) => {
      const clean = word.trim();
      if (!clean) return;
      const rate = rateOverride ?? ttsRate.value;

      if (audioState.status === 'playing_google') {
        isPausedRef.current = true;
        audioElRef.current?.pause();
        setAudioState((prev) => ({ ...prev, status: 'paused', statusMessageHe: 'מושהה' }));
      } else if (audioState.status === 'playing_device') {
        isPausedRef.current = true;
        stopDeviceSpeech();
        setAudioState((prev) => ({ ...prev, status: 'paused', statusMessageHe: 'מושהה' }));
      }

      if (Capacitor.isNativePlatform()) {
        try {
          await TextToSpeech.stop().catch(() => {});
          await TextToSpeech.speak({
            text: clean,
            lang: 'en-US',
            rate,
            pitch: 1.0,
            volume: 1.0,
          });
        } catch {
          /* ignore single-word failure */
        }
        return;
      }

      const url = await fetchGoogleTtsUrl(clean);
      if (url) {
        const audio = new Audio(url);
        audio.playbackRate = rate;
        audio.play().catch(() => {
          if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            window.speechSynthesis.speak(createEnUsUtterance(clean, rate));
          }
        });
      } else if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(createEnUsUtterance(clean, rate));
      }
    },
    [audioState.status]
  );

  return {
    audioState,
    togglePlayPause,
    replay,
    startFromSentence,
    pronounceWord,
    stop,
  };
}
