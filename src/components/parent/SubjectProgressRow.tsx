import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { ProgressBar } from '../common/ProgressBar';

interface SubjectProgressRowProps {
  title: string;
  icon: string;
  completedLessons: number;
  totalLessons: number;
  statusText: string;
  statusVariant: 'excellent' | 'good' | 'practice';
  color: 'amber' | 'emerald' | 'sky' | 'purple';
}

export const SubjectProgressRow: React.FC<SubjectProgressRowProps> = ({
  title,
  icon,
  completedLessons,
  totalLessons,
  statusText,
  statusVariant,
  color,
}) => {
  const { formatNumber } = useLanguage();
  const percent = Math.round((completedLessons / totalLessons) * 100);

  const badgeStyles = {
    excellent: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    good: 'bg-sky-100 text-sky-800 border-sky-200',
    practice: 'bg-amber-100 text-amber-800 border-amber-200',
  };

  return (
    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2.5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <div>
            <h5 className="text-base font-black text-slate-800">{title}</h5>
            <span className="text-xs font-medium text-slate-500">
              {formatNumber(completedLessons)} / {formatNumber(totalLessons)} পাঠ সম্পন্ন
            </span>
          </div>
        </div>

        <span className={`text-xs font-black px-2.5 py-1 rounded-full border ${badgeStyles[statusVariant]}`}>
          {statusText}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex-1">
          <ProgressBar value={percent} color={color} height="sm" />
        </div>
        <span className="text-xs font-black text-slate-600 min-w-[36px] text-right">
          {formatNumber(percent)}%
        </span>
      </div>
    </div>
  );
};
