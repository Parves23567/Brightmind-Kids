import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Subject, Chapter, VirtualLesson, ContentStatus } from '../types';
import {
  initialVirtualSubjects,
  initialVirtualChapters,
  initialVirtualLessons,
} from '../data/curriculum';

const KEYS = {
  SUBJECTS: 'bmk_virtual_subjects_v2',
  CHAPTERS: 'bmk_virtual_chapters_v2',
  LESSONS: 'bmk_virtual_lessons_v2',
  COMPLETED: 'bmk_completed_lessons_v2',
  STARS: 'bmk_earned_stars_v2',
  SYNC_PENDING: 'bmk_sync_pending_v2',
};

interface CurriculumContextType {
  subjects: Subject[];
  chapters: Chapter[];
  lessons: VirtualLesson[];
  completedLessonIds: string[];
  earnedStars: number;
  pendingSyncCount: number;
  // Query helpers
  getPublishedSubjects: () => Subject[];
  getSubjectById: (id: string) => Subject | undefined;
  getChaptersBySubject: (subjectId: string, includeUnpublished?: boolean) => Chapter[];
  getLessonsByChapter: (chapterId: string, includeUnpublished?: boolean) => VirtualLesson[];
  getLessonsBySubject: (subjectId: string, includeUnpublished?: boolean) => VirtualLesson[];
  getLessonById: (lessonId: string) => VirtualLesson | undefined;
  // Student Progress Actions
  markLessonCompleted: (lessonId: string, starsToAdd?: number) => void;
  // Admin CMS CRUD Actions
  addSubject: (subject: Subject) => void;
  updateSubject: (subject: Subject) => void;
  toggleSubjectStatus: (subjectId: string, status: ContentStatus) => void;
  addChapter: (chapter: Chapter) => void;
  updateChapter: (chapter: Chapter) => void;
  reorderChapter: (chapterId: string, direction: 'up' | 'down') => void;
  toggleChapterStatus: (chapterId: string, status: ContentStatus) => void;
  addLesson: (lesson: VirtualLesson) => void;
  updateLesson: (lesson: VirtualLesson) => void;
  deleteLesson: (lessonId: string) => void;
  reorderLesson: (lessonId: string, direction: 'up' | 'down') => void;
  toggleLessonStatus: (lessonId: string, status: ContentStatus) => void;
  syncProgressNow: () => void;
  resetToFactoryDefaults: () => void;
}

const CurriculumContext = createContext<CurriculumContextType | undefined>(undefined);

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      return JSON.parse(raw) as T;
    }
  } catch {
    // ignore corrupted local storage
  }
  return fallback;
}

export const CurriculumProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [subjects, setSubjects] = useState<Subject[]>(() =>
    loadStorage<Subject[]>(KEYS.SUBJECTS, initialVirtualSubjects)
  );
  const [chapters, setChapters] = useState<Chapter[]>(() =>
    loadStorage<Chapter[]>(KEYS.CHAPTERS, initialVirtualChapters)
  );
  const [lessons, setLessons] = useState<VirtualLesson[]>(() =>
    loadStorage<VirtualLesson[]>(KEYS.LESSONS, initialVirtualLessons)
  );
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(() =>
    loadStorage<string[]>(KEYS.COMPLETED, ['lesson_bangla_vowels_1'])
  );
  const [earnedStars, setEarnedStars] = useState<number>(() =>
    loadStorage<number>(KEYS.STARS, 48)
  );
  const [pendingSyncCount, setPendingSyncCount] = useState<number>(() =>
    loadStorage<number>(KEYS.SYNC_PENDING, 0)
  );

  // Persist locally for instant offline access and Admin edits
  useEffect(() => {
    localStorage.setItem(KEYS.SUBJECTS, JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem(KEYS.CHAPTERS, JSON.stringify(chapters));
  }, [chapters]);

  useEffect(() => {
    localStorage.setItem(KEYS.LESSONS, JSON.stringify(lessons));
  }, [lessons]);

  useEffect(() => {
    localStorage.setItem(KEYS.COMPLETED, JSON.stringify(completedLessonIds));
  }, [completedLessonIds]);

  useEffect(() => {
    localStorage.setItem(KEYS.STARS, JSON.stringify(earnedStars));
  }, [earnedStars]);

  useEffect(() => {
    localStorage.setItem(KEYS.SYNC_PENDING, JSON.stringify(pendingSyncCount));
  }, [pendingSyncCount]);

  // Automatic progress synchronization when online
  useEffect(() => {
    const handleOnline = () => {
      if (pendingSyncCount > 0) {
        setPendingSyncCount(0);
      }
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [pendingSyncCount]);

  const getPublishedSubjects = () =>
    [...subjects]
      .filter((s) => s.status === 'published' || s.status === 'approved')
      .sort((a, b) => a.order - b.order);

  const getSubjectById = (id: string) => subjects.find((s) => s.id === id);

  const getChaptersBySubject = (subjectId: string, includeUnpublished = false) =>
    chapters
      .filter(
        (c) =>
          c.subjectId === subjectId &&
          (includeUnpublished || c.status === 'published' || c.status === 'approved')
      )
      .sort((a, b) => a.chapterNumber - b.chapterNumber);

  const getLessonsByChapter = (chapterId: string, includeUnpublished = false) =>
    lessons
      .filter(
        (l) =>
          l.chapterId === chapterId &&
          (includeUnpublished || l.status === 'published' || l.status === 'approved')
      )
      .sort((a, b) => a.order - b.order);

  const getLessonsBySubject = (subjectId: string, includeUnpublished = false) =>
    lessons
      .filter(
        (l) =>
          l.subjectId === subjectId &&
          (includeUnpublished || l.status === 'published' || l.status === 'approved')
      )
      .sort((a, b) => a.order - b.order);

  const getLessonById = (lessonId: string) => lessons.find((l) => l.id === lessonId);

  const markLessonCompleted = (lessonId: string, starsToAdd = 5) => {
    if (!completedLessonIds.includes(lessonId)) {
      setCompletedLessonIds((prev) => [...prev, lessonId]);
      setEarnedStars((prev) => prev + starsToAdd);
    } else {
      setEarnedStars((prev) => prev + 1); // bonus practice star
    }
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setPendingSyncCount((prev) => prev + 1);
    }
  };

  // Admin Subject CRUD
  const addSubject = (subject: Subject) => {
    setSubjects((prev) => [...prev, subject]);
  };

  const updateSubject = (subject: Subject) => {
    setSubjects((prev) => prev.map((s) => (s.id === subject.id ? subject : s)));
  };

  const toggleSubjectStatus = (subjectId: string, status: ContentStatus) => {
    setSubjects((prev) => prev.map((s) => (s.id === subjectId ? { ...s, status } : s)));
  };

  // Admin Chapter CRUD
  const addChapter = (chapter: Chapter) => {
    setChapters((prev) => [...prev, chapter]);
  };

  const updateChapter = (chapter: Chapter) => {
    setChapters((prev) => prev.map((c) => (c.id === chapter.id ? chapter : c)));
  };

  const reorderChapter = (chapterId: string, direction: 'up' | 'down') => {
    const target = chapters.find((c) => c.id === chapterId);
    if (!target) return;
    const siblings = chapters
      .filter((c) => c.subjectId === target.subjectId)
      .sort((a, b) => a.chapterNumber - b.chapterNumber);
    const idx = siblings.findIndex((c) => c.id === chapterId);
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= siblings.length) return;

    const swapTarget = siblings[swapIdx];
    setChapters((prev) =>
      prev.map((c) => {
        if (c.id === target.id) return { ...c, chapterNumber: swapTarget.chapterNumber };
        if (c.id === swapTarget.id) return { ...c, chapterNumber: target.chapterNumber };
        return c;
      })
    );
  };

  const toggleChapterStatus = (chapterId: string, status: ContentStatus) => {
    setChapters((prev) => prev.map((c) => (c.id === chapterId ? { ...c, status } : c)));
  };

  // Admin Lesson CRUD
  const addLesson = (lesson: VirtualLesson) => {
    setLessons((prev) => [...prev, lesson]);
  };

  const updateLesson = (lesson: VirtualLesson) => {
    setLessons((prev) => prev.map((l) => (l.id === lesson.id ? lesson : l)));
  };

  const deleteLesson = (lessonId: string) => {
    setLessons((prev) => prev.filter((l) => l.id !== lessonId));
  };

  const reorderLesson = (lessonId: string, direction: 'up' | 'down') => {
    const target = lessons.find((l) => l.id === lessonId);
    if (!target) return;
    const siblings = lessons
      .filter((l) => l.chapterId === target.chapterId)
      .sort((a, b) => a.order - b.order);
    const idx = siblings.findIndex((l) => l.id === lessonId);
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= siblings.length) return;

    const swapTarget = siblings[swapIdx];
    setLessons((prev) =>
      prev.map((l) => {
        if (l.id === target.id) return { ...l, order: swapTarget.order };
        if (l.id === swapTarget.id) return { ...l, order: target.order };
        return l;
      })
    );
  };

  const toggleLessonStatus = (lessonId: string, status: ContentStatus) => {
    setLessons((prev) => prev.map((l) => (l.id === lessonId ? { ...l, status } : l)));
  };

  const syncProgressNow = () => {
    setPendingSyncCount(0);
  };

  const resetToFactoryDefaults = () => {
    setSubjects(initialVirtualSubjects);
    setChapters(initialVirtualChapters);
    setLessons(initialVirtualLessons);
  };

  return (
    <CurriculumContext.Provider
      value={{
        subjects,
        chapters,
        lessons,
        completedLessonIds,
        earnedStars,
        pendingSyncCount,
        getPublishedSubjects,
        getSubjectById,
        getChaptersBySubject,
        getLessonsByChapter,
        getLessonsBySubject,
        getLessonById,
        markLessonCompleted,
        addSubject,
        updateSubject,
        toggleSubjectStatus,
        addChapter,
        updateChapter,
        reorderChapter,
        toggleChapterStatus,
        addLesson,
        updateLesson,
        deleteLesson,
        reorderLesson,
        toggleLessonStatus,
        syncProgressNow,
        resetToFactoryDefaults,
      }}
    >
      {children}
    </CurriculumContext.Provider>
  );
};

export const useCurriculum = (): CurriculumContextType => {
  const ctx = useContext(CurriculumContext);
  if (!ctx) {
    throw new Error('useCurriculum must be used within a CurriculumProvider');
  }
  return ctx;
};
