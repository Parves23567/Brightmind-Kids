export type Language = 'bn' | 'en';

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
}

export interface DailyGoal {
  targetMinutes: number;
  completedMinutes: number;
  targetLessons: number;
  completedLessons: number;
  starsEarnedToday: number;
}

export type SubjectId = 'bangla' | 'english' | 'math' | 'science';

export interface Subject {
  id: SubjectId;
  titleBn: string;
  titleEn: string;
  subtitleBn: string;
  subtitleEn: string;
  color: string; // Tailwind color theme identifier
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

export interface LessonPreview {
  id: string;
  subjectId: SubjectId;
  titleBn: string;
  titleEn: string;
  topicBn: string;
  topicEn: string;
  progressPercent: number;
  icon: string;
  estimatedMinutes: number;
}

export interface GameItem {
  id: string;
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
}
