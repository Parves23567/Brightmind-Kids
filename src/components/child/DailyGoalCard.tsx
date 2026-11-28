import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import type { DailyGoal } from '../../types';
import { ProgressBar } from '../common/ProgressBar';
import { Target, Clock, CheckCircle2, Award } from 'lucide-react';

interface DailyGoalCardProps {
  goal: DailyGoal;
}

export const DailyGoalCard: React.FC<DailyGoalCardProps> = ({ goal }) => {
  const { t, formatNumber } = useLanguage();

  const progressPercent = Math.min(
    100,
    Math.round((goal.completedMinutes / goal.targetMinutes) * 100)
  );

  const isCompleted = goal.completedMinutes >= goal.targetMinutes;

  return (
    <div className="bg-white rounded-3xl p-5 md:p-6 border-2 border-slate-100 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-700">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-black text-slate-800">
              {t('todayGoalTitle')}
            </h2>
            <p className="text-xs font-bold text-slate-500">
              {t('goalStatus', {
                completed: goal.completedMinutes,
                target: goal.targetMinutes,
              })}
            </p>
          </div>
        </div>

        {isCompleted ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-emerald-100 text-emerald-800 border border-emerald-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            {t('completed')}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black bg-amber-100 text-amber-800 border border-amber-200">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            {formatNumber(goal.targetMinutes - goal.completedMinutes)} {t('minutes')} বাকি
          </span>
        )}
      </div>

      <div className="space-y-3">
        <ProgressBar value={progressPercent} color="amber" height="md" />

        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="bg-slate-50 rounded-2xl p-3 border border-slate-100 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-sky-100 flex items-center justify-center text-sky-600 font-black text-sm">
              📚
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500">{t('lessonsFinished')}</div>
              <div className="text-sm font-black text-slate-800">
                {formatNumber(goal.completedLessons)} / {formatNumber(goal.targetLessons)}
              </div>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-3 border border-slate-100 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
              <Award className="w-4 h-4 fill-amber-400 text-amber-500" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500">আজকের স্টার</div>
              <div className="text-sm font-black text-amber-600">
                +{formatNumber(goal.starsEarnedToday)} {t('stars')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
