import { useCallback, useEffect, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { CapacitorUpdater } from '@capgo/capacitor-updater';
import { checkForUpdate, verifySignature } from './otaCore';

/**
 * Called once the app has rendered. Tells the updater this bundle works; if it
 * is never called (bad bundle crashed on start), the plugin rolls back to the
 * last good bundle on its own.
 */
export function useNotifyAppReady() {
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    CapacitorUpdater.notifyAppReady().catch(() => {});
  }, []);
}

/** Checks for an update once per app open and downloads it in the background. */
export function useOtaUpdate(enabled: boolean) {
  const [readyBundleId, setReadyBundleId] = useState<string | null>(null);
  const started = useRef(false);

  useEffect(() => {
    if (!enabled || started.current || !Capacitor.isNativePlatform()) return;
    started.current = true;
    let cancelled = false;

    (async () => {
      try {
        const info = await CapApp.getInfo();
        const nativeBuild = Number(info.build);
        const current = await CapacitorUpdater.current();
        const currentVersion =
          current.bundle.version === 'builtin' ? info.version : current.bundle.version;
        const ctrl = new AbortController();
        const timer = window.setTimeout(() => ctrl.abort(), 10000);
        const result = await checkForUpdate({
          fetchText: async (url) => {
            const res = await fetch(url, { cache: 'no-store', signal: ctrl.signal });
            if (!res.ok) throw new Error('http ' + res.status);
            return res.text();
          },
          nativeBuild,
          currentVersion,
          listBundles: async () => (await CapacitorUpdater.list()).bundles,
          download: (o) => CapacitorUpdater.download(o),
          next: async (id) => {
            await CapacitorUpdater.next({ id });
          },
          verify: verifySignature,
        });
        window.clearTimeout(timer);
        if (!cancelled && result.status === 'ready') setReadyBundleId(result.bundleId);
      } catch {
        /* never block the app because of an update problem */
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [enabled]);

  const applyNow = useCallback(async () => {
    if (!readyBundleId) return;
    try {
      await CapacitorUpdater.set({ id: readyBundleId });
    } catch {
      setReadyBundleId(null);
    }
  }, [readyBundleId]);

  return { updateReady: readyBundleId !== null, applyNow, dismiss: () => setReadyBundleId(null) };
}
