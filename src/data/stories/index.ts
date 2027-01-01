import { Story } from '../../types/story';
import { STORIES_PART_1 } from './part1';
import { STORIES_PART_2 } from './part2';
import { STORIES_PART_3 } from './part3';
import { STORIES_PART_4 } from './part4';
import { STORIES_PART_5 } from './part5';
import { STORIES_PART_6 } from './part6';
import { STORIES_PART_7 } from './part7';
import { COURSE_TEXTS } from './courseTexts';

export const ALL_STORIES: Story[] = [
  ...STORIES_PART_1,
  ...STORIES_PART_2,
  ...STORIES_PART_3,
  ...STORIES_PART_4,
  ...STORIES_PART_5,
  ...STORIES_PART_6,
  ...STORIES_PART_7,
  ...COURSE_TEXTS,
];
