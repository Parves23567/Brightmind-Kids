import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { mockSubjects, mockNctbChapters, mockQuizQuestions } from '../../data/mockData';
import type { SubjectId, CurriculumCategory } from '../../types';
import { ProgressBar } from '../../components/common/ProgressBar';
import { Button } from '../../components/common/Button';
import { SmartQuizEngine } from '../../components/common/SmartQuizEngine';
import {
  BookOpen,
  CheckCircle,
  PlayCircle,
  Sparkles,
  HelpCircle,
  GraduationCap,
} from 'lucide-react';

export const LearnPage: React.FC = () => {
  const { language, t, formatNumber } = useLanguage();
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'all'>('all');
  const [curriculumTab, setCurriculumTab] = useState<CurriculumCategory | 'all'>('all');
  const [activeLessonModal, setActiveLessonModal] = useState<string | null>(null);
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  const filteredSubjects = mockSubjects.filter((s) => {
    if (curriculumTab !== 'all' && s.curriculum !== curriculumTab) return false;
    if (selectedSubject !== 'all' && s.id !== selectedSubject) return false;
    return true;
  });

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 rounded-3xl p-6 sm:p-8 text-white shadow-sm border-2 border-sky-300">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-black backdrop-blur-sm">
                {t('nctbAligned')}
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-400 text-amber-950 text-xs font-black">
                {t('foundationalSkill')}
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black">
              {t('learnHeaderTitle')}
            </h1>
            <p className="text-sky-100 font-semibold text-sm sm:text-base mt-1 max-w-xl">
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

      {/* Curriculum Tabs (NCTB vs International) */}
      <div className="flex gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => {
            setCurriculumTab('all');
            setSelectedSubject('all');
          }}
          className={`px-5 py-2.5 rounded-2xl font-black text-sm transition cursor-pointer ${
            curriculumTab === 'all'
              ? 'bg-amber-400 text-amber-950 shadow-sm border-2 border-amber-300'
              : 'bg-white text-slate-700 hover:bg-slate-100 border-2 border-slate-200'
          }`}
        >
          {t('allSubjects')} ({formatNumber(mockSubjects.length)})
        </button>

        <button
          onClick={() => {
            setCurriculumTab('nctb');
            setSelectedSubject('all');
          }}
          className={`px-5 py-2.5 rounded-2xl font-black text-sm transition cursor-pointer flex items-center gap-2 ${
            curriculumTab === 'nctb'
              ? 'bg-emerald-500 text-white shadow-sm border-2 border-emerald-400'
              : 'bg-white text-slate-700 hover:bg-slate-100 border-2 border-slate-200'
          }`}
        >
          <span>🇧🇩</span>
          <span>{t('nctbSectionTitle')}</span>
        </button>

        <button
          onClick={() => {
            setCurriculumTab('international');
            setSelectedSubject('all');
          }}
          className={`px-5 py-2.5 rounded-2xl font-black text-sm transition cursor-pointer flex items-center gap-2 ${
            curriculumTab === 'international'
              ? 'bg-sky-500 text-white shadow-sm border-2 border-sky-400'
              : 'bg-white text-slate-700 hover:bg-slate-100 border-2 border-slate-200'
          }`}
        >
          <span>🌐</span>
          <span>{t('intlSectionTitle')}</span>
        </button>
      </div>

      {/* Subjects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSubjects.map((sub) => {
          const percent = Math.round((sub.completedCount / sub.lessonsCount) * 100);
          const isComplete = percent === 100;

          return (
            <div
              key={sub.id}
              className={`bg-white rounded-3xl p-6 border-2 ${sub.borderColor} shadow-sm hover:shadow-md transition-all flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center text-3xl border border-slate-100">
                    {sub.icon}
                  </div>
                  <span className={`text-xs font-black px-2.5 py-1 rounded-full ${sub.bgColor} ${sub.textColor}`}>
                    {sub.curriculum === 'nctb' ? 'NCTB শ্রেণি ১' : 'আন্তর্জাতিক'}
                  </span>
                </div>

                <h3 className="text-xl font-black text-slate-800 mb-1">
                  {language === 'bn' ? sub.titleBn : sub.titleEn}
                </h3>
                <p className="text-xs font-semibold text-slate-500 min-h-[32px]">
                  {language === 'bn' ? sub.subtitleBn : sub.subtitleEn}
                </p>

                <p className="text-xs text-slate-400 mt-2 line-clamp-2">
                  {language === 'bn' ? sub.descriptionBn : sub.descriptionEn}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
                <div className="flex justify-between items-center text-xs font-bold text-slate-500">
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                    <span>অগ্রগতি ({formatNumber(sub.completedCount)}/{formatNumber(sub.lessonsCount)} পাঠ)</span>
                  </span>
                  <span>{formatNumber(percent)}%</span>
                </div>

                <ProgressBar
                  value={percent}
                  color={sub.color === 'emerald' ? 'emerald' : sub.color === 'sky' ? 'sky' : sub.color === 'purple' ? 'purple' : 'amber'}
                  height="sm"
                />

                <Button
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={() => setActiveLessonModal(language === 'bn' ? sub.titleBn : sub.titleEn)}
                  icon={isComplete ? <CheckCircle className="w-5 h-5 text-emerald-800" /> : <PlayCircle className="w-5 h-5" />}
                >
                  {isComplete ? 'পুনরায় অনুশীলন' : 'পাঠ শুরু করো'}
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* NCTB Sample Chapters Showcase */}
      <div className="bg-emerald-50/70 rounded-3xl p-6 sm:p-8 border-2 border-emerald-200 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-emerald-700" />
            <div>
              <h3 className="text-xl font-black text-emerald-950">
                জাতীয় শিক্ষাক্রমের নমুনা অধ্যায় পরিচিতি
              </h3>
              <p className="text-xs font-semibold text-emerald-800">
                {t('sampleNotice')}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {mockNctbChapters.map((ch) => (
            <div key={ch.id} className="bg-white p-5 rounded-2xl border border-emerald-200 space-y-2">
              <span className="text-[11px] font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                এনসিটিবি অনুমোদিত নমুনা
              </span>
              <h4 className="text-base font-black text-slate-800">
                {language === 'bn' ? ch.titleBn : ch.titleEn}
              </h4>
              <p className="text-xs font-medium text-slate-500">
                {formatNumber(ch.lessons.length)}টি পাঠ অন্তর্ভুক্ত রয়েছে
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Lesson Viewer Modal */}
      {activeLessonModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full text-center border-4 border-amber-300 shadow-2xl space-y-4">
            <div className="w-20 h-20 rounded-3xl bg-amber-100 mx-auto flex items-center justify-center text-5xl">
              🎉
            </div>
            <h3 className="text-2xl font-black text-slate-800">
              {activeLessonModal}
            </h3>
            <p className="text-sm font-semibold text-slate-500">
              শিখন মডিউলটি সম্পূর্ণ প্রস্তুত! এই পাঠটি সম্পন্ন করলে তুমি ৩টি স্টার অর্জন করবে।
            </p>
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>ছবি, বর্ণমালা ও মজার কুইজ দিয়ে পড়া শুরু করো!</span>
            </div>
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={() => setActiveLessonModal(null)}
            >
              দারুণ! ঠিক আছে
            </Button>
          </div>
        </div>
      )}

      {/* Smart Quiz Engine Modal */}
      {isQuizOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <SmartQuizEngine
              title="বিষয়ভিত্তিক জ্ঞান যাচাই কুইজ"
              questions={mockQuizQuestions}
              onComplete={() => {}}
              onClose={() => setIsQuizOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};
