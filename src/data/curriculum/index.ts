import { nctbSubjectsList, nctbChaptersList, nctbLessonsList } from './nctbSubjects';
import {
  societyScienceSubjectsList,
  societyScienceChaptersList,
  societyScienceLessonsList,
} from './societyScienceSubjects';
import {
  modernLifeSubjectsList,
  modernLifeChaptersList,
  modernLifeLessonsList,
} from './modernLifeSubjects';
import type { Subject, Chapter, VirtualLesson } from '../../types';

export const initialVirtualSubjects: Subject[] = [
  ...nctbSubjectsList,
  ...societyScienceSubjectsList,
  ...modernLifeSubjectsList,
].sort((a, b) => a.order - b.order);

export const initialVirtualChapters: Chapter[] = [
  ...nctbChaptersList,
  ...societyScienceChaptersList,
  ...modernLifeChaptersList,
];

export const initialVirtualLessons: VirtualLesson[] = [
  ...nctbLessonsList,
  ...societyScienceLessonsList,
  ...modernLifeLessonsList,
];
