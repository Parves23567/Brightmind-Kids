import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { mockProfile } from '../../data/mockData';
import { Card } from '../../components/common/Card';
import { School, Sparkles, Star, Flame, BookCheck, Shield } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { language, t, formatNumber } = useLanguage();

  const childName = language === 'bn' ? mockProfile.nameBn : mockProfile.nameEn;
  const gradeName = language === 'bn' ? mockProfile.gradeBn : mockProfile.gradeEn;
  const schoolName = language === 'bn' ? mockProfile.schoolBn : mockProfile.schoolEn;

  const avatars = ['🦁', '🐯', '🐼', '🦊', '🐰', '🐨', '🦄', '🚀'];

  return (
    <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
      {/* Profile Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-amber-300 shadow-sm relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-amber-100 flex items-center justify-center text-6xl shadow-inner border-4 border-amber-200 flex-shrink-0 animate-soft-bounce">
            {mockProfile.avatar}
          </div>

          <div className="text-center sm:text-left space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="px-3 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-black">
                {gradeName}
              </span>
              <span className="px-3 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-600" />
                সক্রিয় শিক্ষার্থী
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-800">
              {childName}
            </h1>

            <p className="text-sm font-semibold text-slate-500 flex items-center justify-center sm:justify-start gap-1.5">
              <School className="w-4 h-4 text-slate-400" />
              <span>{schoolName}</span>
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-8 pt-6 border-t border-slate-100">
          <div className="bg-amber-50 rounded-2xl p-4 text-center border border-amber-200">
            <Star className="w-6 h-6 fill-amber-400 text-amber-500 mx-auto mb-1" />
            <div className="text-xl sm:text-2xl font-black text-amber-950">
              {formatNumber(mockProfile.totalStars)}
            </div>
            <div className="text-xs font-bold text-amber-800">{t('stars')}</div>
          </div>

          <div className="bg-orange-50 rounded-2xl p-4 text-center border border-orange-200">
            <Flame className="w-6 h-6 fill-orange-400 text-orange-500 mx-auto mb-1" />
            <div className="text-xl sm:text-2xl font-black text-orange-950">
              {formatNumber(mockProfile.streakDays)}
            </div>
            <div className="text-xs font-bold text-orange-800">{t('streak')}</div>
          </div>

          <div className="bg-emerald-50 rounded-2xl p-4 text-center border border-emerald-200">
            <BookCheck className="w-6 h-6 text-emerald-600 mx-auto mb-1" />
            <div className="text-xl sm:text-2xl font-black text-emerald-950">
              {formatNumber(mockProfile.completedLessons)}
            </div>
            <div className="text-xs font-bold text-emerald-800">{t('lessonsFinished')}</div>
          </div>
        </div>
      </div>

      {/* Avatar Picker Showcase */}
      <Card>
        <h3 className="text-xl font-black text-slate-800 mb-2">
          তোমার পছন্দের বন্ধু কার্টুন ব্যাজ বেছে নাও
        </h3>
        <p className="text-xs font-semibold text-slate-500 mb-4">
          যেটি তোমার সবচেয়ে পছন্দ, সেটিতে ট্যাপ করো!
        </p>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
          {avatars.map((emoji, idx) => (
            <button
              key={idx}
              className={`p-3 rounded-2xl text-3xl border-2 transition hover:scale-110 active:scale-95 cursor-pointer ${
                emoji === mockProfile.avatar
                  ? 'bg-amber-200 border-amber-400 shadow-sm'
                  : 'bg-slate-50 border-slate-200 hover:bg-amber-50'
              }`}
            >
              {emoji}
            </button>
          ))}
        </div>
      </Card>

      {/* Safety Notice for Kids */}
      <div className="bg-emerald-50 border-2 border-emerald-200 rounded-3xl p-5 flex items-center gap-4 text-emerald-900">
        <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-700 flex-shrink-0">
          <Shield className="w-6 h-6" />
        </div>
        <div>
          <h4 className="text-base font-black">নিরাপদ শিশু কর্নার</h4>
          <p className="text-xs font-medium text-emerald-700 mt-0.5">
            এই অ্যাপে কোনো বহিরাগত বিজ্ঞাপন নেই এবং তোমার তথ্য সুরক্ষিত রাখা হয়েছে।
          </p>
        </div>
      </div>
    </div>
  );
};
