import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { mockGames } from '../../data/mockData';
import type { GameCategory } from '../../types';
import { soundEffects } from '../../utils/soundEffects';
import {
  Star,
  RefreshCw,
  CheckCircle,
  Layers,
} from 'lucide-react';

export const GamesPage: React.FC = () => {
  const { language, t, formatNumber } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<GameCategory>('math');
  const [activeGameId, setActiveGameId] = useState<string>('game_math_01');

  // GAME 1: Count Safari State
  const [safariScore, setSafariScore] = useState(0);
  const [safariGuess, setSafariGuess] = useState<number | null>(null);
  const safariTarget = 4;
  const safariOptions = [2, 3, 4, 5];

  // GAME 2: Addition Garden State
  const [addNum1] = useState(3);
  const [addNum2] = useState(2);
  const [addGuess, setAddGuess] = useState<number | null>(null);
  const addOptions = [4, 5, 6, 7];

  // GAME 3: Memory Pair Cards
  const initialCards = [
    { id: 1, val: '🦁', isFlipped: false, isMatched: false },
    { id: 2, val: '🐼', isFlipped: false, isMatched: false },
    { id: 3, val: '🦁', isFlipped: false, isMatched: false },
    { id: 4, val: '🦊', isFlipped: false, isMatched: false },
    { id: 5, val: '🐼', isFlipped: false, isMatched: false },
    { id: 6, val: '🦊', isFlipped: false, isMatched: false },
  ];
  const [cards, setCards] = useState(initialCards);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [memoryMatches, setMemoryMatches] = useState(0);

  // GAME 4: Word Balloon Pop (Phonics)
  const balloonLetters = ['A', 'B', 'C', 'D'];
  const targetLetter = 'B';
  const [balloonFeedback, setBalloonFeedback] = useState<string | null>(null);

  // GAME 5: Pattern Quest
  const patternSequence = ['🔴', '🔺', '🔴', '🔺', '🔴'];
  const patternAnswer = '🔺';
  const patternChoices = ['🔴', '🔺', '⭐', '🟦'];
  const [patternGuess, setPatternGuess] = useState<string | null>(null);

  // Handlers
  const handleSafariSelect = (val: number) => {
    setSafariGuess(val);
    if (val === safariTarget) {
      soundEffects.playCorrect();
      setSafariScore((s) => s + 1);
    } else {
      soundEffects.playTryAgain();
    }
  };

  const handleAddSelect = (val: number) => {
    setAddGuess(val);
    if (val === addNum1 + addNum2) {
      soundEffects.playCorrect();
    } else {
      soundEffects.playTryAgain();
    }
  };

  const handleCardClick = (idx: number) => {
    soundEffects.playPop();
    if (cards[idx].isFlipped || cards[idx].isMatched || flippedIndices.length >= 2) return;

    const newCards = [...cards];
    newCards[idx].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedIndices, idx];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      if (cards[first].val === cards[second].val) {
        soundEffects.playCorrect();
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c, i) => (i === first || i === second ? { ...c, isMatched: true } : c))
          );
          setMemoryMatches((m) => m + 1);
          setFlippedIndices([]);
        }, 500);
      } else {
        soundEffects.playTryAgain();
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c, i) => (i === first || i === second ? { ...c, isFlipped: false } : c))
          );
          setFlippedIndices([]);
        }, 800);
      }
    }
  };

  const handleBalloonPop = (char: string) => {
    soundEffects.playPop();
    if (char === targetLetter) {
      soundEffects.playCorrect();
      setBalloonFeedback('correct');
    } else {
      soundEffects.playTryAgain();
      setBalloonFeedback('wrong');
    }
  };

  const handlePatternChoice = (shape: string) => {
    setPatternGuess(shape);
    if (shape === patternAnswer) {
      soundEffects.playCorrect();
    } else {
      soundEffects.playTryAgain();
    }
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

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        <button
          onClick={() => {
            setSelectedCategory('math');
            setActiveGameId('game_math_01');
          }}
          className={`px-5 py-2.5 rounded-2xl font-black text-sm whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
            selectedCategory === 'math'
              ? 'bg-amber-400 text-amber-950 shadow-sm border-2 border-amber-300'
              : 'bg-white text-slate-700 hover:bg-slate-100 border-2 border-slate-200'
          }`}
        >
          <span>🔢</span>
          <span>{t('mathGamesTab')}</span>
        </button>

        <button
          onClick={() => {
            setSelectedCategory('english');
            setActiveGameId('game_en_01');
          }}
          className={`px-5 py-2.5 rounded-2xl font-black text-sm whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
            selectedCategory === 'english'
              ? 'bg-amber-400 text-amber-950 shadow-sm border-2 border-amber-300'
              : 'bg-white text-slate-700 hover:bg-slate-100 border-2 border-slate-200'
          }`}
        >
          <span>🔤</span>
          <span>{t('englishGamesTab')}</span>
        </button>

        <button
          onClick={() => {
            setSelectedCategory('logic');
            setActiveGameId('game_logic_01');
          }}
          className={`px-5 py-2.5 rounded-2xl font-black text-sm whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
            selectedCategory === 'logic'
              ? 'bg-amber-400 text-amber-950 shadow-sm border-2 border-amber-300'
              : 'bg-white text-slate-700 hover:bg-slate-100 border-2 border-slate-200'
          }`}
        >
          <span>🧩</span>
          <span>{t('logicGamesTab')}</span>
        </button>

        <button
          onClick={() => {
            setSelectedCategory('science');
            setActiveGameId('game_sci_01');
          }}
          className={`px-5 py-2.5 rounded-2xl font-black text-sm whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
            selectedCategory === 'science'
              ? 'bg-amber-400 text-amber-950 shadow-sm border-2 border-amber-300'
              : 'bg-white text-slate-700 hover:bg-slate-100 border-2 border-slate-200'
          }`}
        >
          <span>🌱</span>
          <span>{t('scienceGamesTab')}</span>
        </button>
      </div>

      {/* Main Playable Game Arena */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-amber-300 shadow-sm space-y-6">
        {/* Game 1: Count Safari */}
        {activeGameId === 'game_math_01' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <span className="text-4xl">🦁</span>
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-800">
                    সংখ্যা সাফারি (Animal Count Safari)
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-slate-500">
                    নিচের খাঁচায় কয়টি সিংহ রয়েছে গণনা করে সঠিক বোতামটি চাপো!
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="bg-amber-100 text-amber-900 font-black px-4 py-1.5 rounded-full text-sm flex items-center gap-1.5 border border-amber-200">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                  <span>স্কোর: {formatNumber(safariScore)}</span>
                </div>
                <button
                  onClick={() => setSafariGuess(null)}
                  className="p-2 text-slate-500 hover:text-slate-800 rounded-xl hover:bg-slate-100 cursor-pointer"
                  title="নতুন করে খেলো"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-amber-50/70 rounded-3xl p-8 border-2 border-amber-200 text-center space-y-4">
              <div className="flex items-center justify-center gap-4 sm:gap-6 text-5xl sm:text-6xl py-4 select-none">
                <span className="animate-soft-bounce">🦁</span>
                <span className="animate-soft-bounce">🦁</span>
                <span className="animate-soft-bounce">🦁</span>
                <span className="animate-soft-bounce">🦁</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-md mx-auto pt-2">
                {safariOptions.map((num) => {
                  const isSelected = safariGuess === num;
                  const isRight = isSelected && num === safariTarget;
                  const isWrong = isSelected && num !== safariTarget;

                  return (
                    <button
                      key={num}
                      onClick={() => handleSafariSelect(num)}
                      className={`py-4 px-6 text-2xl font-black rounded-2xl border-2 transition-all cursor-pointer ${
                        isRight
                          ? 'bg-emerald-500 text-white border-emerald-400 scale-105 shadow-md'
                          : isWrong
                          ? 'bg-rose-500 text-white border-rose-400 scale-95'
                          : 'bg-white hover:bg-amber-100 text-slate-800 border-amber-200 shadow-sm'
                      }`}
                    >
                      {formatNumber(num)}
                    </button>
                  );
                })}
              </div>

              {safariGuess === safariTarget && (
                <div className="p-4 bg-emerald-100 border border-emerald-300 rounded-2xl text-emerald-800 font-black text-base flex items-center justify-center gap-2 animate-bounce">
                  <CheckCircle className="w-6 h-6 text-emerald-600" />
                  <span>সাবাশ! তুমি সঠিক উত্তর দিয়েছ! ৪টি মিষ্টি সিংহ! (+৪ স্টার) 🎉</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Game 2: Addition Garden */}
        {activeGameId === 'game_math_02' && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-4xl">🍎</span>
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-800">
                    রঙিন যোগের বাগান (Addition Garden)
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-slate-500">
                    আপেলগুলো গুনে যোগফল বের করো!
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-emerald-50/70 rounded-3xl p-8 border-2 border-emerald-200 text-center space-y-4">
              <div className="flex items-center justify-center gap-6 text-3xl sm:text-4xl font-black text-slate-800">
                <div className="flex items-center gap-1 bg-white p-3 rounded-2xl border border-emerald-200">
                  <span>🍎🍎🍎</span>
                  <span className="text-xl text-emerald-700">({formatNumber(addNum1)})</span>
                </div>
                <span>+</span>
                <div className="flex items-center gap-1 bg-white p-3 rounded-2xl border border-emerald-200">
                  <span>🍎🍎</span>
                  <span className="text-xl text-emerald-700">({formatNumber(addNum2)})</span>
                </div>
                <span>=</span>
                <span className="text-4xl text-amber-600 font-black">?</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-md mx-auto pt-4">
                {addOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => handleAddSelect(opt)}
                    className={`py-4 px-6 text-2xl font-black rounded-2xl border-2 transition-all cursor-pointer ${
                      addGuess === opt && opt === 5
                        ? 'bg-emerald-500 text-white border-emerald-400 scale-105 shadow-md'
                        : addGuess === opt && opt !== 5
                        ? 'bg-rose-500 text-white border-rose-400'
                        : 'bg-white hover:bg-emerald-100 text-slate-800 border-emerald-200 shadow-sm'
                    }`}
                  >
                    {formatNumber(opt)}
                  </button>
                ))}
              </div>

              {addGuess === 5 && (
                <div className="p-4 bg-emerald-100 border border-emerald-300 rounded-2xl text-emerald-800 font-black text-base flex items-center justify-center gap-2">
                  <CheckCircle className="w-6 h-6 text-emerald-600" />
                  <span>চমৎকার! ৩ + ২ = ৫ টি মিষ্টি আপেল! 🍎</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Game 3: Memory Pair Cards */}
        {activeGameId === 'game_logic_01' && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-4xl">🃏</span>
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-800">
                    মেমরি কার্ড ফ্লিপ (Memory Pair Flip)
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-slate-500">
                    কার্ডগুলোতে ট্যাপ করে একই রকম ছবির জোড়া মেলাও!
                  </p>
                </div>
              </div>

              <div className="bg-indigo-100 text-indigo-900 font-black px-4 py-1.5 rounded-full text-sm border border-indigo-200">
                জোড়া মিলেছে: {formatNumber(memoryMatches)} / {formatNumber(3)}
              </div>
            </div>

            <div className="bg-indigo-50/70 rounded-3xl p-6 sm:p-8 border-2 border-indigo-200">
              <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-sm mx-auto">
                {cards.map((card, idx) => (
                  <button
                    key={card.id}
                    onClick={() => handleCardClick(idx)}
                    className={`h-24 sm:h-28 rounded-2xl border-2 text-4xl flex items-center justify-center transition-all cursor-pointer shadow-sm ${
                      card.isFlipped || card.isMatched
                        ? 'bg-white border-indigo-400 rotate-0 shadow-md'
                        : 'bg-gradient-to-br from-indigo-500 to-purple-600 border-indigo-400 text-transparent hover:scale-105'
                    }`}
                  >
                    {card.isFlipped || card.isMatched ? card.val : '❓'}
                  </button>
                ))}
              </div>

              {memoryMatches === 3 && (
                <div className="mt-6 p-4 bg-emerald-100 border border-emerald-300 rounded-2xl text-emerald-800 font-black text-center flex items-center justify-center gap-2 animate-bounce">
                  <CheckCircle className="w-6 h-6 text-emerald-600" />
                  <span>অভিনন্দন! সব জোড়া খুঁজে বের করেছ! 🎉 (+১০ স্টার)</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Game 4: Word Balloon Pop */}
        {activeGameId === 'game_en_01' && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-4xl">🎈</span>
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-800">
                    Word Balloon Pop (Phonics Challenge)
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-slate-500">
                    Pop the balloon for letter "B" (as in Ball ⚽ /b/)!
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-pink-50/70 rounded-3xl p-8 border-2 border-pink-200 text-center space-y-4">
              <div className="flex items-center justify-center gap-4 sm:gap-6 py-4">
                {balloonLetters.map((letter) => (
                  <button
                    key={letter}
                    onClick={() => handleBalloonPop(letter)}
                    className="w-16 h-20 sm:w-20 sm:h-24 bg-gradient-to-t from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white rounded-full flex items-center justify-center text-3xl font-black shadow-md border-2 border-pink-300 cursor-pointer transform hover:-translate-y-2 active:scale-90 transition"
                  >
                    {letter}
                  </button>
                ))}
              </div>

              {balloonFeedback === 'correct' && (
                <div className="p-4 bg-emerald-100 border border-emerald-300 rounded-2xl text-emerald-800 font-black text-center">
                  Pop! B is for Ball! Great phonetic listening! 🎈⚽
                </div>
              )}

              {balloonFeedback === 'wrong' && (
                <div className="p-3 bg-rose-100 border border-rose-300 rounded-2xl text-rose-800 font-bold text-sm">
                  Try again! Find letter B!
                </div>
              )}
            </div>
          </div>
        )}

        {/* Game 5: Pattern Quest */}
        {activeGameId === 'game_logic_02' && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-4xl">🔺</span>
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-800">
                    প্যাটার্ন খোঁজা (Pattern Quest)
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-slate-500">
                    প্যাটার্নটি লক্ষ্য করো এবং প্রশ্নবোধক স্থানে কোনটি বসবে বলো!
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-amber-50/70 rounded-3xl p-8 border-2 border-amber-200 text-center space-y-4">
              <div className="flex items-center justify-center gap-2 sm:gap-3 text-3xl sm:text-4xl p-4 bg-white rounded-2xl border border-amber-200">
                {patternSequence.map((shape, i) => (
                  <span key={i}>{shape}</span>
                ))}
                <span className="text-amber-600 font-black">❓</span>
              </div>

              <div className="grid grid-cols-4 gap-3 max-w-sm mx-auto pt-2">
                {patternChoices.map((choice, i) => (
                  <button
                    key={i}
                    onClick={() => handlePatternChoice(choice)}
                    className={`p-4 text-3xl rounded-2xl border-2 transition cursor-pointer ${
                      patternGuess === choice && choice === patternAnswer
                        ? 'bg-emerald-500 border-emerald-400 scale-105 shadow-md'
                        : 'bg-white hover:bg-amber-100 border-amber-200'
                    }`}
                  >
                    {choice}
                  </button>
                ))}
              </div>

              {patternGuess === patternAnswer && (
                <div className="p-4 bg-emerald-100 border border-emerald-300 rounded-2xl text-emerald-800 font-black text-center">
                  সাবাশ! লাল বৃত্তের পর লাল ত্রিভুজ আসবে! 🔺
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Game Selector Shelf */}
      <div className="space-y-4">
        <h3 className="text-xl font-black text-slate-800 flex items-center gap-2">
          <Layers className="w-5 h-5 text-amber-500" />
          <span>এই বিভাগের সকল শিক্ষামূলক খেলা</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {mockGames
            .filter((g) => g.category === selectedCategory)
            .map((game) => (
              <div
                key={game.id}
                onClick={() => setActiveGameId(game.id)}
                className={`p-5 rounded-3xl border-2 transition cursor-pointer flex flex-col justify-between ${
                  activeGameId === game.id
                    ? 'bg-amber-50 border-amber-400 shadow-md scale-102'
                    : 'bg-white border-slate-100 hover:border-amber-200 hover:shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-3xl">{game.icon}</span>
                    <span className="text-xs font-black text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                      +{formatNumber(game.starsReward)}
                    </span>
                  </div>
                  <h4 className="text-base font-black text-slate-800">
                    {language === 'bn' ? game.titleBn : game.titleEn}
                  </h4>
                  <p className="text-xs font-semibold text-slate-500 mt-1 line-clamp-2">
                    {language === 'bn' ? game.descriptionBn : game.descriptionEn}
                  </p>
                </div>

                <div className="mt-4 pt-2 border-t border-slate-100">
                  <span className="text-xs font-bold text-amber-800">
                    {activeGameId === game.id ? 'খেলছো ✓' : 'এখানে খেলো →'}
                  </span>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
