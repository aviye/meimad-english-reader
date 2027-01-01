import { Check, ChevronLeft, FileText, GraduationCap } from 'lucide-react';
import { COURSE_FOUNDATIONS, COURSE_WEEKS } from '../data/course';
import { getPronLesson } from '../data/pronunciation';
import { LessonProgress } from '../types/story';

interface Props {
  progress: LessonProgress;
  onOpenLesson: (id: string) => void;
  onOpenText: (storyId: string) => void;
}

/**
 * The Meimad course, week by week. Each week lists the topics taught in class and
 * links to the lessons in the app that practise them. Weeks whose lesson or text
 * is not written yet say so plainly instead of pretending to be ready.
 */
export function CourseView({ progress, onOpenLesson, onOpenText }: Props) {
  const lessonRow = (id: string) => {
    const lesson = getPronLesson(id);
    if (!lesson) return null;
    const passed = Boolean(progress.quizPassed[id]);
    const opened = Boolean(progress.opened[id]);
    return (
      <button
        key={id}
        type="button"
        onClick={() => onOpenLesson(id)}
        className="flex w-full items-center gap-2.5 rounded-xl border border-stone-200 bg-white p-2.5 text-start cursor-pointer hover:border-teal-500/60 dark:border-slate-700 dark:bg-slate-900"
      >
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
            passed
              ? 'bg-emerald-600 text-white'
              : opened
              ? 'bg-teal-600 text-white'
              : 'bg-stone-100 text-transparent dark:bg-slate-800'
          }`}
        >
          <Check className="h-3.5 w-3.5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-bold text-stone-900 dark:text-slate-50">{lesson.titleHe}</span>
          <span className="block text-[11px] text-stone-600 dark:text-slate-400">{lesson.subtitleHe}</span>
        </span>
        <ChevronLeft className="h-4 w-4 shrink-0 text-stone-400" />
      </button>
    );
  };

  return (
    <div className="space-y-5">
      <p className="text-sm leading-relaxed text-stone-700 dark:text-slate-300">
        הקורס של מימ״ד, שבוע אחרי שבוע. בכל שבוע מופיעים הנושאים שנלמדים בכיתה, והשיעור שמתרגל אותם כאן.
        השיעורים הם הסבר בעברית עם דוגמאות להשמעה ובוחן קצר בסוף.
      </p>

      <section className="space-y-2">
        <div>
          <h2 className="text-base font-bold text-stone-900 dark:text-slate-50">יסודות שכדאי לפני השבוע הראשון</h2>
          <p className="text-xs text-stone-600 dark:text-slate-400">נושאים שחוזרים בכל טקסט: אותיות גדולות, משפחות מילים ותחיליות וסיומות.</p>
        </div>
        {COURSE_FOUNDATIONS.map((id) => lessonRow(id))}
      </section>

      {COURSE_WEEKS.map((week) => {
        const lessons = week.lessonIds.map((id) => getPronLesson(id)).filter(Boolean);
        const allPassed = week.lessonIds.length > 0 && week.lessonIds.every((id) => progress.quizPassed[id]);
        return (
          <section
            key={week.week}
            className="space-y-2 rounded-2xl border border-stone-200 bg-[#FAF9F5] p-3.5 dark:border-slate-700 dark:bg-slate-900/60"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-stone-900 dark:text-slate-50">
                  <span className="font-num inline-flex h-6 w-6 items-center justify-center rounded-lg bg-teal-700 text-xs font-bold text-white dark:bg-teal-600">
                    {week.week}
                  </span>
                  שבוע {week.week}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-stone-700 dark:text-slate-300">
                  {week.topicsHe.join(' · ')}
                </p>
                {week.textStoryId ? (
                  <button
                    type="button"
                    onClick={() => onOpenText(week.textStoryId as string)}
                    className="mt-1.5 inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-2.5 py-1 text-[11px] font-bold text-stone-700 cursor-pointer hover:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    title="פתח את הטקסט של השבוע"
                  >
                    <FileText className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
                    <span>טקסט: {week.textHe}</span>
                    <ChevronLeft className="h-3.5 w-3.5 text-stone-400" />
                  </button>
                ) : (
                  <p className="mt-1 text-[11px] text-stone-500 dark:text-slate-400">טקסט: {week.textHe}</p>
                )}
              </div>
              {allPassed && (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <Check className="h-3 w-3" />
                  הושלם
                </span>
              )}
            </div>

            {lessons.length > 0 ? (
              <div className="space-y-1.5">{week.lessonIds.map((id) => lessonRow(id))}</div>
            ) : (
              <p className="rounded-xl border border-dashed border-stone-300 px-3 py-2 text-[11px] text-stone-500 dark:border-slate-700 dark:text-slate-400">
                השיעור של השבוע הזה עדיין בבנייה. בינתיים אפשר לתרגל סיפורים והשלמות משפט מהמסך הראשי.
              </p>
            )}
          </section>
        );
      })}

      <div className="flex gap-2 rounded-2xl border border-teal-200 bg-teal-50/60 p-3 dark:border-teal-800/70 dark:bg-teal-950/30">
        <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" />
        <p className="text-[11px] leading-relaxed text-stone-700 dark:text-slate-300">
          הטקסטים והתרגול לכל שבוע נוספים בהדרגה. שיעור שסימנת בו בוחן מוצלח מסומן בירוק, וההתקדמות נשמרת במכשיר.
        </p>
      </div>
    </div>
  );
}
