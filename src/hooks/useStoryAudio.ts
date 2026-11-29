import { useCallback, useEffect, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { TextToSpeech } from '@capacitor-community/text-to-speech';
import { AudioState } from '../types/story';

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

/** Read-aloud speed, set from the settings (1 = normal). */
export const ttsRate = { value: 0.95 };

function speakWithEnUsVoice(text: string): SpeechSynthesisUtterance {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = ttsRate.value;

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    const voices = window.speechSynthesis.getVoices();
    const enUsVoice =
      voices.find((v) => v.lang.toLowerCase() === 'en-us') ||
      voices.find((v) => v.lang.toLowerCase().startsWith('en'));
    if (enUsVoice) {
      utterance.voice = enUsVoice;
    }
  }
  return utterance;
}

export function useStoryAudio(sentences: string[]) {
  const [audioState, setAudioState] = useState<AudioState>({
    status: 'idle',
    activeSentenceIndex: null,
    statusMessageHe: 'מוכן להקראה',
  });

  const chunksRef = useRef<AudioChunk[]>([]);
  const blobCacheRef = useRef<Map<string, string>>(new Map());
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const currentChunkIdxRef = useRef(0);
  const modeRef = useRef<'native' | 'google' | 'device' | null>(null);
  const isPausedRef = useRef(false);
  const sessionTokenRef = useRef(0);
  const deviceFallbackTimerRef = useRef<number | null>(null);

  const stop = useCallback(() => {
    sessionTokenRef.current += 1;
    isPausedRef.current = false;
    modeRef.current = null;
    currentChunkIdxRef.current = 0;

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

    if (Capacitor.isNativePlatform()) {
      TextToSpeech.stop().catch(() => {});
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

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
      blobCacheRef.current.forEach((url) => URL.revokeObjectURL(url));
      blobCacheRef.current.clear();
    };
  }, [stop]);

  const fetchAudioUrl = useCallback(async (text: string): Promise<string | null> => {
    const cached = blobCacheRef.current.get(text);
    if (cached) return cached;

    if (Capacitor.isNativePlatform()) {
      return null;
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 3000);

    try {
      const res = await fetch(`/api/tts?q=${encodeURIComponent(text)}`, {
        signal: controller.signal,
      });
      window.clearTimeout(timeoutId);
      if (!res.ok) return null;
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('audio')) return null;
      const blob = await res.blob();
      if (blob.size < 256) return null;
      const objectUrl = URL.createObjectURL(blob);
      blobCacheRef.current.set(text, objectUrl);
      return objectUrl;
    } catch {
      window.clearTimeout(timeoutId);
      return null;
    }
  }, []);

  const playNativeChunk = useCallback(async (startIdx: number, token: number) => {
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
          rate: ttsRate.value,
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

  const playDeviceChunk = useCallback((idx: number, token: number) => {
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

    const utterance = speakWithEnUsVoice(chunk.text);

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
        playDeviceChunk(next, token);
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
      // Browsers fire an "interrupted"/"canceled" error when cancel() is
      // called to pause or stop; that is expected, not a real failure.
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
    (idx: number, urls: string[], token: number) => {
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
          playGoogleChunk(next, urls, token);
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
        playDeviceChunk(idx, token);
      };

      audio.play().catch(() => {
        if (token !== sessionTokenRef.current) return;
        playDeviceChunk(idx, token);
      });
    },
    [playDeviceChunk]
  );

  const startFromBeginning = useCallback(async () => {
    if (chunksRef.current.length === 0) return;
    stop();
    const token = sessionTokenRef.current;
    isPausedRef.current = false;

    if (Capacitor.isNativePlatform()) {
      playNativeChunk(0, token);
      return;
    }

    setAudioState({
      status: 'loading',
      activeSentenceIndex: chunksRef.current[0]?.sentenceIndex ?? 0,
      statusMessageHe: 'מכין הקראה...',
    });

    const urls = await Promise.all(chunksRef.current.map((c) => fetchAudioUrl(c.text)));
    if (token !== sessionTokenRef.current) return;

    if (urls.every((u): u is string => Boolean(u))) {
      playGoogleChunk(0, urls, token);
    } else {
      playDeviceChunk(0, token);
    }
  }, [fetchAudioUrl, playDeviceChunk, playGoogleChunk, playNativeChunk, stop]);

  const togglePlayPause = useCallback(() => {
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
      if (Capacitor.isNativePlatform()) {
        TextToSpeech.stop().catch(() => {});
      } else if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setAudioState((prev) => ({ ...prev, status: 'paused', statusMessageHe: 'מושהה' }));
      return;
    }

    if (status === 'paused') {
      isPausedRef.current = false;
      const token = sessionTokenRef.current;
      if (Capacitor.isNativePlatform() || modeRef.current === 'native') {
        playNativeChunk(currentChunkIdxRef.current, token);
      } else if (modeRef.current === 'google' && audioElRef.current) {
        audioElRef.current.play().catch(() => playDeviceChunk(currentChunkIdxRef.current, token));
        setAudioState((prev) => ({
          ...prev,
          status: 'playing_google',
          statusMessageHe: 'מקריא (Google TTS)',
        }));
      } else {
        playDeviceChunk(currentChunkIdxRef.current, token);
      }
      return;
    }

    startFromBeginning();
  }, [audioState.status, playDeviceChunk, playNativeChunk, startFromBeginning]);

  const replay = useCallback(() => {
    startFromBeginning();
  }, [startFromBeginning]);

  const pronounceWord = useCallback(
    async (word: string) => {
      const clean = word.trim();
      if (!clean) return;

      // Pause any ongoing story narration first, so the single word does
      // not talk over the story or silently kill the playback chain.
      if (audioState.status === 'playing_google') {
        isPausedRef.current = true;
        audioElRef.current?.pause();
        setAudioState((prev) => ({
          ...prev,
          status: 'paused',
          statusMessageHe: 'מושהה',
        }));
      } else if (audioState.status === 'playing_device') {
        isPausedRef.current = true;
        if (Capacitor.isNativePlatform()) {
          await TextToSpeech.stop().catch(() => {});
        } else if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
        }
        setAudioState((prev) => ({
          ...prev,
          status: 'paused',
          statusMessageHe: 'מושהה',
        }));
      }

      if (Capacitor.isNativePlatform()) {
        try {
          await TextToSpeech.stop().catch(() => {});
          await TextToSpeech.speak({
            text: clean,
            lang: 'en-US',
            rate: ttsRate.value,
            pitch: 1.0,
            volume: 1.0,
          });
        } catch {
          // Ignore native TTS failure on single word tap
        }
        return;
      }

      const url = await fetchAudioUrl(clean);
      if (url) {
        const audio = new Audio(url);
        audio.play().catch(() => {
          if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            window.speechSynthesis.speak(speakWithEnUsVoice(clean));
          }
        });
      } else if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(speakWithEnUsVoice(clean));
      }
    },
    [audioState.status, fetchAudioUrl]
  );

  return {
    audioState,
    togglePlayPause,
    replay,
    pronounceWord,
    stop,
  };
}
