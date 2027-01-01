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
  /** Story id of that text in the app, when it has been written. */
  textStoryId?: string;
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
    textStoryId: 'course_w2_food',
    lessonIds: ['wh-words'],
  },
  {
    week: 3,
    topicsHe: ['כינויי גוף', 'הווה פשוט'],
    textHe: 'Playstation',
    textStoryId: 'course_w3_playstation',
    lessonIds: ['pronouns', 'tenses'],
  },
  {
    week: 4,
    topicsHe: ['עבר פשוט'],
    textHe: 'Homeschooling',
    textStoryId: 'course_w4_homeschooling',
    lessonIds: ['tenses'],
  },
  {
    week: 5,
    topicsHe: ['עתיד', 'הפעלים BE ו-HAVE'],
    textHe: 'Reading Books',
    textStoryId: 'course_w5_reading_books',
    lessonIds: ['verb-be', 'verb-have'],
  },
  {
    week: 6,
    topicsHe: ['הווה ממושך'],
    textHe: 'Working from Home',
    textStoryId: 'course_w6_working_from_home',
    lessonIds: ['tenses'],
  },
  {
    week: 7,
    topicsHe: ['מילות קישור'],
    textHe: 'The Importance of Exercise',
    textStoryId: 'course_w7_exercise',
    lessonIds: ['connectors'],
  },
  {
    week: 8,
    topicsHe: ['התייחסות לכינוי בטקסט'],
    textHe: 'The Role of Water in Our Bodies',
    textStoryId: 'course_w8_water',
    lessonIds: ['reference'],
  },
  {
    week: 9,
    topicsHe: ['פעלים מודאליים'],
    textHe: 'כללים ועצות',
    textStoryId: 'course_w9_community_garden',
    lessonIds: ['modals'],
  },
  {
    week: 10,
    topicsHe: ['השוואות'],
    textHe: 'Methane',
    textStoryId: 'course_w10_methane',
    lessonIds: ['comparisons'],
  },
];
