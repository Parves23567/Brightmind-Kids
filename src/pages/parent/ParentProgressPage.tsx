import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { ProgressBar } from '../../components/common/ProgressBar';
import { CheckCircle2, Clock, Sparkles, BookOpen } from 'lucide-react';

interface MilestoneItem {
  id: string;
  categoryBn: string;
  categoryEn: string;
  skillBn: string;
  skillEn: string;
  status: 'achieved' | 'in_progress' | 'upcoming';
  masteryPercent: number;
}

export const ParentProgressPage: React.FC = () => {
  const { language, t, formatNumber } = useLanguage();

  const milestones: MilestoneItem[] = [
    {
      id: 'm1',
      categoryBn: 'বাংলা ভাষা ও সাক্ষরতা',
      categoryEn: 'Bangla Early Literacy',
      skillBn: '১১টি স্বরবর্ণ সঠিকভাবে চিহ্নিতকরণ ও স্পষ্ট উচ্চারণ',
      skillEn: 'Correct identification and pronunciation of 11 Bangla vowels',
      status: 'achieved',
      masteryPercent: 95,
    },
    {
      id: 'm2',
      categoryBn: 'বাংলা ভাষা ও সাক্ষরতা',
      categoryEn: 'Bangla Early Literacy',
      skillBn: 'সহজ ব্যঞ্জনবর্ণ (ক-ম) দেখে ছবি মেলানো',
      skillEn: 'Matching basic consonants (ক to ম) with relevant picture words',
      status: 'in_progress',
      masteryPercent: 65,
    },
    {
      id: 'm3',
      categoryBn: 'ইংরেজি ভাষা দক্ষতা',
      categoryEn: 'English Language Skills',
      skillBn: 'A থেকে Z বর্ণমালার ক্যাপিটাল ও স্মল লেটার পরিচিতি',
      skillEn: 'Capital and lowercase alphabet recognition from A to Z',
      status: 'achieved',
      masteryPercent: 88,
    },
    {
      id: 'm4',
      categoryBn: 'ইংরেজি ভাষা দক্ষতা',
      categoryEn: 'English Language Skills',
      skillBn: 'মৌলিক ফনিক্স সাউন্ড ও ৩ অক্ষরের সাধারণ শব্দ (Cat, Sun)',
      skillEn: 'Basic phonics blending and simple 3-letter sight words',
      status: 'in_progress',
      masteryPercent: 45,
    },
    {
      id: 'm5',
      categoryBn: 'প্রাথমিক গণিত ও যুক্তি',
      categoryEn: 'Early Math & Reasoning',
      skillBn: '১ থেকে ১০ পর্যন্ত বাস্তব উপকরণ দেখে নির্ভুল গণনা',
      skillEn: 'Accurate counting from 1 to 10 using physical/visual objects',
      status: 'achieved',
      masteryPercent: 100,
    },
    {
      id: 'm6',
      categoryBn: 'প্রাথমিক গণিত ও যুক্তি',
      categoryEn: 'Early Math & Reasoning',
      skillBn: '১১ থেকে ২০ পর্যন্ত সংখ্যা গণনা ও ছোট-বড় তুলনা',
      skillEn: 'Counting numbers 11 to 20 and identifying greater/smaller',
      status: 'in_progress',
      masteryPercent: 50,
    },
    {
      id: 'm7',
      categoryBn: 'প্রাথমিক গণিত ও যুক্তি',
      categoryEn: 'Early Math & Reasoning',
      skillBn: 'মৌলিক জ্যামিতিক আকৃতি (বৃত্ত, ত্রিভুজ, চতুর্ভুজ) পৃথকীকরণ',
      skillEn: 'Recognizing geometric shapes (circle, triangle, rectangle)',
      status: 'in_progress',
      masteryPercent: 60,
    },
    {
      id: 'm8',
      categoryBn: 'পরিবেশ ও জীবনবিজ্ঞান',
      categoryEn: 'Environmental & Life Science',
      skillBn: 'বাংলাদেশের জাতীয় প্রতীক (ফুল, ফল, পশু, পাখি) পরিচিতি',
      skillEn: 'National symbols of Bangladesh (flower, fruit, animal, bird)',
      status: 'achieved',
      masteryPercent: 90,
    },
  ];

  const achievedCount = milestones.filter(m => m.status === 'achieved').length;
  const inProgressCount = milestones.filter(m => m.status === 'in_progress').length;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-800">
          {t('detailedProgressTitle')}
        </h1>
        <p className="text-sm font-semibold text-slate-500 mt-1">
          {t('detailedProgressSubtitle')}
        </p>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-emerald-50 rounded-3xl p-5 border-2 border-emerald-200 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-700">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-emerald-950">
              {formatNumber(achievedCount)} টি
            </div>
            <div className="text-xs font-bold text-emerald-700">অর্জিত দক্ষতা (Mastered)</div>
          </div>
        </div>

        <div className="bg-amber-50 rounded-3xl p-5 border-2 border-amber-200 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-700">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-amber-950">
              {formatNumber(inProgressCount)} টি
            </div>
            <div className="text-xs font-bold text-amber-700">চলমান অনুশীলন (In Progress)</div>
          </div>
        </div>

        <div className="bg-sky-50 rounded-3xl p-5 border-2 border-sky-200 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-sky-100 flex items-center justify-center text-sky-700">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-sky-950">
              {formatNumber(Math.round((achievedCount / milestones.length) * 100))}%
            </div>
            <div className="text-xs font-bold text-sky-700">সামগ্রিক কারিকুলাম সম্পন্নতা</div>
          </div>
        </div>
      </div>

      {/* Competencies Checklist */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-100 shadow-sm space-y-4">
        <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-amber-500" />
          <span>{t('milestones')}</span>
        </h3>
        <p className="text-xs font-semibold text-slate-400 -mt-2 mb-4">
          এনসিটিবি শ্রেণি ১ শিখনফলের সাথে সমন্বিত সূচকসমূহ
        </p>

        <div className="divide-y divide-slate-100">
          {milestones.map((m) => {
            const isAchieved = m.status === 'achieved';
            const category = language === 'bn' ? m.categoryBn : m.categoryEn;
            const skill = language === 'bn' ? m.skillBn : m.skillEn;

            return (
              <div key={m.id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1 max-w-xl">
                  <span className="text-[11px] font-black text-amber-800 bg-amber-100/70 px-2.5 py-0.5 rounded-full inline-block">
                    {category}
                  </span>
                  <h4 className="text-base font-black text-slate-800">
                    {skill}
                  </h4>
                </div>

                <div className="flex items-center gap-4 min-w-[200px]">
                  <div className="flex-1">
                    <ProgressBar
                      value={m.masteryPercent}
                      color={isAchieved ? 'emerald' : 'amber'}
                      height="sm"
                    />
                  </div>
                  <span className="text-xs font-black text-slate-700 min-w-[36px] text-right">
                    {formatNumber(m.masteryPercent)}%
                  </span>

                  {isAchieved ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      {t('statusExcellent')}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full whitespace-nowrap">
                      <Clock className="w-3.5 h-3.5 text-amber-600" />
                      {t('statusNeedsPractice')}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
