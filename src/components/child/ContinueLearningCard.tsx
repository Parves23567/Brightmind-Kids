import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import type { LessonPreview } from '../../types';
import { ProgressBar } from '../common/ProgressBar';
import { Button } from '../common/Button';
import { PlayCircle, Sparkles } from 'lucide-react';

interface ContinueLearningCardProps {
  lesson: LessonPreview;
  onContinue: () => void;
}

export const ContinueLearningCard: React.FC<ContinueLearningCardProps> = ({
  lesson,
  onContinue,
}) => {
  const { language, t, formatNumber } = useLanguage();

  const title = language === 'bn' ? lesson.titleBn : lesson.titleEn;
  const topic = language === 'bn' ? lesson.topicBn : lesson.topicEn;

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white rounded-3xl p-6 sm:p-7 shadow-md border-2 border-emerald-500">
      {/* Background decorations */}
      <div className="absolute -right-6 -bottom-6 w-36 h-36 bg-white/10 rounded-full blur-lg pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="space-y-3 flex-1 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-black text-emerald-100">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{t('continueLearningTitle')}</span>
          </div>

          <div>
            <div className="flex items-center gap-3">
              <span className="text-3xl select-none">{lesson.icon}</span>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-white leading-snug">
                  {title}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-emerald-100 mt-0.5">
                  {topic} • {formatNumber(lesson.estimatedMinutes)} {t('minutes')}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-1">
            <div className="flex justify-between text-xs font-bold text-emerald-100 mb-1.5">
              <span>{t('inProgress')}</span>
              <span>{formatNumber(lesson.progressPercent)}%</span>
            </div>
            <ProgressBar value={lesson.progressPercent} color="amber" height="sm" />
          </div>
        </div>

        <div className="w-full md:w-auto flex-shrink-0 pt-2 md:pt-0">
          <Button
            variant="primary"
            size="lg"
            onClick={onContinue}
            icon={<PlayCircle className="w-6 h-6" />}
            className="w-full md:w-auto text-amber-950 font-black shadow-lg"
          >
            {t('continue')}
          </Button>
        </div>
      </div>
    </div>
  );
};
