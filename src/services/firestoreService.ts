import type {
  ChildProfile,
  DailyGoal,
  QuizAttempt,
  ParentSettings,
  RoutineItem,
} from '../types';
import {
  mockProfile,
  mockDailyGoal,
  defaultParentSettings,
  mockRoutines,
} from '../data/mockData';
import { firebaseStatus } from './firebase';

const STORAGE_KEYS = {
  PROFILE: 'bmk_child_profile',
  DAILY_GOAL: 'bmk_daily_goal',
  SETTINGS: 'bmk_parent_settings',
  ROUTINES: 'bmk_routines',
  QUIZ_ATTEMPTS: 'bmk_quiz_attempts',
};

export const firestoreService = {
  // Child Profile Operations
  async getChildProfile(): Promise<ChildProfile> {
    const saved = localStorage.getItem(STORAGE_KEYS.PROFILE);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return mockProfile;
  },

  async updateChildStars(addedStars: number): Promise<ChildProfile> {
    const profile = await this.getChildProfile();
    const updated: ChildProfile = {
      ...profile,
      totalStars: profile.totalStars + addedStars,
      xpPoints: profile.xpPoints + addedStars * 10,
    };
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(updated));
    return updated;
  },

  // Daily Goal Operations
  async getDailyGoal(): Promise<DailyGoal> {
    const saved = localStorage.getItem(STORAGE_KEYS.DAILY_GOAL);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return mockDailyGoal;
  },

  async recordStudyMinutes(minutes: number): Promise<DailyGoal> {
    const goal = await this.getDailyGoal();
    const updated: DailyGoal = {
      ...goal,
      completedMinutes: goal.completedMinutes + minutes,
    };
    localStorage.setItem(STORAGE_KEYS.DAILY_GOAL, JSON.stringify(updated));
    return updated;
  },

  // Quiz Attempts Operations
  async recordQuizAttempt(attempt: Omit<QuizAttempt, 'id' | 'timestamp'>): Promise<QuizAttempt> {
    const newAttempt: QuizAttempt = {
      ...attempt,
      id: `attempt_${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    const saved = localStorage.getItem(STORAGE_KEYS.QUIZ_ATTEMPTS);
    const list: QuizAttempt[] = saved ? JSON.parse(saved) : [];
    list.unshift(newAttempt);
    localStorage.setItem(STORAGE_KEYS.QUIZ_ATTEMPTS, JSON.stringify(list));

    // Also reward stars
    if (attempt.starsEarned > 0) {
      await this.updateChildStars(attempt.starsEarned);
    }

    return newAttempt;
  },

  // Parent Settings Operations
  async getParentSettings(): Promise<ParentSettings> {
    const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return defaultParentSettings;
  },

  async saveParentSettings(settings: ParentSettings): Promise<void> {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  },

  // Routine Planner Operations
  async getRoutines(): Promise<RoutineItem[]> {
    const saved = localStorage.getItem(STORAGE_KEYS.ROUTINES);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return mockRoutines;
  },

  async toggleRoutineComplete(id: string): Promise<RoutineItem[]> {
    const list = await this.getRoutines();
    const updated = list.map((item) =>
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    );
    localStorage.setItem(STORAGE_KEYS.ROUTINES, JSON.stringify(updated));
    return updated;
  },

  isDemoMode(): boolean {
    return !firebaseStatus.isConfigured;
  },
};
