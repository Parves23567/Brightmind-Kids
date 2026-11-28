import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import type { GameItem } from '../../types';
import { Star, Play, Lock } from 'lucide-react';

interface GameCardProps {
  game: GameItem;
  onPlay: () => void;
}

export const GameCard: React.FC<GameCardProps> = ({ game, onPlay }) => {
  const { language, t, formatNumber } = useLanguage();

  const title = language === 'bn' ? game.titleBn : game.titleEn;
  const category = language === 'bn' ? game.categoryBn : game.categoryEn;

  return (
    <div
      onClick={game.isUnlocked ? onPlay : undefined}
      className={`relative overflow-hidden bg-white rounded-3xl p-5 border-2 border-slate-100 shadow-sm transition-all duration-200 flex flex-col justify-between ${
        game.isUnlocked
          ? 'hover:shadow-md hover:border-amber-200 hover:-translate-y-1 cursor-pointer'
          : 'opacity-70 bg-slate-50 cursor-not-allowed'
      }`}
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center text-3xl shadow-inner">
            {game.icon}
          </div>
          <div className="flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
            <span className="text-xs font-black text-amber-800">
              +{formatNumber(game.starsReward)}
            </span>
          </div>
        </div>

        <span className="text-xs font-bold text-slate-400 block mb-0.5">
          {category}
        </span>
        <h3 className="text-lg font-black text-slate-800 mb-1">
          {title}
        </h3>
        <p className="text-xs font-medium text-slate-500 line-clamp-2">
          {language === 'bn' ? game.descriptionBn : game.descriptionEn}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100">
        {game.isUnlocked ? (
          <button
            onClick={onPlay}
            className="w-full py-2.5 px-4 bg-amber-400 hover:bg-amber-500 text-amber-950 font-black rounded-2xl text-sm flex items-center justify-center gap-2 transition active:scale-95 shadow-sm"
          >
            <Play className="w-4 h-4 fill-amber-950" />
            <span>{t('playGame')}</span>
          </button>
        ) : (
          <div className="w-full py-2.5 px-4 bg-slate-100 text-slate-400 font-bold rounded-2xl text-xs flex items-center justify-center gap-1.5">
            <Lock className="w-3.5 h-3.5" />
            <span>{t('locked')}</span>
          </div>
        )}
      </div>
    </div>
  );
};
