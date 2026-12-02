import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import { useCurriculum } from '../../hooks/useCurriculum';
import { VirtualLessonViewer } from '../../components/child/VirtualLessonViewer';
import { Button } from '../../components/common/Button';
import {
  BookOpen,
  CheckCircle2,
  PlayCircle,
  ArrowLeft,
  Sparkles,
  FileCheck,
  RefreshCw,
} from 'lucide-react';

export const SubjectDetailPage: React.FC = () => {
  const { subjectId, lessonId } = useParams<{ subjectId: string; lessonId?: string }>();
  const navigate = useNavigate();
  const { language, t, formatNumber } = useLanguage();
  const {
    getSubjectById,
    getChaptersBySubject,
    getLessonsByChapter,
    getLessonById,
    completedLessonIds,
    markLessonCompleted,
  } = useCurriculum();

  const subject = subjectId ? getSubjectById(subjectId) : undefined;
  if (!subject) {
    return (
      <div className="bg-white rounded-3xl p-8 text-center border-2 border-slate-200 space-y-4">
        <p className="text-lg font-black text-slate-700">বিষয়টি পাওয়া যায়নি।</p>
        <Button onClick={() => navigate('/learn')}>{t('backToSubjects')}</Button>
      </div>
    );
  }

  const activeLesson = lessonId ? getLessonById(lessonId) : undefined;

  if (activeLesson) {
    return (
      <VirtualLessonViewer
        lesson={activeLesson}
        isCompleted={completedLessonIds.includes(activeLesson.id)}
        onCompleteLesson={(id) => markLessonCompleted(id, 5)}
        onBack={() => navigate(`/learn/subject/${subject.id}`)}
      />
    );
  }

  const chapters = getChaptersBySubject(subject.id);

  const lessonTypeBadge = {
    lesson: { label: t('lessonTypeLesson'), color: 'bg-sky-100 text-sky-800', icon: BookOpen },
    revision: { label: t('lessonTypeRevision'), color: 'bg-amber-100 text-amber-800', icon: RefreshCw },
    assessment: { label: t('lessonTypeAssessment'), color: 'bg-purple-100 text-purple-800', icon: FileCheck },
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Back Link */}
      <button
        onClick={() => navigate('/learn')}
        className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-amber-50 text-slate-700 font-black text-sm rounded-2xl border-2 border-slate-200 transition cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{t('backToSubjects')}</span>
      </button>

      {/* Subject Introduction Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-amber-300 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="w-20 h-20 rounded-3xl bg-amber-100 border-2 border-amber-200 flex items-center justify-center text-5xl flex-shrink-0 shadow-inner">
            {subject.icon}
          </div>
          <div className="space-y-1">
            <span className="px-3 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black inline-block">
              {t('virtualClassroomTag')}
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-800">
              {language === 'bn' ? subject.titleBn : subject.titleEn}
            </h1>
            <p className="text-sm font-semibold text-slate-500">
              {language === 'bn' ? subject.subtitleBn : subject.subtitleEn}
            </p>
          </div>
        </div>

        <div className="bg-amber-50/70 rounded-2xl p-4 sm:p-5 border border-amber-200">
          <h3 className="text-xs font-black text-amber-900 uppercase tracking-wider mb-1">
            📖 {t('subjectIntroTitle')}
          </h3>
          <p className="text-sm sm:text-base font-semibold text-slate-700 leading-relaxed">
            {language === 'bn' ? subject.introductionBn : subject.introductionEn}
          </p>
        </div>
      </div>

      {/* Chapters & Lessons List */}
      <div className="space-y-6">
        <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-amber-500" />
          <span>{t('chaptersListTitle')}</span>
        </h2>

        {chapters.length === 0 && (
          <div className="bg-white rounded-3xl p-8 text-center border-2 border-slate-100 text-slate-500 font-bold">
            এই বিষয়ে শীঘ্রই নতুন অধ্যায় যোগ করা হবে। অভিভাবক ড্যাশবোর্ডের CMS থেকেও অধ্যায় যোগ করা যাবে।
          </div>
        )}

        {chapters.map((chapter) => {
          const chapterLessons = getLessonsByChapter(chapter.id);
          const outcomes = language === 'bn' ? chapter.learningOutcomesBn : chapter.learningOutcomesEn;

          return (
            <div
              key={chapter.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-slate-200 shadow-xs space-y-5"
            >
              <div className="border-b border-slate-100 pb-4 space-y-2">
                <span className="text-xs font-black text-amber-800 bg-amber-100 px-3 py-0.5 rounded-full">
                  অধ্যায় {formatNumber(chapter.chapterNumber)}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-800">
                  {language === 'bn' ? chapter.titleBn : chapter.titleEn}
                </h3>
                <p className="text-sm font-semibold text-slate-500">
                  {language === 'bn' ? chapter.descriptionBn : chapter.descriptionEn}
                </p>

                {outcomes.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {outcomes.map((o, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full"
                      >
                        🎯 {o}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Lessons inside Chapter */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {chapterLessons.map((lesson) => {
                  const isDone = completedLessonIds.includes(lesson.id);
                  const badge = lessonTypeBadge[lesson.lessonType];
                  const BadgeIcon = badge.icon;

                  return (
                    <div
                      key={lesson.id}
                      onClick={() => navigate(`/learn/subject/${subject.id}/lesson/${lesson.id}`)}
                      className={`p-5 rounded-2xl border-2 transition cursor-pointer flex flex-col justify-between gap-4 hover:-translate-y-0.5 hover:shadow-md ${
                        isDone
                          ? 'bg-emerald-50/40 border-emerald-200'
                          : 'bg-slate-50/70 border-slate-200 hover:border-amber-300'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`inline-flex items-center gap-1 text-[11px] font-black px-2.5 py-0.5 rounded-full ${badge.color}`}>
                            <BadgeIcon className="w-3 h-3" />
                            <span>{badge.label}</span>
                          </span>
                          {isDone && (
                            <span className="inline-flex items-center gap-1 text-xs font-black text-emerald-700">
                              <CheckCircle2 className="w-4 h-4 fill-emerald-100" />
                              <span>{t('completed')}</span>
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-3xl">{lesson.icon}</span>
                          <div>
                            <h4 className="text-base sm:text-lg font-black text-slate-800 leading-snug">
                              {language === 'bn' ? lesson.titleBn : lesson.titleEn}
                            </h4>
                            <span className="text-xs font-bold text-slate-400">
                              ⏱️ {formatNumber(lesson.estimatedMinutes)} {t('minutes')}
                            </span>
                          </div>
                        </div>
                      </div>

                      <Button
                        variant={isDone ? 'secondary' : 'primary'}
                        size="md"
                        fullWidth
                        icon={<PlayCircle className="w-5 h-5" />}
                      >
                        {isDone ? 'পুনরায় পড়ো ও অনুশীলন করো' : 'ভার্চুয়াল পাঠ শুরু করো'}
                      </Button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
