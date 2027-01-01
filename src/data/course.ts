/**
 * The Meimad course structure, week by week, as it is taught in class.
 * Week numbers, topics and text names follow the course syllabus; `lessonIds`
 * point at the lessons in src/data/pronunciation that practise each topic.
 */
export interface CourseWeek {
  week: number;
  /** Topics exactly as the syllabus names them, in Hebrew. */
  topicsHe: string[];
  /** The text the course reads that week. */
  textHe: string;
  /** Lessons that practise this week's topics. Empty while the week is not built. */
  lessonIds: string[];
}

/** Lessons worth having before week one: they come up in every text. */
export const COURSE_FOUNDATIONS: string[] = ['cap-letters', 'word-families-meaning', 'affixes'];

export const COURSE_WEEKS: CourseWeek[] = [
  {
    week: 1,
    topicsHe: ['חלקי דיבר', 'מבנה המשפט', 'שימוש במילון'],
    textHe: 'תרגול בסיסי לפי חוברת העבודה',
    lessonIds: ['parts-of-speech', 'dictionary-use'],
  },
  {
    week: 2,
    topicsHe: ['מילות שאלה', 'איך מתרגמים שאלה'],
    textHe: 'Food in China',
    lessonIds: ['wh-words'],
  },
  {
    week: 3,
    topicsHe: ['כינויי גוף', 'הווה פשוט'],
    textHe: 'Playstation',
    lessonIds: ['pronouns', 'tenses'],
  },
  {
    week: 4,
    topicsHe: ['עבר פשוט'],
    textHe: 'Homeschooling',
    lessonIds: ['tenses'],
  },
  {
    week: 5,
    topicsHe: ['עתיד', 'הפעלים BE ו-HAVE'],
    textHe: 'Reading Books',
    lessonIds: ['verb-be', 'verb-have'],
  },
  {
    week: 6,
    topicsHe: ['הווה ממושך'],
    textHe: 'Working from Home',
    lessonIds: ['tenses'],
  },
  {
    week: 7,
    topicsHe: ['מילות קישור'],
    textHe: 'The Importance of Exercise',
    lessonIds: [],
  },
  {
    week: 8,
    topicsHe: ['התייחסות לכינוי בטקסט'],
    textHe: 'The Role of Water in Our Bodies',
    lessonIds: [],
  },
  {
    week: 9,
    topicsHe: ['פעלים מודאליים'],
    textHe: 'טקסט נוסף',
    lessonIds: [],
  },
  {
    week: 10,
    topicsHe: ['השוואות'],
    textHe: 'Methane',
    lessonIds: [],
  },
];
