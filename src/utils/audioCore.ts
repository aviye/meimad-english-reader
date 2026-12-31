import { Capacitor } from '@capacitor/core';
import { TextToSpeech } from '@capacitor-community/text-to-speech';

/** Read-aloud speed, shared between story narration, beginner mode, and lessons (1 = normal). */
export const ttsRate = { value: 0.95 };

/** Once /api/tts fails on a static web host, skip further network waits for the session. */
let googleTtsUnavailable = false;
const blobCache = new Map<string, string>();
const MAX_BLOB_CACHE = 120;

export function resetGoogleTtsAvailability(): void {
  googleTtsUnavailable = false;
}

export function isGoogleTtsUnavailable(): boolean {
  return googleTtsUnavailable;
}

export function pickEnUsVoice(): SpeechSynthesisVoice | undefined {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return undefined;
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang.toLowerCase() === 'en-us') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en'))
  );
}

export function createEnUsUtterance(text: string, rate: number = ttsRate.value): SpeechSynthesisUtterance {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = rate;
  const voice = pickEnUsVoice();
  if (voice) utterance.voice = voice;
  return utterance;
}

export function stopDeviceSpeech(): void {
  if (Capacitor.isNativePlatform()) {
    TextToSpeech.stop().catch(() => {});
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export async function speakDeviceOnce(text: string, rate: number = ttsRate.value): Promise<void> {
  if (Capacitor.isNativePlatform()) {
    try {
      await TextToSpeech.speak({
        text,
        lang: 'en-US',
        rate,
        pitch: 1.0,
        volume: 1.0,
      });
    } catch {
      /* audio is optional */
    }
    return;
  }
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  await new Promise<void>((resolve) => {
    const u = createEnUsUtterance(text, rate);
    u.onend = () => resolve();
    u.onerror = () => resolve();
    window.speechSynthesis.speak(u);
  });
}

function setBlobCache(key: string, url: string) {
  if (blobCache.size >= MAX_BLOB_CACHE) {
    const oldest = blobCache.keys().next().value;
    if (oldest) {
      const oldUrl = blobCache.get(oldest);
      if (oldUrl) URL.revokeObjectURL(oldUrl);
      blobCache.delete(oldest);
    }
  }
  blobCache.set(key, url);
}

/**
 * Fetches MP3 audio from /api/tts on web (returns null immediately on native
 * or after /api/tts proved unavailable on static hosting).
 */
export async function fetchGoogleTtsUrl(text: string): Promise<string | null> {
  const cached = blobCache.get(text);
  if (cached) return cached;

  if (Capacitor.isNativePlatform() || googleTtsUnavailable) {
    return null;
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 3000);

  try {
    const res = await fetch(`/api/tts?q=${encodeURIComponent(text)}`, {
      signal: controller.signal,
    });
    window.clearTimeout(timeoutId);
    if (!res.ok) {
      if (res.status === 404 || res.status === 405 || res.status === 501) {
        googleTtsUnavailable = true;
      }
      return null;
    }
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('audio')) {
      googleTtsUnavailable = true;
      return null;
    }
    const blob = await res.blob();
    if (blob.size < 256) return null;
    const objectUrl = URL.createObjectURL(blob);
    setBlobCache(text, objectUrl);
    return objectUrl;
  } catch {
    window.clearTimeout(timeoutId);
    googleTtsUnavailable = true;
    return null;
  }
}

export function clearTtsBlobCache(): void {
  blobCache.forEach((url) => URL.revokeObjectURL(url));
  blobCache.clear();
}
