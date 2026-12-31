import { Capacitor } from '@capacitor/core';
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import type { PersistedState } from './storage';
import { serializeBackup } from './backupCore';

export { BACKUP_FORMAT, BACKUP_VERSION, parseBackup, serializeBackup } from './backupCore';
export type { BackupEnvelope } from './backupCore';

export async function exportBackupFile(state: PersistedState): Promise<'shared' | 'downloaded' | 'cancelled'> {
  const json = serializeBackup(state);
  const dateStamp = new Date().toISOString().slice(0, 10);
  const filename = `meimad-backup-${dateStamp}.json`;

  if (Capacitor.isNativePlatform()) {
    await Filesystem.writeFile({
      path: filename,
      data: json,
      directory: Directory.Cache,
      encoding: Encoding.UTF8,
    });
    const { uri } = await Filesystem.getUri({
      path: filename,
      directory: Directory.Cache,
    });
    try {
      await Share.share({
        title: 'גיבוי מימ״ד באנגלית',
        text: 'קובץ גיבוי ההתקדמות שלי במימ״ד באנגלית',
        files: [uri],
      });
      return 'shared';
    } catch (err) {
      const msg = err instanceof Error ? err.message.toLowerCase() : '';
      if (err instanceof Error && (err.name === 'AbortError' || msg.includes('cancel'))) {
        return 'cancelled';
      }
      await Share.share({
        title: 'גיבוי מימ״ד באנגלית',
        text: json,
      });
      return 'shared';
    }
  }

  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  return 'downloaded';
}
