import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import type { Subject } from '../../types';
import { ProgressBar } from '../common/ProgressBar';
import { BookOpen, CheckCircle } from 'lucide-react';

interface SubjectCardProps {
  subject: Subject;
  lessonsCount?: number;
  completedCount?: number;
  onClick: () => void;
}

export const SubjectCard: React.FC<SubjectCardProps> = ({
  subject,
  lessonsCount = 1,
  completedCount = 0,
  onClick,
}) => {
  const { language, t, formatNumber } = useLanguage();

  const title = language === 'bn' ? subject.titleBn : subject.titleEn;
  const subtitle = language === 'bn' ? subject.subtitleBn : subject.subtitleEn;
  const safeTotal = Math.max(1, lessonsCount);
  const progressPercent = Math.min(100, Math.round((completedCount / safeTotal) * 100));

  const categoryBadgeMap: Record<string, string> = {
    nctb_aligned: language === 'bn' ? 'NCTB-সমন্বিত' : 'NCTB-Aligned',
    international: language === 'bn' ? 'আন্তর্জাতিক' : 'International',
    islamic: language === 'bn' ? 'ইসলাম শিক্ষা' : 'Islamic',
    modern_skills: language === 'bn' ? 'আধুনিক দক্ষতা' : 'Modern Skills',
  };

  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      className={`relative overflow-hidden bg-white rounded-3xl p-5 border-2 ${subject.borderColor} shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1 cursor-pointer flex flex-col justify-between select-none active:scale-98`}
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="w-14 h-14 rounded-2xl bg-amber-50/80 border border-slate-100 flex items-center justify-center text-3xl shadow-sm">
            {subject.icon}
          </div>
          <span className={`text-[11px] font-black px-2.5 py-1 rounded-full ${subject.bgColor} ${subject.textColor}`}>
            {categoryBadgeMap[subject.curriculum] || subject.curriculum}
          </span>
        </div>

        <h3 className="text-lg sm:text-xl font-black text-slate-800 mb-1">
          {title}
        </h3>
        <p className="text-xs font-semibold text-slate-500 line-clamp-2 min-h-[32px]">
          {subtitle}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-1.5">
          <span className="flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5 text-slate-400" />
            <span>
              {formatNumber(completedCount)}/{formatNumber(lessonsCount)} {t('completed')}
            </span>
          </span>
          <span>{formatNumber(progressPercent)}%</span>
        </div>
        <ProgressBar
          value={progressPercent}
          color={
            subject.color === 'emerald' || subject.color === 'teal' || subject.color === 'lime'
              ? 'emerald'
              : subject.color === 'sky' || subject.color === 'cyan'
              ? 'sky'
              : subject.color === 'purple' || subject.color === 'indigo' || subject.color === 'violet'
              ? 'purple'
              : 'amber'
          }
          height="sm"
        />
      </div>

      {progressPercent === 100 && lessonsCount > 0 && (
        <div className="absolute top-3 right-3 text-emerald-500">
          <CheckCircle className="w-5 h-5 fill-emerald-100" />
        </div>
      )}
    </div>
  );
};
