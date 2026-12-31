import { speakDeviceOnce, stopDeviceSpeech, ttsRate } from './audioCore';

let token = 0;

/** Stops any lesson audio that is playing. */
export function stopSpeaking(): void {
  token += 1;
  stopDeviceSpeech();
}

function lessonRate(slow: boolean): number {
  return slow ? 0.55 : Math.min(ttsRate.value, 0.9);
}

/** Speaks one word or phrase in en-US. Resolves when it ends or is interrupted. */
export async function speakText(text: string, slow = false): Promise<void> {
  stopSpeaking();
  const mine = token;
  if (mine !== token) return;
  await speakDeviceOnce(text, lessonRate(slow));
}

/** Speaks a list one after another, with a short pause. Stops if something else starts. */
export async function speakSequence(
  texts: string[],
  slow = false,
  onIndex?: (i: number | null) => void
): Promise<void> {
  stopSpeaking();
  const mine = token;
  for (let i = 0; i < texts.length; i++) {
    if (mine !== token) break;
    onIndex?.(i);
    await speakDeviceOnce(texts[i], lessonRate(slow));
    if (mine !== token) break;
    await new Promise((r) => window.setTimeout(r, 250));
  }
  if (mine === token) onIndex?.(null);
}
