import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import type { ChildProfile } from '../../types';
import { Flame, Star, Sparkles } from 'lucide-react';

interface GreetingBannerProps {
  profile: ChildProfile;
}

export const GreetingBanner: React.FC<GreetingBannerProps> = ({ profile }) => {
  const { language, t, formatNumber } = useLanguage();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return t('greetingMorning');
    if (hour < 17) return t('greetingAfternoon');
    return t('greetingEvening');
  };

  const childName = language === 'bn' ? profile.nameBn : profile.nameEn;

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-300 rounded-3xl p-6 sm:p-8 shadow-sm border-2 border-amber-300">
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 -mr-8 -mt-8 w-40 h-40 bg-white/20 rounded-full blur-xl pointer-events-none" />
      <div className="absolute bottom-0 right-24 -mb-10 w-32 h-32 bg-amber-500/10 rounded-full pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4 sm:gap-5">
          {/* Child Avatar */}
          <div className="relative flex-shrink-0">
            <div className="w-18 h-18 sm:w-20 sm:h-20 bg-white rounded-3xl shadow-md border-4 border-amber-100 flex items-center justify-center text-4xl sm:text-5xl transform hover:rotate-6 transition-transform select-none">
              {profile.avatar}
            </div>
            <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white rounded-full p-1 border-2 border-white shadow">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-amber-900/80 bg-amber-200/70 px-3 py-0.5 rounded-full inline-block">
                {language === 'bn' ? profile.gradeBn : profile.gradeEn}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-amber-950 mt-1">
              {getGreeting()}, {childName}!
            </h1>
            <p className="text-sm sm:text-base font-semibold text-amber-900/90 mt-1">
              {t('greetingTagline')}
            </p>
          </div>
        </div>

        {/* Quick Stats Pills */}
        <div className="flex items-center gap-3">
          {/* Stars */}
          <div className="flex-1 md:flex-initial bg-white/90 backdrop-blur-sm px-4 py-2.5 rounded-2xl border-2 border-amber-200 shadow-sm flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
              <Star className="w-5 h-5 fill-amber-400 text-amber-500 animate-soft-bounce" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500">{t('stars')}</div>
              <div className="text-lg font-black text-slate-800">
                {formatNumber(profile.totalStars)}
              </div>
            </div>
          </div>

          {/* Day Streak */}
          <div className="flex-1 md:flex-initial bg-white/90 backdrop-blur-sm px-4 py-2.5 rounded-2xl border-2 border-amber-200 shadow-sm flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
              <Flame className="w-5 h-5 fill-orange-400 text-orange-500 animate-pulse" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500">{t('streak')}</div>
              <div className="text-lg font-black text-slate-800">
                {formatNumber(profile.streakDays)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
