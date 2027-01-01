import { Dispatch, SetStateAction, useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Check,
  ChevronLeft,
  GraduationCap,
  Lightbulb,
  Turtle,
  Volume2,
} from 'lucide-react';
import { CATEGORIES, Ex, PRON_LESSONS, PronLesson, Section, getPronLesson } from '../data/pronunciation';
import { LessonProgress } from '../types/story';
import { speakSequence, speakText, stopSpeaking } from '../utils/speakOnce';
import { PronunciationQuiz } from './PronunciationQuiz';
import { LessonQuiz } from './LessonQuiz';
import { CourseView } from './CourseView';

interface Props {
  isOpen: boolean;
  progress: LessonProgress;
  onMarkOpened: (id: string) => void;
  onQuizPassed: (id: string) => void;
  onClose: () => void;
}

const WordButton = ({ ex, slow, playing, onPlay }: { ex: Ex; slow: boolean; playing: boolean; onPlay: () => void }) => (
  <button
    type="button"
    onClick={onPlay}
    className={`flex min-h-[44px] items-center gap-2 rounded-xl border px-3 py-1.5 text-start cursor-pointer transition-colors ${
      playing
        ? 'border-teal-500 bg-teal-50 dark:border-teal-400 dark:bg-teal-950/40'
        : 'border-stone-200 bg-white hover:border-teal-500/60 dark:border-slate-700 dark:bg-slate-800'
    }`}
    aria-label={`השמע ${ex.en}${slow ? ' לאט' : ''}`}
  >
    <Volume2 className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" />
    <span className="min-w-0" dir="ltr">
      <span className="block text-base font-semibold leading-tight text-stone-900 dark:text-slate-50">{ex.en}</span>
      {ex.split && <span className="block text-xs text-stone-500 dark:text-slate-400">{ex.split}</span>}
    </span>
    {ex.noteHe && (
      <span className="ms-1 text-[11px] leading-tight text-stone-600 dark:text-slate-300" dir="rtl">
        {ex.noteHe}
      </span>
    )}
  </button>
);

function SectionView({ section, sectionIndex, slow, playingKey, setPlayingKey }: {
  section: Section;
  sectionIndex: number;
  slow: boolean;
  playingKey: string | null;
  setPlayingKey: Dispatch<SetStateAction<string | null>>;
}) {
  const play = useCallback(
    (key: string, text: string) => {
      setPlayingKey(key);
      speakText(text, slow).then(() => setPlayingKey((cur) => (cur === key ? null : cur)));
    },
    [slow, setPlayingKey]
  );
  const playAll = useCallback(
    (key: string, items: Ex[]) => {
      speakSequence(
        items.map((i) => i.en),
        slow,
        (idx) => setPlayingKey(idx === null ? null : `${key}:${idx}`)
      );
    },
    [slow, setPlayingKey]
  );

  return (
    <section className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
      <h3 className="text-base font-bold text-stone-900 dark:text-slate-50">{section.headingHe}</h3>
      {section.bodyHe.map((t, i) => (
        <p key={i} className="text-sm leading-loose text-stone-800 dark:text-slate-200" dir="rtl">
          {t}
        </p>
      ))}

      {section.groups?.map((grp, gi) => {
        const key = `s${sectionIndex}-g${gi}`;
        return (
          <div key={gi} className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold text-teal-800 dark:text-teal-300" dir="rtl">
                {grp.labelHe}
              </p>
              <button
                type="button"
                onClick={() => playAll(key, grp.items)}
                className="shrink-0 rounded-lg border border-stone-200 px-2 py-1 text-[11px] font-semibold text-stone-700 hover:border-teal-500/60 cursor-pointer dark:border-slate-700 dark:text-slate-200"
              >
                השמע הכל
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {grp.items.map((ex, ei) => (
                <WordButton
                  key={ei}
                  ex={ex}
                  slow={slow}
                  playing={playingKey === `${key}:${ei}`}
                  onPlay={() => play(`${key}:${ei}`, ex.en)}
                />
              ))}
            </div>
          </div>
        );
      })}

      {section.pairs && (
        <div className="space-y-2">
          <p className="text-xs font-bold text-teal-800 dark:text-teal-300">זוגות להשוואה</p>
          {section.pairs.map((pair, pi) => (
            <div key={pi} className="flex flex-wrap items-center gap-2">
              <WordButton ex={pair.a} slow={slow} playing={playingKey === `s${sectionIndex}-p${pi}a`} onPlay={() => play(`s${sectionIndex}-p${pi}a`, pair.a.en)} />
              <span className="text-xs text-stone-400">מול</span>
              <WordButton ex={pair.b} slow={slow} playing={playingKey === `s${sectionIndex}-p${pi}b`} onPlay={() => play(`s${sectionIndex}-p${pi}b`, pair.b.en)} />
              {pair.noteHe && <span className="text-[11px] text-stone-600 dark:text-slate-300">{pair.noteHe}</span>}
            </div>
          ))}
        </div>
      )}

      {section.tipHe && (
        <div className="flex gap-2 rounded-xl bg-amber-50 p-3 text-xs leading-relaxed text-stone-800 dark:bg-amber-950/30 dark:text-slate-200">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
          <span dir="rtl">{section.tipHe}</span>
        </div>
      )}
    </section>
  );
}

function LessonView({
  lesson,
  slow,
  setSlow,
  passedBefore,
  onQuizPassed,
}: {
  lesson: PronLesson;
  slow: boolean;
  setSlow: (v: boolean) => void;
  passedBefore: boolean;
  onQuizPassed: () => void;
}) {
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-stone-900 dark:text-slate-50" dir="rtl">
          {lesson.titleHe}
        </h2>
        <p className="mt-1 text-sm text-stone-600 dark:text-slate-300" dir="rtl">
          {lesson.subtitleHe}
        </p>
      </div>
      <button
        type="button"
        onClick={() => setSlow(!slow)}
        aria-pressed={slow}
        className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-3 text-xs font-semibold cursor-pointer ${
          slow
            ? 'border-teal-600 bg-teal-600 text-white'
            : 'border-stone-200 bg-white text-stone-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
        }`}
      >
        <Turtle className="h-4 w-4" />
        {slow ? 'הקראה איטית: פעילה' : 'הקראה איטית'}
      </button>
      {lesson.sections.map((s, i) => (
        <SectionView key={i} sectionIndex={i} section={s} slow={slow} playingKey={playingKey} setPlayingKey={setPlayingKey} />
      ))}
      <section className="space-y-2 rounded-2xl border border-rose-200 bg-rose-50/60 p-4 dark:border-rose-900 dark:bg-rose-950/20">
        <h3 className="flex items-center gap-2 text-base font-bold text-stone-900 dark:text-slate-50">
          <AlertTriangle className="h-4 w-4 text-rose-600" />
          טעויות נפוצות
        </h3>
        <ul className="space-y-1.5">
          {lesson.mistakesHe.map((m, i) => (
            <li key={i} className="text-sm leading-relaxed text-stone-800 dark:text-slate-200" dir="rtl">
              • {m}
            </li>
          ))}
        </ul>
      </section>
      {lesson.quiz && lesson.quiz.length > 0 ? (
        <LessonQuiz
          key={lesson.id}
          quiz={lesson.quiz}
          slow={slow}
          passedBefore={passedBefore}
          onPass={onQuizPassed}
        />
      ) : (
        <PronunciationQuiz
          key={lesson.id}
          lesson={lesson}
          slow={slow}
          passedBefore={passedBefore}
          onPass={onQuizPassed}
        />
      )}
    </div>
  );
}

export function PronunciationLessons({ isOpen, progress, onMarkOpened, onQuizPassed, onClose }: Props) {
  const [lessonId, setLessonId] = useState<string | null>(null);
  const [slow, setSlow] = useState(false);
  /** Which tab of the learning sheet is open. */
  const [tab, setTab] = useState<'lessons' | 'course'>('lessons');
  /** Where the open lesson was opened from, so back returns there. */
  const [origin, setOrigin] = useState<'lessons' | 'course'>('lessons');

  useEffect(() => {
    if (!isOpen) {
      stopSpeaking();
      setLessonId(null);
    }
  }, [isOpen]);

  const openLesson = (id: string) => {
    stopSpeaking();
    setOrigin(tab);
    setLessonId(id);
    onMarkOpened(id);
  };

  const backRef = useRef<() => void>(() => {});
  useEffect(() => {
    if (!isOpen) return;
    const handler = () => backRef.current();
    window.addEventListener('pron-lessons-back', handler);
    return () => window.removeEventListener('pron-lessons-back', handler);
  }, [isOpen]);

  if (!isOpen) return null;
  const lesson = lessonId ? getPronLesson(lessonId) : undefined;
  const idx = lesson ? PRON_LESSONS.findIndex((l) => l.id === lesson.id) : -1;
  const next = idx >= 0 ? PRON_LESSONS[idx + 1] : undefined;
  const passedCount = PRON_LESSONS.filter((l) => progress.quizPassed[l.id]).length;
  const openedCount = PRON_LESSONS.filter((l) => progress.opened[l.id]).length;

  const back = () => {
    stopSpeaking();
    if (lesson) {
      setLessonId(null);
      setTab(origin);
    } else onClose();
  };

  backRef.current = back;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="שיעורי קריאה והגייה"
      data-pron-lessons="open"
      dir="rtl"
      className="safe-area-header fixed inset-0 z-[65] flex flex-col bg-[#FAF9F5] dark:bg-slate-950"
    >
      <header className="flex items-center gap-3 border-b border-stone-200 px-4 py-3 dark:border-slate-800">
        <button
          type="button"
          onClick={back}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 text-sm font-semibold text-stone-700 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          <ArrowRight className="h-4 w-4" />
          {lesson ? (origin === 'course' ? 'הקורס' : 'כל השיעורים') : 'חזרה'}
        </button>
        <div className="flex items-center gap-2 text-stone-900 dark:text-slate-50">
          <GraduationCap className="h-5 w-5 text-teal-700 dark:text-teal-400" />
          <span className="text-base font-bold">
            {lesson ? 'שיעור' : tab === 'course' ? 'קורס מימ״ד' : 'שיעורי קריאה והגייה'}
          </span>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="mx-auto max-w-2xl space-y-5" style={{ paddingBottom: 'calc(2.5rem + env(safe-area-inset-bottom))' }}>
          {!lesson && (
            <>
              <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-stone-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-950/60">
                {([
                  { id: 'lessons', label: 'שיעורים' },
                  { id: 'course', label: 'קורס 10 שבועות' },
                ] as const).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      stopSpeaking();
                      setTab(t.id);
                    }}
                    aria-pressed={tab === t.id}
                    className={`min-h-[40px] rounded-lg px-2 text-sm font-bold cursor-pointer transition-colors ${
                      tab === t.id
                        ? 'bg-teal-700 text-white dark:bg-teal-600'
                        : 'text-stone-600 hover:bg-stone-100 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {tab === 'course' && <CourseView progress={progress} onOpenLesson={openLesson} />}

              {tab === 'lessons' && (
              <>
              <div className="space-y-2">
                <p className="text-sm leading-relaxed text-stone-700 dark:text-slate-300">
                  שיעורים קצרים על קריאה, הגייה ודקדוק. לחץ על כל מילה כדי לשמוע אותה, ובסוף כל שיעור מחכה בוחן קצר.
                </p>
                <div className="flex flex-wrap gap-3 text-xs font-semibold text-stone-600 dark:text-slate-300">
                  <span>נפתחו: <strong className="font-num text-teal-700 dark:text-teal-400">{openedCount}/{PRON_LESSONS.length}</strong></span>
                  <span>·</span>
                  <span>בוחן הושלם: <strong className="font-num text-emerald-700 dark:text-emerald-400">{passedCount}/{PRON_LESSONS.length}</strong></span>
                </div>
              </div>
              {CATEGORIES.map((cat) => {
                const lessons = PRON_LESSONS.filter((l) => l.categoryId === cat.id);
                return (
                  <div key={cat.id} className="space-y-2">
                    <div>
                      <h2 className="text-base font-bold text-stone-900 dark:text-slate-50">{cat.titleHe}</h2>
                      <p className="text-xs text-stone-600 dark:text-slate-400">{cat.subtitleHe}</p>
                    </div>
                    {lessons.map((l) => {
                      const passed = Boolean(progress.quizPassed[l.id]);
                      const isOpened = Boolean(progress.opened[l.id]);
                      return (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => openLesson(l.id)}
                          className="flex w-full items-center gap-3 rounded-2xl border border-stone-200 bg-white p-3 text-start cursor-pointer hover:border-teal-500/60 dark:border-slate-700 dark:bg-slate-900"
                        >
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                              passed
                                ? 'bg-emerald-600 text-white'
                                : isOpened
                                ? 'bg-teal-600 text-white'
                                : 'bg-stone-100 text-transparent dark:bg-slate-800'
                            }`}
                            title={passed ? 'בוחן הושלם' : isOpened ? 'נפתח' : ''}
                          >
                            {passed ? <Award className="h-4 w-4" /> : <Check className="h-4 w-4" />}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-bold text-stone-900 dark:text-slate-50">{l.titleHe}</span>
                            <span className="block text-xs text-stone-600 dark:text-slate-400">{l.subtitleHe}</span>
                          </span>
                          <ChevronLeft className="h-4 w-4 shrink-0 text-stone-400" />
                        </button>
                      );
                    })}
                  </div>
                );
              })}
              </>
              )}
            </>
          )}

          {lesson && (
            <>
              <LessonView
                lesson={lesson}
                slow={slow}
                setSlow={setSlow}
                passedBefore={Boolean(progress.quizPassed[lesson.id])}
                onQuizPassed={() => onQuizPassed(lesson.id)}
              />
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setLessonId(null);
                  }}
                  className="flex-1 rounded-xl border border-stone-200 bg-white py-3 text-sm font-semibold text-stone-700 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  כל השיעורים
                </button>
                {next && (
                  <button
                    type="button"
                    onClick={() => {
                      openLesson(next.id);
                      document.querySelector('[data-pron-lessons] .overflow-y-auto')?.scrollTo({ top: 0 });
                    }}
                    className="flex-1 rounded-xl bg-teal-700 py-3 text-sm font-semibold text-white cursor-pointer hover:bg-teal-800"
                  >
                    השיעור הבא
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
export default PronunciationLessons;
