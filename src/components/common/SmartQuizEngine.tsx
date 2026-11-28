import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import type { QuizQuestion } from '../../types';
import { Button } from './Button';
import { ProgressBar } from './ProgressBar';
import { soundEffects } from '../../utils/soundEffects';
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  Star,
  RotateCcw,
  Sparkles,
  ArrowRight,
  BookOpen,
} from 'lucide-react';

interface SmartQuizEngineProps {
  title: string;
  questions: QuizQuestion[];
  onComplete: (score: number, total: number) => void;
  onClose?: () => void;
}

export const SmartQuizEngine: React.FC<SmartQuizEngineProps> = ({
  title,
  questions,
  onComplete,
  onClose,
}) => {
  const { language, t, formatNumber } = useLanguage();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState<QuizQuestion[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);

  const activeQuestions = reviewMode ? mistakes : questions;
  const currentQ = activeQuestions[currentIndex];

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    const isCorrect = idx === currentQ.correctAnswerIndex;
    if (isCorrect) {
      soundEffects.playCorrect();
      setScore((prev) => prev + 1);
    } else {
      soundEffects.playTryAgain();
      if (!mistakes.some((m) => m.id === currentQ.id)) {
        setMistakes((prev) => [...prev, currentQ]);
      }
    }
  };

  const handleNext = () => {
    setShowHint(false);
    setSelectedOption(null);
    setIsAnswered(false);

    if (currentIndex + 1 < activeQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsFinished(true);
      soundEffects.playStarEarned();
      if (!reviewMode) {
        onComplete(score, questions.length);
      }
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setShowHint(false);
    setScore(0);
    setMistakes([]);
    setIsFinished(false);
    setReviewMode(false);
  };

  const handleStartReview = () => {
    if (mistakes.length === 0) return;
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setShowHint(false);
    setIsFinished(false);
    setReviewMode(true);
  };

  if (!currentQ && !isFinished) {
    return null;
  }

  // Final Summary Screen
  if (isFinished) {
    const total = activeQuestions.length;
    const finalScore = reviewMode ? total : score;
    const accuracy = Math.round((finalScore / total) * 100);

    return (
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-amber-300 shadow-md text-center space-y-6 animate-fadeIn max-w-xl mx-auto">
        <div className="w-24 h-24 rounded-3xl bg-amber-100 mx-auto flex items-center justify-center text-6xl shadow-inner border-2 border-amber-300 animate-soft-bounce">
          🏆
        </div>

        <div>
          <span className="px-3 py-1 bg-amber-100 text-amber-900 rounded-full text-xs font-black">
            {reviewMode ? 'ভুল সংশোধন সম্পন্ন!' : 'কুইজ সম্পন্ন!'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-800 mt-2">
            দারুণ করেছ, ছোট্ট বন্ধু!
          </h2>
          <p className="text-sm font-semibold text-slate-500 mt-1">
            {title} এ তোমার ফলাফল
          </p>
        </div>

        {/* Score Card */}
        <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
            <Star className="w-6 h-6 fill-amber-400 text-amber-500 mx-auto mb-1" />
            <div className="text-2xl font-black text-amber-950">
              {formatNumber(finalScore)} / {formatNumber(total)}
            </div>
            <div className="text-xs font-bold text-amber-800">{t('score')}</div>
          </div>

          <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-200">
            <Sparkles className="w-6 h-6 text-emerald-600 mx-auto mb-1" />
            <div className="text-2xl font-black text-emerald-950">
              {formatNumber(accuracy)}%
            </div>
            <div className="text-xs font-bold text-emerald-800">{t('accuracy')}</div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          {mistakes.length > 0 && !reviewMode && (
            <Button
              variant="outline"
              size="lg"
              fullWidth
              onClick={handleStartReview}
              icon={<RotateCcw className="w-5 h-5 text-amber-700" />}
            >
              {t('reviewMistakes')} ({formatNumber(mistakes.length)})
            </Button>
          )}

          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={onClose || handleRestart}
          >
            {onClose ? 'শেষ করো' : 'আবার খেলো'}
          </Button>
        </div>
      </div>
    );
  }

  const prompt = language === 'bn' ? currentQ.promptBn : currentQ.promptEn;
  const options = language === 'bn' ? currentQ.optionsBn : currentQ.optionsEn;
  const hint = language === 'bn' ? currentQ.hintBn : currentQ.hintEn;
  const explanation = language === 'bn' ? currentQ.explanationBn : currentQ.explanationEn;

  const isCorrect = selectedOption === currentQ.correctAnswerIndex;
  const progressPercent = Math.round(((currentIndex + 1) / activeQuestions.length) * 100);

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-amber-300 shadow-md space-y-6 max-w-2xl mx-auto animate-fadeIn">
      {/* Top Header */}
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-bold text-amber-800 bg-amber-100 px-3 py-0.5 rounded-full">
            {reviewMode ? 'অনুশীলন মোড' : title}
          </span>
          <h3 className="text-lg font-black text-slate-800 mt-1">
            প্রশ্ন {formatNumber(currentIndex + 1)} / {formatNumber(activeQuestions.length)}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowHint(!showHint)}
            className="p-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 transition flex items-center gap-1.5 text-xs font-bold cursor-pointer"
            title="সহায়তা নাও"
          >
            <HelpCircle className="w-4 h-4 text-amber-600" />
            <span className="hidden sm:inline">{t('showHint')}</span>
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <ProgressBar value={progressPercent} color="amber" height="sm" />

      {/* Question Prompt */}
      <div className="text-center py-2 space-y-3">
        {currentQ.visualEmoji && (
          <div className="text-5xl sm:text-6xl animate-soft-bounce select-none">
            {currentQ.visualEmoji}
          </div>
        )}
        <h4 className="text-xl sm:text-2xl font-black text-slate-800 leading-snug">
          {prompt}
        </h4>
      </div>

      {/* Hint Banner if toggled */}
      {showHint && (
        <div className="p-4 bg-amber-50 border-2 border-amber-200 rounded-2xl text-xs sm:text-sm font-semibold text-amber-900 flex items-start gap-2.5 animate-fadeIn">
          <Sparkles className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <span>{hint}</span>
        </div>
      )}

      {/* Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        {options.map((opt, idx) => {
          let stateStyle = 'bg-slate-50 hover:bg-amber-50 border-slate-200 text-slate-800';

          if (isAnswered) {
            if (idx === currentQ.correctAnswerIndex) {
              stateStyle = 'bg-emerald-500 border-emerald-400 text-white shadow-md scale-102';
            } else if (idx === selectedOption) {
              stateStyle = 'bg-rose-500 border-rose-400 text-white';
            } else {
              stateStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-60';
            }
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelectOption(idx)}
              disabled={isAnswered}
              className={`p-4 rounded-2xl border-2 text-left font-bold text-base sm:text-lg transition-all flex items-center justify-between cursor-pointer active:scale-98 ${stateStyle}`}
            >
              <span>{opt}</span>
              {isAnswered && idx === currentQ.correctAnswerIndex && (
                <CheckCircle2 className="w-5 h-5 text-white flex-shrink-0" />
              )}
              {isAnswered && idx === selectedOption && idx !== currentQ.correctAnswerIndex && (
                <XCircle className="w-5 h-5 text-white flex-shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Answer Feedback & Explanation */}
      {isAnswered && (
        <div
          className={`p-4 rounded-2xl border-2 space-y-2 animate-fadeIn ${
            isCorrect
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <div className="flex items-center gap-2 font-black text-base">
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>{t('correct')}</span>
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-rose-600" />
                <span>{t('incorrect')}</span>
              </>
            )}
          </div>

          <p className="text-xs sm:text-sm font-medium flex items-start gap-1.5 opacity-90">
            <BookOpen className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{explanation}</span>
          </p>
        </div>
      )}

      {/* Next Question Button */}
      {isAnswered && (
        <div className="pt-2">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={handleNext}
            icon={<ArrowRight className="w-5 h-5" />}
          >
            {t('nextQuestion')}
          </Button>
        </div>
      )}
    </div>
  );
};
