import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { mockAwards, mockProfile } from '../../data/mockData';
import { RewardBadgeCard } from '../../components/child/RewardBadgeCard';
import { Star, Award, Sparkles, Printer, CheckCircle2 } from 'lucide-react';
import { Button } from '../../components/common/Button';

export const AwardsPage: React.FC = () => {
  const { language, t, formatNumber } = useLanguage();

  const unlockedCount = mockAwards.filter((a) => a.isUnlocked).length;
  const totalCount = mockAwards.length;

  const childName = language === 'bn' ? mockProfile.nameBn : mockProfile.nameEn;
  const gradeName = language === 'bn' ? mockProfile.gradeBn : mockProfile.gradeEn;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-300 rounded-3xl p-6 sm:p-8 text-amber-950 shadow-sm border-2 border-amber-300">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="px-3 py-1 bg-white/50 backdrop-blur-sm rounded-full text-xs font-black text-amber-900 inline-block">
              {t('totalBadgesUnlocked', { unlocked: unlockedCount, total: totalCount })}
            </span>
            <h1 className="text-2xl sm:text-4xl font-black">
              {t('awardsHeaderTitle')}
            </h1>
            <p className="text-amber-900 font-semibold text-sm sm:text-base">
              {t('awardsHeaderSubtitle')}
            </p>
          </div>

          <div className="bg-white/90 backdrop-blur-sm px-6 py-4 rounded-3xl border-2 border-amber-200 shadow-sm text-center flex-shrink-0">
            <span className="text-xs font-bold text-slate-500 uppercase">মোট স্টার</span>
            <div className="text-3xl font-black text-amber-600 flex items-center justify-center gap-1.5 mt-0.5">
              <Star className="w-7 h-7 fill-amber-400 text-amber-500" />
              <span>{formatNumber(mockProfile.totalStars)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="space-y-4">
        <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
          <span>তোমার ট্রফি ও ব্যাজসমূহ</span>
          <Sparkles className="w-5 h-5 text-amber-500" />
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {mockAwards.map((award) => (
            <RewardBadgeCard key={award.id} award={award} />
          ))}
        </div>
      </div>

      {/* Achievement Certificate Preview Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-amber-300 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-700">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-800">
                {t('achievementCertificate')}
              </h3>
              <p className="text-xs font-semibold text-slate-500">
                ১ম শ্রেণির মৌলিক শিখন সফলভাবে চলমান রাখার স্বীকৃতিপত্র
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            icon={<Printer className="w-4 h-4" />}
          >
            {t('printCertificate')}
          </Button>
        </div>

        {/* Certificate Parchment Frame */}
        <div className="relative overflow-hidden bg-gradient-to-br from-amber-50/70 via-yellow-50/50 to-amber-100/50 rounded-3xl p-8 border-4 border-dashed border-amber-300 text-center space-y-4">
          <div className="text-5xl">🎓</div>
          <div>
            <span className="text-xs font-black tracking-widest text-amber-800 uppercase">
              BRIGHTMIND KIDS FOUNDATION CERTIFICATE
            </span>
            <h4 className="text-2xl sm:text-3xl font-black text-amber-950 mt-1">
              কৃতিত্বের সনদপত্র
            </h4>
          </div>

          <p className="text-sm sm:text-base font-semibold text-slate-600 max-w-lg mx-auto">
            এই প্রশংসাপত্রটি আনন্দের সাথে প্রদান করা হচ্ছে আমাদের কৃতি শিক্ষার্থী
          </p>

          <div className="inline-block px-8 py-2 bg-white rounded-2xl border-2 border-amber-300 shadow-sm">
            <span className="text-2xl sm:text-3xl font-black text-amber-950">
              {childName}
            </span>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-slate-600 max-w-md mx-auto">
            {gradeName} এ অধ্যয়নরত অবস্থায় বাংলা, ইংরেজি, গণিত ও পরিবেশ বিজ্ঞানের প্রাথমিক পাঠে চমৎকার সাফল্য ও আগ্রহ প্রদর্শনের জন্য।
          </p>

          <div className="pt-4 flex items-center justify-center gap-6 text-xs font-bold text-slate-500">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>জাতীয় শিক্ষাক্রম অনুসরণে মূল্যায়িত</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              <span>৪৮টি স্টার অর্জনকারী</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
