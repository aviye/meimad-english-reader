import { normalizePersistedState, PersistedState } from './storage';

export const BACKUP_FORMAT = 'meimad-english-backup';
export const BACKUP_VERSION = 1;

export interface BackupEnvelope {
  format: typeof BACKUP_FORMAT;
  version: number;
  exportedAt: string;
  state: PersistedState;
}

export function serializeBackup(state: PersistedState): string {
  const envelope: BackupEnvelope = {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    state,
  };
  return JSON.stringify(envelope, null, 2);
}

export function parseBackup(text: string): { ok: true; state: PersistedState } | { ok: false; errorHe: string } {
  const trimmed = text.trim();
  if (!trimmed) {
    return { ok: false, errorHe: 'לא הודבק טקסט גיבוי.' };
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return { ok: false, errorHe: 'הטקסט אינו קובץ JSON תקין.' };
  }
  if (!parsed || typeof parsed !== 'object') {
    return { ok: false, errorHe: 'מבנה הגיבוי אינו תקין.' };
  }
  const env = parsed as Partial<BackupEnvelope>;
  if (env.format !== BACKUP_FORMAT || typeof env.version !== 'number' || !env.state || typeof env.state !== 'object') {
    return { ok: false, errorHe: 'הקובץ אינו גיבוי של מימ״ד באנגלית.' };
  }
  if (env.version > BACKUP_VERSION) {
    return { ok: false, errorHe: 'הגיבוי נוצר בגרסה חדשה יותר של האפליקציה. עדכן את האפליקציה ונסה שוב.' };
  }
  return { ok: true, state: normalizePersistedState(env.state, { mergeLegacyLessons: false }) };
}
