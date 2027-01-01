import { useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  HelpCircle,
  Pencil,
  RotateCcw,
  Sliders,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import {
  CONTENT_TYPE_OPTIONS,
  DAILY_GOAL_OPTIONS,
  LEVEL_FILTER_OPTIONS,
  MistakeRecord,
  PracticeMode,
  TIMER_PRESETS,
  UserSettings,
} from '../types/story';
import { daysUntil, isDue } from '../utils/progress';
import { exportBackupFile, parseBackup, serializeBackup } from '../utils/backup';
import type { PersistedState } from '../utils/storage';

/** Reminder minutes offered in the picker: every five minutes. */
const REMINDER_MINUTES = Array.from({ length: 12 }, (_, i) => i * 5);

function completionSeconds(story: number): number {
  return Math.max(10, Math.round(story / 3));
}

function fmtTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const r = sec % 60;
  if (m === 0) return `${r} שניות`;
  if (r === 0) return m === 1 ? 'דקה' : m === 2 ? '2 דקות' : `${m} דקות`;
  return `${m}:${String(r).padStart(2, '0')} דקות`;
}

interface SettingsModalProps {
  isOpen: boolean;
  settings: UserSettings;
  backupState?: PersistedState;
  onImportBackup?: (state: PersistedState) => void;
  onClose: () => void;
  onUpdateSettings: (partial: Partial<UserSettings>) => void;
  onOpenTutorial: () => void;
  onStartExam: () => void;
  onRequestReset: () => void;
  onOpenVersion: () => void;
  mode: PracticeMode;
  /** Reminder is Android-only, so the section is hidden in a browser. */
  isNative?: boolean;
}

export function SettingsModal({
  isOpen,
  settings,
  backupState,
  onImportBackup,
  onClose,
  onUpdateSettings,
  onOpenTutorial,
  onStartExam,
  onRequestReset,
  onOpenVersion,
  mode,
  isNative = false,
}: SettingsModalProps) {
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState('');
  const [backupFeedback, setBackupFeedback] = useState<string | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [importText, setImportText] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  if (!isOpen) return null;

  const isCustomTimer = !TIMER_PRESETS.some((p) => p.seconds === settings.timerSeconds);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="הגדרות תרגול"
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-stone-200 bg-[#FAF9F5] p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-stone-200 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Sliders className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-lg font-bold text-stone-900 dark:text-slate-100">
              הגדרות תרגול
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-stone-500 hover:bg-stone-200/70 cursor-pointer dark:text-slate-400 dark:hover:bg-slate-800"
            aria-label="סגור הגדרות"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-6">
          <h3 className="border-b border-stone-200 pb-1.5 text-xs font-extrabold tracking-wide text-teal-800 dark:border-slate-800 dark:text-teal-300">תרגול</h3>

          {mode === 'STORIES' && (
          <>
          <div>
            <p className="text-sm font-bold text-stone-800 dark:text-slate-200">
              רמת קושי של הסיפורים
            </p>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-slate-400">
              בחר קטגוריית אוצר מילים מועדפת לתרגול
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {LEVEL_FILTER_OPTIONS.map((opt) => {
                const active = settings.selectedLevel === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onUpdateSettings({ selectedLevel: opt.value })}
                    className={`min-h-[42px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                        : 'border-stone-300 bg-white text-stone-700 hover:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {opt.labelHe}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content type */}
          <div>
            <p className="text-sm font-bold text-stone-800 dark:text-slate-200">
              סוג התרגול
            </p>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-slate-400">
              מה יוצג בתרגול הרגיל (סימולציית מבחן תמיד משלבת את שניהם)
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {CONTENT_TYPE_OPTIONS.map((opt) => {
                const active = settings.contentType === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onUpdateSettings({ contentType: opt.value })}
                    className={`min-h-[42px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                        : 'border-stone-300 bg-white text-stone-700 hover:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {opt.labelHe}
                  </button>
                );
              })}
            </div>
          </div>
          </>
          )}

          {/* Timer presets */}
          <div>
            <p className="text-sm font-bold text-stone-800 dark:text-slate-200">
              {mode === 'STORIES' ? 'טיימר לסיפור' : 'טיימר לתרגיל'}
            </p>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-slate-400">
              {mode === 'STORIES' ? 'בחר משך זמן לכל סיפור או תרגל ללא הגבלה' : 'בחר כמה זמן יש לכל תרגיל, או תרגל ללא הגבלה'}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {TIMER_PRESETS.map((preset) => {
                const active = settings.timerSeconds === preset.seconds;
                return (
                  <button
                    key={preset.seconds}
                    type="button"
                    onClick={() => onUpdateSettings({ timerSeconds: preset.seconds })}
                    className={`min-h-[44px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                        : 'border-stone-300 bg-white text-stone-700 hover:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {preset.labelHe}
                    {mode === 'STORIES' && preset.seconds > 0 && settings.contentType !== 'STORIES' && (
                      <span className="mt-0.5 block text-[10px] font-normal opacity-80">
                        השלמה: {fmtTime(completionSeconds(preset.seconds))}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {settings.timerSeconds > 0 && (
              <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs font-bold leading-relaxed text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200">
                {mode !== 'STORIES' ? (
                  <p>הזמן לכל תרגיל: {fmtTime(completionSeconds(settings.timerSeconds))}</p>
                ) : (
                <>
                <p>הזמן בפועל לכל שאלה:</p>
                {settings.contentType !== 'COMPLETIONS' && (
                  <p>סיפור: {fmtTime(settings.timerSeconds)}</p>
                )}
                {settings.contentType !== 'STORIES' && (
                  <p>
                    שאלת השלמה: {fmtTime(completionSeconds(settings.timerSeconds))} (שליש מזמן הסיפור)
                  </p>
                )}
                </>
                )}
              </div>
            )}

            <div className="mt-4 rounded-xl border border-stone-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="flex items-center justify-between text-xs font-semibold text-stone-700 dark:text-slate-300">
                <span>זמן מותאם אישית</span>
                <span className="font-num text-teal-700 dark:text-teal-400">
                  {settings.timerSeconds === 0
                    ? 'ללא הגבלה'
                    : `${Math.floor(settings.timerSeconds / 60)}:${String(
                        settings.timerSeconds % 60
                      ).padStart(2, '0')} דקות`}
                  {isCustomTimer ? ' (מותאם)' : ''}
                </span>
              </div>
              <input
                type="range"
                min={30}
                max={600}
                step={30}
                value={settings.timerSeconds === 0 ? 180 : settings.timerSeconds}
                onChange={(e) =>
                  onUpdateSettings({ timerSeconds: Number(e.target.value) })
                }
                className="mt-2.5 w-full accent-teal-700 cursor-pointer"
                aria-label="זמן מותאם אישית בשניות"
              />
            </div>
          </div>

          <div className="space-y-2.5">

            <div className="rounded-xl border border-stone-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="text-sm font-semibold text-stone-900 dark:text-slate-100">
                {mode === 'STORIES' ? 'כשנגמר הזמן לשאלה' : 'כשנגמר הזמן לתרגיל'}
              </p>
              <p className="text-xs text-stone-500 dark:text-slate-400">
                {mode === 'STORIES' ? 'מה לעשות עם שאלה שלא נענתה בזמן' : 'מה לעשות עם תרגיל שלא נענה בזמן'}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {([
                  { value: 'mistake', labelHe: 'ייספר כטעות' },
                  { value: 'ignore', labelHe: 'ייתעלם (לא נספר)' },
                ] as const).map((opt) => {
                  const active = settings.timeoutBehavior === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onUpdateSettings({ timeoutBehavior: opt.value })}
                      className={`min-h-[40px] rounded-xl border px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                        active
                          ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                          : 'border-stone-300 bg-white text-stone-700 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {opt.labelHe}
                    </button>
                  );
                })}
              </div>
            </div>

            <>
            <div className="rounded-xl border border-stone-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="text-sm font-semibold text-stone-900 dark:text-slate-100">
                יעד יומי
              </p>
              <p className="text-xs text-stone-500 dark:text-slate-400">
                כמה שאלות לענות בכל יום כדי לשמור על רצף ימים
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {DAILY_GOAL_OPTIONS.map((g) => {
                  const active = settings.dailyGoal === g;
                  return (
                    <button
                      key={g}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onUpdateSettings({ dailyGoal: g })}
                      className={`min-h-[40px] rounded-xl border px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                        active
                          ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                          : 'border-stone-300 bg-white text-stone-700 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {g === 0 ? 'ללא יעד' : g}
                    </button>
                  );
                })}
              </div>
            </div>

            {isNative && (
              <div className="rounded-xl border border-stone-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-stone-900 dark:text-slate-100">
                      תזכורת יומית
                    </p>
                    <p className="text-xs text-stone-500 dark:text-slate-400">
                      התראה בשעה שתבחר, כדי לא לשבור את רצף הימים
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.reminderEnabled}
                    aria-label="תזכורת יומית"
                    onClick={() => onUpdateSettings({ reminderEnabled: !settings.reminderEnabled })}
                    className={`relative h-7 w-12 shrink-0 rounded-full transition-colors cursor-pointer ${
                      settings.reminderEnabled ? 'bg-teal-700 dark:bg-teal-600' : 'bg-stone-300 dark:bg-slate-700'
                    }`}
                  >
                    <span
                      className="absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all"
                      style={{ left: settings.reminderEnabled ? 2 : 22 }}
                    />
                  </button>
                </div>
                {settings.reminderEnabled && (
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-xs font-semibold text-stone-700 dark:text-slate-300">שעה</span>
                    {/* Two plain selects: a 24-hour clock, with no AM/PM from the phone locale.
                        LTR so the hour always reads first, as a clock time does. */}
                    <span dir="ltr" className="flex items-center gap-1">
                    <select
                      aria-label="שעת התזכורת"
                      value={settings.reminderHour}
                      onChange={(e) => onUpdateSettings({ reminderHour: Number(e.target.value) })}
                      className="font-num min-h-[40px] rounded-xl border border-stone-300 bg-white px-2 text-sm text-stone-800 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    >
                      {Array.from({ length: 24 }, (_, h) => (
                        <option key={h} value={h}>
                          {String(h).padStart(2, '0')}
                        </option>
                      ))}
                    </select>
                    <span className="font-num text-sm font-bold text-stone-500 dark:text-slate-400">:</span>
                    <select
                      aria-label="דקות התזכורת"
                      value={settings.reminderMinute}
                      onChange={(e) => onUpdateSettings({ reminderMinute: Number(e.target.value) })}
                      className="font-num min-h-[40px] rounded-xl border border-stone-300 bg-white px-2 text-sm text-stone-800 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    >
                      {(REMINDER_MINUTES.includes(settings.reminderMinute)
                        ? REMINDER_MINUTES
                        : [...REMINDER_MINUTES, settings.reminderMinute].sort((a, b) => a - b)
                      ).map((m) => (
                        <option key={m} value={m}>
                          {String(m).padStart(2, '0')}
                        </option>
                      ))}
                    </select>
                    </span>
                  </div>
                )}
              </div>
            )}

            {mode === 'STORIES' && (
            <button
              type="button"
              onClick={onStartExam}
              className="flex min-h-[52px] w-full items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3 text-right cursor-pointer hover:border-teal-500/60 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div>
                <p className="text-sm font-semibold text-stone-900 dark:text-slate-100">
                  סימולציית מבחן
                </p>
                <p className="text-xs text-stone-500 dark:text-slate-400">
                  25 דקות רצופות של סיפורים והשלמות משפט, עם סיכום בסוף
                </p>
              </div>
              <span className="shrink-0 text-xs font-bold text-teal-700 dark:text-teal-400">התחל</span>
            </button>
            )}
            </>

          </div>

          {mode === 'STORIES' && (
          <>
          <div className="space-y-2.5">
            <label className="flex min-h-[52px] items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3 cursor-pointer dark:border-slate-800 dark:bg-slate-950/60">
              <div>
                <p className="text-sm font-semibold text-stone-900 dark:text-slate-100">
                  מצב ללא מחסן מילים (אתגר)
                </p>
                <p className="text-xs text-stone-500 dark:text-slate-400">
                  הסתר את רשימת הפירושים בעברית בזמן הקריאה
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.challengeMode}
                onChange={(e) =>
                  onUpdateSettings({ challengeMode: e.target.checked })
                }
                className="h-5 w-5 accent-teal-700 cursor-pointer"
              />
            </label>

            <label className="flex min-h-[52px] items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3 cursor-pointer dark:border-slate-800 dark:bg-slate-950/60">
              <div>
                <p className="text-sm font-semibold text-stone-900 dark:text-slate-100">
                  הסתר כותרות והנחיה בעברית (אתגר נוסף)
                </p>
                <p className="text-xs text-stone-500 dark:text-slate-400">
                  קרא את הטקסט באנגלית בלי לדעת מראש על מה הסיפור
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.hideHebrewTitles}
                onChange={(e) =>
                  onUpdateSettings({ hideHebrewTitles: e.target.checked })
                }
                className="h-5 w-5 accent-teal-700 cursor-pointer"
              />
            </label>
          </div>
          </>
          )}

          <h3 className="border-b border-stone-200 pb-1.5 text-xs font-extrabold tracking-wide text-teal-800 dark:border-slate-800 dark:text-teal-300">תצוגה ושמע</h3>

          {/* Difficulty level filter */}
          <div>
            <p className="text-sm font-bold text-stone-800 dark:text-slate-200">
              השם שלי
            </p>
            {editingName ? (
              <form
                className="mt-2 flex items-center gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  onUpdateSettings({ userName: nameDraft.trim() });
                  setEditingName(false);
                }}
              >
                <input
                  id="settings-name"
                  type="text"
                  autoFocus
                  value={nameDraft}
                  maxLength={30}
                  onChange={(e) => setNameDraft(e.target.value)}
                  placeholder="השם שלך"
                  className="min-w-0 flex-1 rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                />
                <button
                  type="submit"
                  aria-label="שמור שם"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white cursor-pointer dark:bg-teal-600"
                >
                  <Check className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="בטל"
                  onClick={() => setEditingName(false)}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-stone-300 text-stone-600 cursor-pointer dark:border-slate-700 dark:text-slate-300"
                >
                  <X className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <div className="mt-1 flex items-center gap-2">
                <span className="text-base font-semibold text-teal-800 dark:text-teal-300">
                  {settings.userName?.trim() || 'לא הוגדר'}
                </span>
                <button
                  type="button"
                  aria-label="שנה שם"
                  onClick={() => {
                    setNameDraft(settings.userName ?? '');
                    setEditingName(true);
                  }}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-stone-500 hover:bg-stone-100 hover:text-teal-700 cursor-pointer dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <Pencil className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Font scale */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-stone-800 dark:text-slate-200">
                גודל טקסט לקריאה
              </span>
              <span className="font-num text-xs font-bold text-teal-700 dark:text-teal-400">
                {Math.round(settings.fontScale * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0.85}
              max={1.45}
              step={0.05}
              value={settings.fontScale}
              onChange={(e) =>
                onUpdateSettings({ fontScale: Number(e.target.value) })
              }
              className="mt-2 w-full accent-teal-700 cursor-pointer"
              aria-label="התאמת גודל טקסט"
            />
          </div>

          <div>
            <p className="text-sm font-bold text-stone-800 dark:text-slate-200">מהירות הקראה</p>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-slate-400">באיזו מהירות להקריא באנגלית</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {[
                { v: 0.7, t: 'איטי' },
                { v: 0.95, t: 'רגיל' },
                { v: 1.15, t: 'מהיר' },
              ].map((o) => (
                <button
                  key={o.v}
                  type="button"
                  onClick={() => onUpdateSettings({ ttsRate: o.v })}
                  className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold cursor-pointer ${
                    settings.ttsRate === o.v
                      ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                      : 'border-stone-300 bg-white text-stone-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {o.t}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="rounded-xl border border-stone-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="text-sm font-semibold text-stone-900 dark:text-slate-100">מראה</p>
              <p className="text-xs text-stone-500 dark:text-slate-400">בהיר, כהה, או לפי הגדרת המכשיר</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {([
                  { v: 'system', t: 'לפי המכשיר' },
                  { v: 'light', t: 'בהיר' },
                  { v: 'dark', t: 'כהה' },
                ] as const).map((o) => (
                  <button
                    key={o.v}
                    type="button"
                    onClick={() => onUpdateSettings({ themeMode: o.v, darkMode: o.v === 'dark' })}
                    className={`min-h-[44px] cursor-pointer rounded-xl border px-4 py-2 text-sm font-semibold ${
                      settings.themeMode === o.v
                        ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                        : 'border-stone-300 bg-white text-stone-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {o.t}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex min-h-[52px] items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3 cursor-pointer dark:border-slate-800 dark:bg-slate-950/60">
              <div className="flex items-center gap-2.5">
                <Volume2 className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                <div>
                  <p className="text-sm font-semibold text-stone-900 dark:text-slate-100">
                    צלילי משוב ורטט עדין
                  </p>
                  <p className="text-xs text-stone-500 dark:text-slate-400">
                    השמע צליל קצר בעת בדיקת תשובה
                  </p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.soundAndHapticsEnabled}
                onChange={(e) =>
                  onUpdateSettings({
                    soundAndHapticsEnabled: e.target.checked,
                  })
                }
                className="h-5 w-5 accent-teal-700 cursor-pointer"
              />
            </label>
          </div>

          <h3 className="border-b border-stone-200 pb-1.5 text-xs font-extrabold tracking-wide text-teal-800 dark:border-slate-800 dark:text-teal-300">נתונים</h3>

          {backupState && onImportBackup && (
            <div className="rounded-xl border border-stone-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="text-sm font-semibold text-stone-900 dark:text-slate-100">גיבוי ושחזור התקדמות</p>
              <p className="mt-0.5 text-xs text-stone-500 dark:text-slate-400">
                שמור קובץ גיבוי כדי להעביר את הניקוד, המילים השמורות, הרצפים והשיעורים למכשיר אחר
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      const res = await exportBackupFile(backupState);
                      if (res === 'downloaded') setBackupFeedback('קובץ הגיבוי הורד למכשיר');
                      else if (res === 'shared') setBackupFeedback('הגיבוי נשלח לשיתוף');
                    } catch {
                      setBackupFeedback('לא ניתן היה לייצא קובץ כרגע');
                    }
                  }}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 cursor-pointer hover:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <Download className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                  <span>ייצוא גיבוי</span>
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(serializeBackup(backupState));
                      setBackupFeedback('קוד הגיבוי הועתק ללוח');
                    } catch {
                      setBackupFeedback('לא ניתן להעתיק ללוח במכשיר זה');
                    }
                  }}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 cursor-pointer hover:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <span>העתק כטקסט</span>
                </button>
                <button
                  type="button"
                  onClick={() => setImportOpen((o) => !o)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 cursor-pointer hover:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <Upload className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                  <span>ייבוא גיבוי</span>
                </button>
              </div>
              {importOpen && (
                <div className="mt-3 space-y-2 border-t border-stone-200 pt-3 dark:border-slate-800">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json,.json"
                    className="hidden"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      e.target.value = '';
                      if (!file) return;
                      const text = await file.text();
                      const res = parseBackup(text);
                      if (!res.ok) {
                        setBackupFeedback(res.errorHe);
                        return;
                      }
                      onImportBackup(res.state);
                      setImportOpen(false);
                      setImportText('');
                      setBackupFeedback('הגיבוי שוחזר בהצלחה!');
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="min-h-[40px] w-full rounded-xl border border-dashed border-teal-500 bg-teal-50/60 px-3 py-2 text-xs font-bold text-teal-800 cursor-pointer dark:bg-teal-950/30 dark:text-teal-300"
                  >
                    בחר קובץ גיבוי (.json)
                  </button>
                  <textarea
                    dir="ltr"
                    rows={3}
                    value={importText}
                    onChange={(e) => setImportText(e.target.value)}
                    placeholder="Or paste backup JSON here..."
                    className="w-full rounded-xl border border-stone-300 bg-white p-2 text-xs text-stone-800 outline-none focus:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const res = parseBackup(importText);
                      if (!res.ok) {
                        setBackupFeedback(res.errorHe);
                        return;
                      }
                      onImportBackup(res.state);
                      setImportOpen(false);
                      setImportText('');
                      setBackupFeedback('הגיבוי שוחזר בהצלחה!');
                    }}
                    className="min-h-[40px] w-full rounded-xl bg-teal-700 px-3 py-2 text-xs font-bold text-white cursor-pointer hover:bg-teal-800"
                  >
                    שחזר מהטקסט
                  </button>
                </div>
              )}
              {backupFeedback && (
                <p className="mt-2 text-xs font-semibold text-teal-700 dark:text-teal-400">
                  {backupFeedback}
                </p>
              )}
            </div>
          )}

          <div className="rounded-xl border border-stone-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
            <p className="text-sm font-semibold text-stone-900 dark:text-slate-100">בדיקת עדכונים</p>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-slate-400">ראה את גרסת האפליקציה ובדוק אם יש עדכון חדש</p>
            <button
              type="button"
              onClick={onOpenVersion}
              className="mt-2.5 inline-flex min-h-[44px] items-center rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-700 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              בדוק עדכונים
            </button>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50/60 p-3.5 dark:border-rose-900/60 dark:bg-rose-950/30">
          <p className="text-sm font-bold text-rose-800 dark:text-rose-300">
            איפוס התקדמות
          </p>
          <p className="mt-0.5 text-xs text-stone-600 dark:text-slate-400">
            מוחק את הניקוד, הרצף, הסטטיסטיקה ורשימת החזרה. ההגדרות נשארות.
          </p>
          <button
            type="button"
            onClick={onRequestReset}
            className="mt-2.5 inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-rose-300 bg-white px-4 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer dark:border-rose-800 dark:bg-slate-800 dark:text-rose-400"
          >
            <RotateCcw className="h-4 w-4" />
            <span>אפס התקדמות</span>
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenTutorial();
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <HelpCircle className="h-4 w-4 text-teal-700 dark:text-teal-400" />
            <span>הצג שוב את ההדרכה</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-xl bg-teal-700 px-6 py-2.5 text-sm font-bold text-white hover:bg-teal-800 cursor-pointer dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            סיום ושמירה
          </button>
        </div>
      </div>
    </div>
  );
}
