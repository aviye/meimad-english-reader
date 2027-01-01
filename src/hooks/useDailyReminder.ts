import { useEffect, useRef } from 'react';
import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';

/** One fixed id, so re-scheduling replaces the reminder instead of adding another. */
const REMINDER_ID = 7301;

export interface DailyReminderState {
  enabled: boolean;
  hour: number;
  minute: number;
}

/**
 * A local (on-device) daily reminder. Nothing leaves the phone and nothing is
 * sent from a server: the notification is scheduled by Android itself.
 *
 * Only meaningful on Android. In a browser, or in a web build, this does nothing.
 */
export function useDailyReminder({ enabled, hour, minute }: DailyReminderState) {
  const lastScheduled = useRef<string | null>(null);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    const key = `${enabled ? 'on' : 'off'}-${hour}-${minute}`;
    if (lastScheduled.current === key) return;

    let cancelled = false;
    (async () => {
      try {
        if (!enabled) {
          await LocalNotifications.cancel({ notifications: [{ id: REMINDER_ID }] });
          if (!cancelled) lastScheduled.current = key;
          return;
        }

        const perm = await LocalNotifications.checkPermissions();
        if (perm.display !== 'granted') {
          const asked = await LocalNotifications.requestPermissions();
          if (asked.display !== 'granted') return;
        }

        await LocalNotifications.cancel({ notifications: [{ id: REMINDER_ID }] });
        await LocalNotifications.schedule({
          notifications: [
            {
              id: REMINDER_ID,
              title: 'מימ״ד באנגלית',
              body: 'עוד לא ענית היום. כמה דקות וסיימת.',
              schedule: { on: { hour, minute }, repeats: true, allowWhileIdle: true },
              smallIcon: 'ic_stat_icon_config_sample',
            },
          ],
        });
        if (!cancelled) lastScheduled.current = key;
      } catch {
        // A device that refuses notifications, or an app build without the
        // plugin, simply gets no reminder. Practice itself is unaffected.
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [enabled, hour, minute]);
}
