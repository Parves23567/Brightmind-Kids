import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import {
  mockProfile,
  mockParentAnalytics,
} from '../../data/mockData';
import { ParentStatCard } from '../../components/parent/ParentStatCard';
import { SubjectProgressRow } from '../../components/parent/SubjectProgressRow';
import {
  Clock,
  CheckCircle2,
  TrendingUp,
  Flame,
  Lightbulb,
  AlertCircle,
  Award,
} from 'lucide-react';

export const ParentDashboardPage: React.FC = () => {
  const { language, t, formatNumber } = useLanguage();

  const strongSubjects = language === 'bn'
    ? mockParentAnalytics.strongSubjectsBn
    : mockParentAnalytics.strongSubjectsEn;

  const attentionNeeded = language === 'bn'
    ? mockParentAnalytics.attentionNeededBn
    : mockParentAnalytics.attentionNeededEn;

  const recommendations = language === 'bn'
    ? mockParentAnalytics.recommendationsBn
    : mockParentAnalytics.recommendationsEn;

  const maxMinutes = Math.max(...mockParentAnalytics.weeklyMinutes);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-800">
          {t('parentDashboardTitle')}
        </h1>
        <p className="text-sm font-semibold text-slate-500 mt-1">
          {t('parentDashboardSubtitle')}
        </p>
      </div>

      {/* Quick Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ParentStatCard
          title={t('weeklyScreenTime')}
          value={`${formatNumber(mockParentAnalytics.totalTimeThisWeekMinutes)} ${t('minutes')}`}
          subtitle="গত সপ্তাহের চেয়ে ১২% বৃদ্ধি"
          trend="+12%"
          icon={<Clock className="w-6 h-6 text-amber-600" />}
          accentColor="amber"
        />
        <ParentStatCard
          title={t('learningConsistency')}
          value={`${formatNumber(mockParentAnalytics.attendanceRate)}%`}
          subtitle="সপ্তাহে ৬ দিন অংশগ্রহণ"
          trend="নিয়মিত"
          icon={<Flame className="w-6 h-6 text-emerald-600" />}
          accentColor="emerald"
        />
        <ParentStatCard
          title={t('completionRate')}
          value={`${formatNumber(78)}%`}
          subtitle="১৪টি পাঠ সম্পন্ন"
          icon={<CheckCircle2 className="w-6 h-6 text-sky-600" />}
          accentColor="sky"
        />
        <ParentStatCard
          title="মোট অর্জিত স্টার"
          value={`${formatNumber(mockProfile.totalStars)}`}
          subtitle="সুপার স্টার স্ট্যাটাস"
          icon={<Award className="w-6 h-6 text-purple-600" />}
          accentColor="purple"
        />
      </div>

      {/* Weekly Activity Bar Chart */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-100 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-amber-500" />
              <span>সাপ্তাহিক শিখন সময় (মিনিট)</span>
            </h3>
            <p className="text-xs font-semibold text-slate-400">
              গত ৭ দিনের প্রতিদিনের পড়ার সময়ের গ্রাফ
            </p>
          </div>
          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            দৈনিক লক্ষ্য: ২০ মিনিট
          </span>
        </div>

        {/* Visual Bar Chart */}
        <div className="pt-6 pb-2">
          <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-48 border-b border-slate-200 pb-2">
            {mockParentAnalytics.weeklyMinutes.map((mins, idx) => {
              const heightPercent = Math.round((mins / maxMinutes) * 100);
              const isToday = idx === mockParentAnalytics.weeklyMinutes.length - 1;

              return (
                <div key={idx} className="flex flex-col items-center gap-2 h-full justify-end group">
                  <span className="text-[11px] font-black text-slate-600 opacity-0 group-hover:opacity-100 transition">
                    {formatNumber(mins)}মি.
                  </span>
                  <div
                    className={`w-full max-w-[40px] rounded-t-xl transition-all duration-500 ${
                      isToday
                        ? 'bg-gradient-to-t from-amber-400 to-amber-500 shadow-sm'
                        : 'bg-slate-200 group-hover:bg-amber-300'
                    }`}
                    style={{ height: `${heightPercent}%` }}
                  />
                  <span className={`text-xs font-bold ${isToday ? 'text-amber-900 font-black' : 'text-slate-500'}`}>
                    {mockParentAnalytics.days[idx]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Two Column Layout: Recommendations & Subject Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Strong areas & Recommendations */}
        <div className="lg:col-span-5 space-y-6">
          {/* Pedagogical Insights */}
          <div className="bg-amber-50 rounded-3xl p-6 border-2 border-amber-200 space-y-3">
            <h4 className="text-base font-black text-amber-950 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-600" />
              <span>শিক্ষাবিদদের পরামর্শ</span>
            </h4>
            <div className="space-y-2 text-xs font-semibold text-amber-900 leading-relaxed">
              {recommendations.map((rec, i) => (
                <div key={i} className="flex items-start gap-2 bg-white/70 p-3 rounded-2xl border border-amber-200/50">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>{rec}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Strong Areas */}
          <div className="bg-white rounded-3xl p-6 border-2 border-slate-100 space-y-3 shadow-sm">
            <h4 className="text-base font-black text-slate-800 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>{t('strongSkills')}</span>
            </h4>
            <div className="space-y-2">
              {strongSubjects.map((s, i) => (
                <div key={i} className="px-3 py-2 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-xl border border-emerald-100">
                  ✓ {s}
                </div>
              ))}
            </div>
          </div>

          {/* Attention Needed */}
          <div className="bg-white rounded-3xl p-6 border-2 border-slate-100 space-y-3 shadow-sm">
            <h4 className="text-base font-black text-slate-800 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-600" />
              <span>{t('recommendedFocus')}</span>
            </h4>
            <div className="space-y-2">
              {attentionNeeded.map((item, i) => (
                <div key={i} className="px-3 py-2 bg-amber-50 text-amber-800 text-xs font-bold rounded-xl border border-amber-100">
                  ! {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Subject Breakdown */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-100 shadow-sm space-y-4">
          <h3 className="text-lg font-black text-slate-800">
            {t('progressOverview')}
          </h3>
          <p className="text-xs font-semibold text-slate-500 -mt-2 mb-4">
            প্রতিটি বিষয়ে সম্পন্ন পাঠ ও যোগ্যতার স্তর
          </p>

          <div className="space-y-3">
            <SubjectProgressRow
              title="বাংলা (প্রথম শ্রেণি)"
              icon="📚"
              completedLessons={6}
              totalLessons={16}
              statusText={t('statusGood')}
              statusVariant="good"
              color="emerald"
            />
            <SubjectProgressRow
              title="English (Class 1)"
              icon="🔤"
              completedLessons={4}
              totalLessons={14}
              statusText={t('statusNeedsPractice')}
              statusVariant="practice"
              color="sky"
            />
            <SubjectProgressRow
              title="প্রাথমিক গণিত (গণনা ও আকৃতি)"
              icon="🔢"
              completedLessons={5}
              totalLessons={15}
              statusText={t('statusGood')}
              statusVariant="good"
              color="amber"
            />
            <SubjectProgressRow
              title="বিজ্ঞান ও আমাদের চারপাশ"
              icon="🌱"
              completedLessons={3}
              totalLessons={12}
              statusText={t('statusGood')}
              statusVariant="good"
              color="purple"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
