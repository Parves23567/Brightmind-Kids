export type Language = 'bn' | 'en';

export type SubjectId =
  | 'bangla'
  | 'english'
  | 'math'
  | 'science'
  | 'gk'
  | 'logic'
  | 'creative'
  | 'lifeskills'
  | 'coding';

export type CurriculumCategory = 'nctb' | 'international';

export interface ChildProfile {
  id: string;
  nameBn: string;
  nameEn: string;
  gradeBn: string;
  gradeEn: string;
  schoolBn: string;
  schoolEn: string;
  avatar: string;
  totalStars: number;
  streakDays: number;
  completedLessons: number;
  xpPoints: number;
}

export interface DailyGoal {
  targetMinutes: number;
  completedMinutes: number;
  targetLessons: number;
  completedLessons: number;
  starsEarnedToday: number;
}

export interface Subject {
  id: SubjectId;
  curriculum: CurriculumCategory;
  titleBn: string;
  titleEn: string;
  subtitleBn: string;
  subtitleEn: string;
  color: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
  accentBg: string;
  icon: string;
  lessonsCount: number;
  completedCount: number;
  descriptionBn: string;
  descriptionEn: string;
}

export interface Chapter {
  id: string;
  subjectId: SubjectId;
  chapterNumber: number;
  titleBn: string;
  titleEn: string;
  isNctbOfficial: boolean;
  isSample: boolean;
  lessons: LessonPreview[];
}

export interface LessonPreview {
  id: string;
  subjectId: SubjectId;
  chapterId?: string;
  titleBn: string;
  titleEn: string;
  topicBn: string;
  topicEn: string;
  progressPercent: number;
  icon: string;
  estimatedMinutes: number;
  explanationBn?: string;
  explanationEn?: string;
}

export type QuestionType =
  | 'mcq'
  | 'true_false'
  | 'picture_select'
  | 'matching'
  | 'fill_blank';

export interface QuizQuestion {
  id: string;
  subjectId: SubjectId;
  lessonId?: string;
  type: QuestionType;
  promptBn: string;
  promptEn: string;
  optionsBn: string[];
  optionsEn: string[];
  correctAnswerIndex: number;
  hintBn: string;
  hintEn: string;
  explanationBn: string;
  explanationEn: string;
  visualEmoji?: string;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  subjectId: SubjectId;
  totalQuestions: number;
  correctAnswers: number;
  starsEarned: number;
  timestamp: string;
}

export type GameCategory = 'math' | 'english' | 'logic' | 'science';

export interface GameItem {
  id: string;
  category: GameCategory;
  titleBn: string;
  titleEn: string;
  categoryBn: string;
  categoryEn: string;
  icon: string;
  color: string;
  starsReward: number;
  isUnlocked: boolean;
  descriptionBn: string;
  descriptionEn: string;
}

export interface AwardItem {
  id: string;
  titleBn: string;
  titleEn: string;
  descriptionBn: string;
  descriptionEn: string;
  icon: string;
  unlockedAt?: string;
  starsRequired: number;
  isUnlocked: boolean;
  category: 'learning' | 'streak' | 'game' | 'special';
}

export interface RoutineItem {
  id: string;
  timeSlotBn: string;
  timeSlotEn: string;
  subjectId: SubjectId;
  topicBn: string;
  topicEn: string;
  durationMinutes: number;
  isCompleted: boolean;
  dayIndex: number; // 0 to 6 (Sat to Fri)
}

export interface ParentAnalytics {
  weeklyMinutes: number[];
  days: string[];
  attendanceRate: number;
  totalTimeThisWeekMinutes: number;
  strongSubjectsBn: string[];
  strongSubjectsEn: string[];
  attentionNeededBn: string[];
  attentionNeededEn: string[];
  recommendationsBn: string[];
  recommendationsEn: string[];
}

export interface ParentSettings {
  language: Language;
  dailyTimeLimitMinutes: number;
  soundEffects: boolean;
  backgroundMusic: boolean;
  dailyReminderTime: string;
  highContrast: boolean;
  parentPin: string;
  aiTutorApproved: boolean;
  contentApprovalRequired: boolean;
}

export type ContentStatus = 'draft' | 'under_review' | 'approved' | 'published';

export interface CmsLessonItem {
  id: string;
  subjectId: SubjectId;
  titleBn: string;
  titleEn: string;
  curriculum: CurriculumCategory;
  status: ContentStatus;
  updatedAt: string;
}
