import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import { useCurriculum } from '../../hooks/useCurriculum';
import { mockQuizQuestions } from '../../data/mockData';
import type { CurriculumCategory } from '../../types';
import { ProgressBar } from '../../components/common/ProgressBar';
import { Button } from '../../components/common/Button';
import { SmartQuizEngine } from '../../components/common/SmartQuizEngine';
import {
  BookOpen,
  PlayCircle,
  HelpCircle,
  Info,
} from 'lucide-react';

export const LearnPage: React.FC = () => {
  const { language, t, formatNumber } = useLanguage();
  const navigate = useNavigate();
  const {
    getPublishedSubjects,
    getChaptersBySubject,
    getLessonsBySubject,
    completedLessonIds,
  } = useCurriculum();

  const [curriculumTab, setCurriculumTab] = useState<CurriculumCategory | 'all'>('all');
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  const allSubjects = getPublishedSubjects();
  const filteredSubjects =
    curriculumTab === 'all'
      ? allSubjects
      : allSubjects.filter((s) => s.curriculum === curriculumTab);

  const categoryLabels: Record<CurriculumCategory, string> = {
    nctb_aligned: t('catNctbAligned'),
    international: t('catInternational'),
    islamic: t('catIslamic'),
    modern_skills: t('catModernSkills'),
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 rounded-3xl p-6 sm:p-8 text-white shadow-sm border-2 border-sky-300">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-black backdrop-blur-sm">
                {t('virtualClassroomTag')}
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black">
              {t('learnHeaderTitle')}
            </h1>
            <p className="text-sky-100 font-semibold text-sm sm:text-base mt-1 max-w-2xl">
              {t('learnHeaderSubtitle')}
            </p>
          </div>

          <div className="flex-shrink-0">
            <Button
              variant="primary"
              size="lg"
              onClick={() => setIsQuizOpen(true)}
              icon={<HelpCircle className="w-5 h-5 text-amber-950" />}
              className="font-black shadow-lg"
            >
              কুইজ দাও 🌟
            </Button>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto border-b border-slate-200 pb-3 no-scrollbar">
        <button
          onClick={() => setCurriculumTab('all')}
          className={`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm whitespace-nowrap transition cursor-pointer ${
            curriculumTab === 'all'
              ? 'bg-amber-400 text-amber-950 shadow-sm border-2 border-amber-300'
              : 'bg-white text-slate-700 hover:bg-slate-100 border-2 border-slate-200'
          }`}
        >
          {t('catAll')} ({formatNumber(allSubjects.length)})
        </button>

        <button
          onClick={() => setCurriculumTab('nctb_aligned')}
          className={`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm whitespace-nowrap transition cursor-pointer ${
            curriculumTab === 'nctb_aligned'
              ? 'bg-emerald-500 text-white shadow-sm border-2 border-emerald-400'
              : 'bg-white text-slate-700 hover:bg-slate-100 border-2 border-slate-200'
          }`}
        >
          🇧🇩 {t('catNctbAligned')}
        </button>

        <button
          onClick={() => setCurriculumTab('islamic')}
          className={`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm whitespace-nowrap transition cursor-pointer ${
            curriculumTab === 'islamic'
              ? 'bg-teal-600 text-white shadow-sm border-2 border-teal-500'
              : 'bg-white text-slate-700 hover:bg-slate-100 border-2 border-slate-200'
          }`}
        >
          🕌 {t('catIslamic')}
        </button>

        <button
          onClick={() => setCurriculumTab('international')}
          className={`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm whitespace-nowrap transition cursor-pointer ${
            curriculumTab === 'international'
              ? 'bg-sky-500 text-white shadow-sm border-2 border-sky-400'
              : 'bg-white text-slate-700 hover:bg-slate-100 border-2 border-slate-200'
          }`}
        >
          🌐 {t('catInternational')}
        </button>

        <button
          onClick={() => setCurriculumTab('modern_skills')}
          className={`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm whitespace-nowrap transition cursor-pointer ${
            curriculumTab === 'modern_skills'
              ? 'bg-violet-600 text-white shadow-sm border-2 border-violet-500'
              : 'bg-white text-slate-700 hover:bg-slate-100 border-2 border-slate-200'
          }`}
        >
          🚀 {t('catModernSkills')}
        </button>
      </div>

      {/* All 12 Subjects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSubjects.map((sub) => {
          const subjectChapters = getChaptersBySubject(sub.id);
          const subjectLessons = getLessonsBySubject(sub.id);
          const doneCount = subjectLessons.filter((l) =>
            completedLessonIds.includes(l.id)
          ).length;
          const totalCount = Math.max(1, subjectLessons.length);
          const percent = Math.round((doneCount / totalCount) * 100);

          return (
            <div
              key={sub.id}
              onClick={() => navigate(`/learn/subject/${sub.id}`)}
              className={`bg-white rounded-3xl p-6 border-2 ${sub.borderColor} shadow-sm hover:shadow-md hover:-translate-y-1 transition-all flex flex-col justify-between cursor-pointer`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center text-3xl border border-slate-100">
                    {sub.icon}
                  </div>
                  <span className={`text-[11px] font-black px-2.5 py-1 rounded-full ${sub.bgColor} ${sub.textColor}`}>
                    {categoryLabels[sub.curriculum]}
                  </span>
                </div>

                <h3 className="text-xl font-black text-slate-800 mb-1">
                  {language === 'bn' ? sub.titleBn : sub.titleEn}
                </h3>
                <p className="text-xs font-semibold text-slate-500 min-h-[32px]">
                  {language === 'bn' ? sub.subtitleBn : sub.subtitleEn}
                </p>

                <div className="flex items-center gap-2 mt-3 text-xs font-bold text-slate-500">
                  <span className="bg-slate-100 px-2.5 py-0.5 rounded-full">
                    {t('chaptersAvailable', { count: subjectChapters.length })}
                  </span>
                  <span className="bg-slate-100 px-2.5 py-0.5 rounded-full">
                    {t('lessonsAvailable', { count: subjectLessons.length })}
                  </span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
                <div className="flex justify-between items-center text-xs font-bold text-slate-500">
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                    <span>
                      {formatNumber(doneCount)}/{formatNumber(subjectLessons.length)} {t('completed')}
                    </span>
                  </span>
                  <span>{formatNumber(percent)}%</span>
                </div>

                <ProgressBar
                  value={percent}
                  color={
                    sub.color === 'emerald' || sub.color === 'teal' || sub.color === 'lime'
                      ? 'emerald'
                      : sub.color === 'sky' || sub.color === 'cyan'
                      ? 'sky'
                      : sub.color === 'purple' || sub.color === 'indigo' || sub.color === 'violet'
                      ? 'purple'
                      : 'amber'
                  }
                  height="sm"
                />

                <Button
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/learn/subject/${sub.id}`);
                  }}
                  icon={<PlayCircle className="w-5 h-5" />}
                >
                  {t('openSubject')}
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Transparency Note (No Official Endorsement Claimed) */}
      <div className="bg-slate-100 rounded-2xl p-4 border border-slate-200 flex items-start gap-2.5 text-xs font-semibold text-slate-600">
        <Info className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
        <span>{t('noEndorsementNote')}</span>
      </div>

      {/* Smart Quiz Engine Modal */}
      {isQuizOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <SmartQuizEngine
              title="বিষয়ভিত্তিক জ্ঞান যাচাই কুইজ"
              questions={mockQuizQuestions.slice(0, 5)}
              onComplete={() => {}}
              onClose={() => setIsQuizOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};
