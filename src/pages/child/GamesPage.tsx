import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { mockGames } from '../../data/mockData';
import type { GameItem } from '../../types';
import { Button } from '../../components/common/Button';
import { Star, Sparkles, RefreshCw, CheckCircle } from 'lucide-react';

export const GamesPage: React.FC = () => {
  const { language, t, formatNumber } = useLanguage();
  const [activeGame, setActiveGame] = useState<GameItem | null>(null);

  // Playful Interactive Mini-game State: Number & Animal Safari
  const [score, setScore] = useState(0);
  const [selectedAnimal, setSelectedAnimal] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  // Challenge: Count the friendly lions (4 lions)
  const targetCount = 4;
  const countOptions = [2, 3, 4, 5];

  const handleGuess = (count: number) => {
    setSelectedAnimal(count);
    if (count === targetCount) {
      setFeedback('correct');
      setScore(prev => prev + 1);
    } else {
      setFeedback('wrong');
    }
  };

  const resetGame = () => {
    setSelectedAnimal(null);
    setFeedback(null);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 rounded-3xl p-6 sm:p-8 text-white shadow-sm border-2 border-pink-400">
        <h1 className="text-2xl sm:text-4xl font-black">
          {t('gamesHeaderTitle')}
        </h1>
        <p className="text-pink-100 font-semibold text-sm sm:text-base mt-1 max-w-xl">
          {t('gamesHeaderSubtitle')}
        </p>
      </div>

      {/* Featured Interactive Mini Game Demo */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-amber-300 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <span className="text-4xl">🦁</span>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-800">
                সংখ্যা গণনা সাফারি (লাইভ মিনি-গেম)
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-slate-500">
                নিচের খাঁচায় কয়টি সিংহ রয়েছে গণনা করে সঠিক বোতামটি চাপো!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="bg-amber-100 text-amber-900 font-black px-4 py-1.5 rounded-full text-sm flex items-center gap-1.5 border border-amber-200">
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              <span>স্কোর: {formatNumber(score)}</span>
            </div>
            <button
              onClick={resetGame}
              className="p-2 text-slate-500 hover:text-slate-800 rounded-xl hover:bg-slate-100"
              title="নতুন করে খেলো"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Game Board */}
        <div className="bg-amber-50/70 rounded-3xl p-8 border-2 border-amber-200 text-center space-y-4">
          <div className="text-xs font-bold text-amber-800 uppercase tracking-wider">
            কাউন্ট করো এবং মেলাও
          </div>

          {/* Lions Container */}
          <div className="flex items-center justify-center gap-4 sm:gap-6 text-5xl sm:text-6xl py-4 select-none">
            <span className="animate-soft-bounce">🦁</span>
            <span className="animate-soft-bounce delay-100">🦁</span>
            <span className="animate-soft-bounce delay-200">🦁</span>
            <span className="animate-soft-bounce delay-300">🦁</span>
          </div>

          {/* Choice Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-md mx-auto pt-2">
            {countOptions.map((num) => {
              const isSelected = selectedAnimal === num;
              return (
                <button
                  key={num}
                  onClick={() => handleGuess(num)}
                  disabled={feedback === 'correct'}
                  className={`py-4 px-6 text-2xl font-black rounded-2xl border-2 transition-all cursor-pointer ${
                    isSelected && feedback === 'correct'
                      ? 'bg-emerald-500 text-white border-emerald-400 scale-105 shadow-md'
                      : isSelected && feedback === 'wrong'
                      ? 'bg-rose-500 text-white border-rose-400 scale-95'
                      : 'bg-white hover:bg-amber-100 text-slate-800 border-amber-200 hover:border-amber-400 shadow-sm'
                  }`}
                >
                  {formatNumber(num)}
                </button>
              );
            })}
          </div>

          {/* Feedback Banner */}
          {feedback === 'correct' && (
            <div className="p-4 bg-emerald-100 border border-emerald-300 rounded-2xl text-emerald-800 font-black text-base flex items-center justify-center gap-2 animate-bounce">
              <CheckCircle className="w-6 h-6 text-emerald-600" />
              <span>সাবাশ! তুমি সঠিক উত্তর দিয়েছ! ৪টি মিষ্টি সিংহ! 🎉 (+৪ স্টার)</span>
            </div>
          )}

          {feedback === 'wrong' && (
            <div className="p-3 bg-rose-100 border border-rose-300 rounded-2xl text-rose-800 font-bold text-sm">
              আবার চেষ্টা করো! আরেকবার গুনে দেখো তো!
            </div>
          )}
        </div>
      </div>

      {/* All Available Educational Games */}
      <div className="space-y-4">
        <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
          <span>সব শিক্ষামূলক খেলা</span>
          <Sparkles className="w-5 h-5 text-amber-500" />
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {mockGames.map((game) => (
            <div
              key={game.id}
              className="bg-white rounded-3xl p-6 border-2 border-slate-100 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center text-4xl shadow-inner border border-amber-100">
                    {game.icon}
                  </div>
                  <span className="text-xs font-black text-amber-700 bg-amber-100 px-3 py-1 rounded-full flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                    +{formatNumber(game.starsReward)}
                  </span>
                </div>

                <span className="text-xs font-bold text-slate-400">
                  {language === 'bn' ? game.categoryBn : game.categoryEn}
                </span>
                <h3 className="text-lg font-black text-slate-800 mt-1 mb-1">
                  {language === 'bn' ? game.titleBn : game.titleEn}
                </h3>
                <p className="text-xs font-semibold text-slate-500">
                  {language === 'bn' ? game.descriptionBn : game.descriptionEn}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100">
                <Button
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={() => setActiveGame(game)}
                  disabled={!game.isUnlocked}
                >
                  {game.isUnlocked ? t('playGame') : t('locked')}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Game Detail Modal */}
      {activeGame && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full text-center border-4 border-amber-300 shadow-2xl space-y-4">
            <div className="w-20 h-20 rounded-3xl bg-amber-100 mx-auto flex items-center justify-center text-5xl">
              {activeGame.icon}
            </div>
            <h3 className="text-2xl font-black text-slate-800">
              {language === 'bn' ? activeGame.titleBn : activeGame.titleEn}
            </h3>
            <p className="text-sm font-semibold text-slate-500">
              {language === 'bn' ? activeGame.descriptionBn : activeGame.descriptionEn}
            </p>
            <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-amber-900 font-bold text-xs">
              🌟 এই খেলায় অংশগ্রহণ করলে তুমি পাবে +{formatNumber(activeGame.starsReward)} টি স্টার!
            </div>
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={() => setActiveGame(null)}
            >
              খেলতে শুরু করো! 🚀
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
