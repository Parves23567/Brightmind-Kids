import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import type { AwardItem } from '../../types';
import { Star, Lock, CheckCircle2 } from 'lucide-react';

interface RewardBadgeCardProps {
  award: AwardItem;
}

export const RewardBadgeCard: React.FC<RewardBadgeCardProps> = ({ award }) => {
  const { language, t, formatNumber } = useLanguage();

  const title = language === 'bn' ? award.titleBn : award.titleEn;
  const description = language === 'bn' ? award.descriptionBn : award.descriptionEn;

  return (
    <div
      className={`relative overflow-hidden rounded-3xl p-5 border-2 transition-all duration-200 text-center flex flex-col items-center justify-between ${
        award.isUnlocked
          ? 'bg-gradient-to-b from-white to-amber-50/50 border-amber-200 shadow-sm hover:shadow-md'
          : 'bg-slate-50/70 border-slate-200 opacity-60'
      }`}
    >
      <div className="w-full flex justify-end">
        {award.isUnlocked ? (
          <span className="inline-flex items-center gap-1 text-[11px] font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
            <CheckCircle2 className="w-3 h-3" />
            <span>{t('completed')}</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400 bg-slate-200 px-2 py-0.5 rounded-full">
            <Lock className="w-3 h-3" />
            <span>{formatNumber(award.starsRequired)} {t('stars')}</span>
          </span>
        )}
      </div>

      <div className="my-2">
        <div
          className={`w-20 h-20 rounded-3xl mx-auto flex items-center justify-center text-4xl shadow-inner border-2 ${
            award.isUnlocked
              ? 'bg-gradient-to-br from-amber-200 to-yellow-100 border-amber-300 animate-soft-bounce'
              : 'bg-slate-200 border-slate-300 filter grayscale'
          }`}
        >
          {award.icon}
        </div>
        <h4 className="text-base font-black text-slate-800 mt-3 mb-1">
          {title}
        </h4>
        <p className="text-xs font-semibold text-slate-500 px-2 line-clamp-2">
          {description}
        </p>
      </div>

      <div className="mt-2 w-full pt-2 border-t border-slate-100 text-xs font-bold text-slate-400">
        {award.isUnlocked && award.unlockedAt ? (
          <span className="text-amber-700 font-extrabold flex items-center justify-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
            অর্জিত হয়েছে!
          </span>
        ) : (
          <span>{t('unlockPrompt')}</span>
        )}
      </div>
    </div>
  );
};
