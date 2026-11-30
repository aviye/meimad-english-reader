import { Capacitor } from '@capacitor/core';
import { TextToSpeech } from '@capacitor-community/text-to-speech';
import { ttsRate } from '../hooks/useStoryAudio';

let token = 0;

/** Stops any lesson audio that is playing. */
export function stopSpeaking(): void {
  token += 1;
  if (Capacitor.isNativePlatform()) {
    TextToSpeech.stop().catch(() => {});
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function lessonRate(slow: boolean): number {
  return slow ? 0.55 : Math.min(ttsRate.value, 0.9);
}

/** Speaks one word or phrase in en-US. Resolves when it ends or is interrupted. */
export async function speakText(text: string, slow = false): Promise<void> {
  stopSpeaking();
  const mine = token;
  if (Capacitor.isNativePlatform()) {
    try {
      await TextToSpeech.speak({ text, lang: 'en-US', rate: lessonRate(slow), pitch: 1.0, volume: 1.0 });
    } catch {
      /* ignored: audio is optional */
    }
    return;
  }
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  await new Promise<void>((resolve) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = lessonRate(slow);
    const voices = window.speechSynthesis.getVoices();
    const v =
      voices.find((x) => x.lang.toLowerCase() === 'en-us') ||
      voices.find((x) => x.lang.toLowerCase().startsWith('en'));
    if (v) u.voice = v;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    window.setTimeout(() => {
      if (mine === token) window.speechSynthesis.speak(u);
      else resolve();
    }, 30);
  });
}

/** Speaks a list one after another, with a short pause. Stops if something else starts. */
export async function speakSequence(texts: string[], slow = false, onIndex?: (i: number | null) => void): Promise<void> {
  stopSpeaking();
  const mine = token;
  for (let i = 0; i < texts.length; i++) {
    if (mine !== token) break;
    onIndex?.(i);
    // speakText calls stopSpeaking, which bumps the token; re-sync so the loop keeps going.
    await speakInner(texts[i], slow);
    if (mine !== token) break;
    await new Promise((r) => window.setTimeout(r, 250));
  }
  if (mine === token) onIndex?.(null);
}

async function speakInner(text: string, slow: boolean): Promise<void> {
  // Same as speakText but without cancelling the sequence token.
  if (Capacitor.isNativePlatform()) {
    try {
      await TextToSpeech.speak({ text, lang: 'en-US', rate: lessonRate(slow), pitch: 1.0, volume: 1.0 });
    } catch {
      /* ignored */
    }
    return;
  }
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  await new Promise<void>((resolve) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = lessonRate(slow);
    const voices = window.speechSynthesis.getVoices();
    const v =
      voices.find((x) => x.lang.toLowerCase() === 'en-us') ||
      voices.find((x) => x.lang.toLowerCase().startsWith('en'));
    if (v) u.voice = v;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    window.speechSynthesis.speak(u);
  });
}
