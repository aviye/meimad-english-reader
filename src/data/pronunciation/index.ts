import { PronLesson } from './types';
import { LETTER_LESSONS } from './lessonsLetters';
import { ENDING_LESSONS } from './lessonsEndings';
import { ADVANCED_LESSONS } from './lessonsAdvanced';

export * from './types';
export const PRON_LESSONS: PronLesson[] = [...LETTER_LESSONS, ...ENDING_LESSONS, ...ADVANCED_LESSONS];
export function getPronLesson(id: string): PronLesson | undefined {
  return PRON_LESSONS.find((l) => l.id === id);
}
