export type Language = 'bn' | 'en';

export type SubjectId =
  | 'bangla'
  | 'english'
  | 'math'
  | 'social_studies'
  | 'science'
  | 'islamic'
  | 'world_knowledge'
  | 'digital_literacy'
  | 'steam'
  | 'life_skills'
  | 'health'
  | 'arts';

export type CurriculumCategory =
  | 'nctb_aligned'
  | 'international'
  | 'islamic'
  | 'modern_skills';

export type DifficultyLevel = 'easy' | 'medium' | 'challenge';

export type ContentStatus = 'draft' | 'under_review' | 'approved' | 'published';

export type IllustrationPreset =
  | 'bangla_vowels'
  | 'english_phonics'
  | 'math_counting'
  | 'bangladesh_map'
  | 'science_plant'
  | 'islamic_dua'
  | 'world_globe'
  | 'computer_parts'
  | 'steam_gears'
  | 'life_saving'
  | 'health_plate'
  | 'arts_colors';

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
  id: SubjectId | string;
  order: number;
  curriculum: CurriculumCategory;
  titleBn: string;
  titleEn: string;
  subtitleBn: string;
  subtitleEn: string;
  introductionBn: string;
  introductionEn: string;
  descriptionBn: string;
  descriptionEn: string;
  color: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
  accentBg: string;
  icon: string;
  ageRange: string;
  classLevel: string;
  status: ContentStatus;
}

export interface Chapter {
  id: string;
  subjectId: string;
  chapterNumber: number;
  titleBn: string;
  titleEn: string;
  descriptionBn: string;
  descriptionEn: string;
  learningOutcomesBn: string[];
  learningOutcomesEn: string[];
  curriculum: CurriculumCategory;
  status: ContentStatus;
}

export interface LessonExample {
  id: string;
  titleBn: string;
  titleEn: string;
  detailBn: string;
  detailEn: string;
  visualEmoji?: string;
}

export interface LessonDefinition {
  id: string;
  termBn: string;
  termEn: string;
  meaningBn: string;
  meaningEn: string;
}

export interface TryItActivity {
  id: string;
  promptBn: string;
  promptEn: string;
  instructionBn: string;
  instructionEn: string;
  interactiveItems: {
    id: string;
    labelBn: string;
    labelEn: string;
    emoji: string;
    isCorrectMatch?: boolean;
    feedbackBn: string;
    feedbackEn: string;
  }[];
}

export interface PracticeExercise {
  id: string;
  questionBn: string;
  questionEn: string;
  optionsBn: string[];
  optionsEn: string[];
  correctIndex: number;
  feedbackBn: string;
  feedbackEn: string;
}

export interface IslamicContentBlock {
  arabicText: string;
  pronunciationBn: string;
  pronunciationEn: string;
  meaningBn: string;
  meaningEn: string;
  reference: string;
}

export interface QuizQuestion {
  id: string;
  subjectId: string;
  lessonId?: string;
  type: 'mcq' | 'true_false' | 'picture_select' | 'fill_blank';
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

export interface VirtualLesson {
  id: string;
  subjectId: string;
  chapterId: string;
  order: number;
  lessonType: 'lesson' | 'revision' | 'assessment';
  titleBn: string;
  titleEn: string;
  ageRange: string;
  classLevel: string;
  difficulty: DifficultyLevel;
  curriculum: CurriculumCategory;
  status: ContentStatus;
  estimatedMinutes: number;
  icon: string;
  illustrationPreset: IllustrationPreset;
  customImageUrl?: string;
  audioNarrationBn: string;
  audioNarrationEn: string;
  references: string[];
  // 10-Section Virtual Learning Content
  objectivesBn: string[]; // 1. আজ আমরা কী শিখব?
  objectivesEn: string[];
  explanationBn: string; // 2. সহজ ভাষায় মূল আলোচনা
  explanationEn: string;
  definitions: LessonDefinition[];
  examples: LessonExample[]; // 3. উদাহরণ দিয়ে বোঝা
  islamicContent?: IslamicContentBlock; // Verified Arabic + Pronunciation + Ref
  importantFactsBn: string[]; // 5. গুরুত্বপূর্ণ তথ্য
  importantFactsEn: string[];
  tryItActivity: TryItActivity; // 6. নিজে চেষ্টা করি
  practiceExercises: PracticeExercise[]; // 7. অনুশীলনী
  quizQuestions: QuizQuestion[]; // 8 & 9. কুইজ + সঠিক উত্তর ও ব্যাখ্যা
  summaryBn: string; // 10. আজকের শেখা
  summaryEn: string;
  learningOutcomesBn: string[];
  learningOutcomesEn: string[];
}

export interface LessonPreview {
  id: string;
  subjectId: string;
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

export interface QuizAttempt {
  id: string;
  quizId: string;
  subjectId: string;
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
  subjectId: string;
  topicBn: string;
  topicEn: string;
  durationMinutes: number;
  isCompleted: boolean;
  dayIndex: number;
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

export interface CmsLessonItem {
  id: string;
  subjectId: string;
  titleBn: string;
  titleEn: string;
  curriculum: CurriculumCategory;
  status: ContentStatus;
  updatedAt: string;
}
