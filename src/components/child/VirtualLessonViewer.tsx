import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import type { VirtualLesson } from '../../types';
import { LessonIllustration } from './LessonIllustration';
import { SmartQuizEngine } from '../common/SmartQuizEngine';
import { Button } from '../common/Button';
import { soundEffects } from '../../utils/soundEffects';
import { firestoreService } from '../../services/firestoreService';
import {
  Volume2,
  Square,
  Target,
  BookOpen,
  Lightbulb,
  Image as ImageIcon,
  Star,
  Sparkles,
  CheckCircle2,
  HelpCircle,
  ClipboardCheck,
  Award,
  BookMarked,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface VirtualLessonViewerProps {
  lesson: VirtualLesson;
  isCompleted?: boolean;
  onCompleteLesson?: (lessonId: string) => void;
  onBack?: () => void;
}

export const VirtualLessonViewer: React.FC<VirtualLessonViewerProps> = ({
  lesson,
  isCompleted = false,
  onCompleteLesson,
  onBack,
}) => {
  const { language, t, formatNumber } = useLanguage();

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [tryItSelectedId, setTryItSelectedId] = useState<string | null>(null);
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, number>>({});
  const [showAnswerKey, setShowAnswerKey] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);

  const title = language === 'bn' ? lesson.titleBn : lesson.titleEn;
  const objectives = language === 'bn' ? lesson.objectivesBn : lesson.objectivesEn;
  const explanation = language === 'bn' ? lesson.explanationBn : lesson.explanationEn;
  const facts = language === 'bn' ? lesson.importantFactsBn : lesson.importantFactsEn;
  const summary = language === 'bn' ? lesson.summaryBn : lesson.summaryEn;
  const outcomes = language === 'bn' ? lesson.learningOutcomesBn : lesson.learningOutcomesEn;

  const handleToggleAudio = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      soundEffects.playCorrect();
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const narration = language === 'bn' ? lesson.audioNarrationBn : lesson.audioNarrationEn;
    const utterance = new SpeechSynthesisUtterance(narration);
    utterance.lang = language === 'bn' ? 'bn-BD' : 'en-US';
    utterance.rate = 0.92;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleTryItTap = (itemId: string, isMatch?: boolean) => {
    setTryItSelectedId(itemId);
    if (isMatch) {
      soundEffects.playCorrect();
    } else {
      soundEffects.playTryAgain();
    }
  };

  const handlePracticeTap = (exId: string, optIndex: number, correctIndex: number) => {
    setPracticeAnswers((prev) => ({ ...prev, [exId]: optIndex }));
    if (optIndex === correctIndex) {
      soundEffects.playCorrect();
    } else {
      soundEffects.playTryAgain();
    }
  };

  const handleMarkDone = () => {
    soundEffects.playStarEarned();
    setJustCompleted(true);
    if (onCompleteLesson) {
      onCompleteLesson(lesson.id);
    }
  };

  const selectedTryItem = lesson.tryItActivity.interactiveItems.find(
    (item) => item.id === tryItSelectedId
  );

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-fadeIn pb-10">
      {/* Lesson Top Banner */}
      <div className="bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-300 rounded-3xl p-6 sm:p-8 border-2 border-amber-300 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 bg-white/80 text-amber-950 rounded-full text-xs font-black">
              {t('virtualClassroomTag')}
            </span>
            <span className="px-3 py-1 bg-amber-950/10 text-amber-950 rounded-full text-xs font-bold">
              বয়স: {lesson.ageRange} • {lesson.classLevel} • {formatNumber(lesson.estimatedMinutes)} {t('minutes')}
            </span>
          </div>

          {onBack && (
            <button
              onClick={() => {
                if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                  window.speechSynthesis.cancel();
                }
                onBack();
              }}
              className="px-4 py-1.5 bg-white hover:bg-amber-50 text-amber-950 font-black text-xs rounded-2xl border border-amber-300 cursor-pointer shadow-xs"
            >
              ← {t('backToChapters')}
            </button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-3xl bg-white shadow-sm border-2 border-amber-200 flex items-center justify-center text-4xl flex-shrink-0">
              {lesson.icon}
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-amber-950 leading-snug">
                {title}
              </h1>
            </div>
          </div>

          <button
            onClick={handleToggleAudio}
            className={`px-4 py-3 rounded-2xl font-black text-sm flex items-center gap-2 border-2 transition cursor-pointer shadow-sm flex-shrink-0 ${
              isSpeaking
                ? 'bg-rose-500 text-white border-rose-400'
                : 'bg-white hover:bg-amber-50 text-amber-950 border-amber-200'
            }`}
          >
            {isSpeaking ? <Square className="w-4 h-4 fill-white" /> : <Volume2 className="w-5 h-5 text-amber-700" />}
            <span>{isSpeaking ? t('stopAudio') : t('listenAudio')}</span>
          </button>
        </div>
      </div>

      {/* 1. আজ আমরা কী শিখব? */}
      <section className="bg-white rounded-3xl p-6 border-2 border-sky-200 shadow-xs space-y-3">
        <h2 className="text-xl font-black text-sky-900 flex items-center gap-2">
          <Target className="w-6 h-6 text-sky-600" />
          <span>{t('sec1Objectives')}</span>
        </h2>
        <ul className="space-y-2">
          {objectives.map((obj, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base font-bold text-slate-700">
              <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center text-xs font-black flex-shrink-0 mt-0.5">
                {formatNumber(idx + 1)}
              </span>
              <span>{obj}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 2. সহজ ভাষায় মূল আলোচনা + Definitions */}
      <section className="bg-white rounded-3xl p-6 border-2 border-emerald-200 shadow-xs space-y-4">
        <h2 className="text-xl font-black text-emerald-900 flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-emerald-600" />
          <span>{t('sec2Explanation')}</span>
        </h2>
        <p className="text-base sm:text-lg font-semibold text-slate-700 leading-relaxed bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100">
          {explanation}
        </p>

        {/* Verified Islamic Arabic + Pronunciation + Reference Block if present */}
        {lesson.islamicContent && (
          <div className="bg-teal-50 rounded-3xl p-5 sm:p-6 border-2 border-teal-300 space-y-3">
            <div className="text-xs font-black text-teal-800 uppercase tracking-wider">
              🕌 {t('arabicTextLabel')}
            </div>
            <p
              className="text-2xl sm:text-3xl font-bold text-teal-950 text-center py-3 bg-white rounded-2xl border border-teal-200 leading-loose px-4"
              style={{ fontFamily: "'Amiri', serif" }}
              dir="rtl"
            >
              {lesson.islamicContent.arabicText}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="bg-white/80 p-3 rounded-2xl border border-teal-200">
                <span className="text-xs font-black text-teal-700 block mb-1">
                  🗣️ {t('pronunciationLabel')}:
                </span>
                <p className="font-bold text-slate-800">
                  {language === 'bn'
                    ? lesson.islamicContent.pronunciationBn
                    : lesson.islamicContent.pronunciationEn}
                </p>
              </div>
              <div className="bg-white/80 p-3 rounded-2xl border border-teal-200">
                <span className="text-xs font-black text-teal-700 block mb-1">
                  💡 {t('meaningLabel')}:
                </span>
                <p className="font-semibold text-slate-700">
                  {language === 'bn'
                    ? lesson.islamicContent.meaningBn
                    : lesson.islamicContent.meaningEn}
                </p>
              </div>
            </div>
            <div className="text-xs font-bold text-teal-800 flex items-center gap-1.5 pt-1">
              <BookMarked className="w-4 h-4" />
              <span>
                {t('referenceLabel')}: {lesson.islamicContent.reference}
              </span>
            </div>
          </div>
        )}

        {/* Key Definitions */}
        {lesson.definitions.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {lesson.definitions.map((def) => (
              <div key={def.id} className="bg-amber-50/70 rounded-2xl p-4 border border-amber-200">
                <h4 className="text-sm font-black text-amber-950">
                  📌 {language === 'bn' ? def.termBn : def.termEn}
                </h4>
                <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">
                  {language === 'bn' ? def.meaningBn : def.meaningEn}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 3. উদাহরণ দিয়ে বোঝা */}
      <section className="bg-white rounded-3xl p-6 border-2 border-amber-200 shadow-xs space-y-4">
        <h2 className="text-xl font-black text-amber-950 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-amber-500" />
          <span>{t('sec3Examples')}</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {lesson.examples.map((ex) => (
            <div
              key={ex.id}
              className="p-4 rounded-2xl bg-amber-50/50 border-2 border-amber-100 flex items-start gap-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-white border border-amber-200 flex items-center justify-center text-2xl flex-shrink-0 shadow-xs">
                {ex.visualEmoji || '✨'}
              </div>
              <div>
                <h4 className="text-base font-black text-slate-800">
                  {language === 'bn' ? ex.titleBn : ex.titleEn}
                </h4>
                <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-0.5">
                  {language === 'bn' ? ex.detailBn : ex.detailEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. ছবি ও ইলাস্ট্রেশন */}
      <section className="bg-white rounded-3xl p-6 border-2 border-indigo-200 shadow-xs space-y-4">
        <h2 className="text-xl font-black text-indigo-950 flex items-center gap-2">
          <ImageIcon className="w-6 h-6 text-indigo-600" />
          <span>{t('sec4Illustration')}</span>
        </h2>
        <LessonIllustration
          preset={lesson.illustrationPreset}
          customImageUrl={lesson.customImageUrl}
          title={title}
        />
      </section>

      {/* 5. গুরুত্বপূর্ণ তথ্য */}
      <section className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-3xl p-6 border-2 border-purple-200 shadow-xs space-y-3">
        <h2 className="text-xl font-black text-purple-950 flex items-center gap-2">
          <Lightbulb className="w-6 h-6 text-purple-600" />
          <span>{t('sec5ImportantFacts')}</span>
        </h2>
        <div className="space-y-2">
          {facts.map((fact, idx) => (
            <div
              key={idx}
              className="bg-white/90 p-3.5 rounded-2xl border border-purple-200 text-sm font-bold text-purple-950 flex items-start gap-2.5"
            >
              <span>💡</span>
              <span>{fact}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 6. নিজে চেষ্টা করি (Interactive Try It) */}
      <section className="bg-white rounded-3xl p-6 border-4 border-amber-300 shadow-sm space-y-4">
        <h2 className="text-xl font-black text-amber-950 flex items-center gap-2">
          <Star className="w-6 h-6 fill-amber-400 text-amber-500" />
          <span>{t('sec6TryIt')}</span>
        </h2>
        <div className="bg-amber-50/70 rounded-2xl p-5 border border-amber-200 space-y-4">
          <div>
            <h3 className="text-lg font-black text-slate-800">
              {language === 'bn' ? lesson.tryItActivity.promptBn : lesson.tryItActivity.promptEn}
            </h3>
            <p className="text-xs font-semibold text-slate-500 mt-0.5">
              {language === 'bn'
                ? lesson.tryItActivity.instructionBn
                : lesson.tryItActivity.instructionEn}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {lesson.tryItActivity.interactiveItems.map((item) => {
              const isSelected = tryItSelectedId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTryItTap(item.id, item.isCorrectMatch)}
                  className={`p-4 rounded-2xl border-2 text-center transition-all cursor-pointer active:scale-95 ${
                    isSelected && item.isCorrectMatch
                      ? 'bg-emerald-500 text-white border-emerald-400 shadow-md'
                      : isSelected && !item.isCorrectMatch
                      ? 'bg-rose-500 text-white border-rose-400'
                      : 'bg-white hover:bg-amber-100 border-amber-200 text-slate-800'
                  }`}
                >
                  <div className="text-3xl mb-1">{item.emoji}</div>
                  <div className="text-sm font-black">
                    {language === 'bn' ? item.labelBn : item.labelEn}
                  </div>
                </button>
              );
            })}
          </div>

          {selectedTryItem && (
            <div
              className={`p-3.5 rounded-2xl text-sm font-black border animate-fadeIn ${
                selectedTryItem.isCorrectMatch
                  ? 'bg-emerald-100 border-emerald-300 text-emerald-900'
                  : 'bg-rose-100 border-rose-300 text-rose-900'
              }`}
            >
              {language === 'bn' ? selectedTryItem.feedbackBn : selectedTryItem.feedbackEn}
            </div>
          )}
        </div>
      </section>

      {/* 7. অনুশীলনী */}
      <section className="bg-white rounded-3xl p-6 border-2 border-teal-200 shadow-xs space-y-4">
        <h2 className="text-xl font-black text-teal-950 flex items-center gap-2">
          <ClipboardCheck className="w-6 h-6 text-teal-600" />
          <span>{t('sec7Practice')}</span>
        </h2>

        <div className="space-y-4">
          {lesson.practiceExercises.map((ex, idx) => {
            const chosen = practiceAnswers[ex.id];
            const options = language === 'bn' ? ex.optionsBn : ex.optionsEn;

            return (
              <div key={ex.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h4 className="text-base font-black text-slate-800">
                  {formatNumber(idx + 1)}. {language === 'bn' ? ex.questionBn : ex.questionEn}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {options.map((opt, oIdx) => {
                    const isChosen = chosen === oIdx;
                    const isRight = oIdx === ex.correctIndex;

                    return (
                      <button
                        key={oIdx}
                        onClick={() => handlePracticeTap(ex.id, oIdx, ex.correctIndex)}
                        className={`p-3 rounded-xl border-2 text-sm font-bold transition cursor-pointer ${
                          isChosen && isRight
                            ? 'bg-emerald-500 text-white border-emerald-400'
                            : isChosen && !isRight
                            ? 'bg-rose-500 text-white border-rose-400'
                            : 'bg-white hover:bg-teal-50 border-slate-200 text-slate-700'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {chosen !== undefined && (
                  <p
                    className={`text-xs font-black ${
                      chosen === ex.correctIndex ? 'text-emerald-700' : 'text-rose-600'
                    }`}
                  >
                    {chosen === ex.correctIndex
                      ? language === 'bn'
                        ? ex.feedbackBn
                        : ex.feedbackEn
                      : t('incorrect')}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. কুইজ */}
      <section className="space-y-3">
        <div className="px-2">
          <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-amber-500" />
            <span>{t('sec8Quiz')}</span>
          </h2>
        </div>
        {lesson.quizQuestions.length > 0 && (
          <SmartQuizEngine
            title={title}
            questions={lesson.quizQuestions}
            onComplete={(score, total) => {
              firestoreService.recordQuizAttempt({
                quizId: `quiz_${lesson.id}`,
                subjectId: lesson.subjectId,
                totalQuestions: total,
                correctAnswers: score,
                starsEarned: score,
              });
            }}
          />
        )}
      </section>

      {/* 9. সঠিক উত্তর ও ব্যাখ্যা */}
      <section className="bg-white rounded-3xl p-6 border-2 border-slate-200 shadow-xs space-y-3">
        <button
          onClick={() => setShowAnswerKey(!showAnswerKey)}
          className="w-full flex items-center justify-between text-left cursor-pointer"
        >
          <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            <span>{t('sec9AnswerKey')}</span>
          </h2>
          {showAnswerKey ? (
            <ChevronUp className="w-5 h-5 text-slate-500" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-500" />
          )}
        </button>

        {showAnswerKey && (
          <div className="space-y-3 pt-2 animate-fadeIn">
            {lesson.quizQuestions.map((q, idx) => {
              const opts = language === 'bn' ? q.optionsBn : q.optionsEn;
              return (
                <div key={q.id} className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1">
                  <div className="text-sm font-black text-slate-800">
                    {formatNumber(idx + 1)}. {language === 'bn' ? q.promptBn : q.promptEn}
                  </div>
                  <div className="text-xs font-black text-emerald-800">
                    ✓ সঠিক উত্তর: {opts[q.correctAnswerIndex]}
                  </div>
                  <div className="text-xs font-semibold text-slate-600">
                    {language === 'bn' ? q.explanationBn : q.explanationEn}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 10. আজকের শেখা + Completion */}
      <section className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-3xl p-6 sm:p-8 shadow-md space-y-4">
        <div className="flex items-center gap-2">
          <Award className="w-7 h-7 text-amber-300" />
          <h2 className="text-xl sm:text-2xl font-black">{t('sec10Summary')}</h2>
        </div>

        <p className="text-sm sm:text-base font-semibold text-emerald-50 leading-relaxed">
          {summary}
        </p>

        <div className="flex flex-wrap gap-2">
          {outcomes.map((out, i) => (
            <span
              key={i}
              className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-bold text-white"
            >
              ✓ {out}
            </span>
          ))}
        </div>

        {lesson.references.length > 0 && (
          <div className="text-[11px] text-emerald-100/80 pt-1">
            {t('referenceLabel')}: {lesson.references.join(' • ')}
          </div>
        )}

        <div className="pt-2">
          {isCompleted || justCompleted ? (
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-white text-emerald-800 font-black rounded-2xl shadow">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>{t('lessonCompletedBadge')}</span>
            </div>
          ) : (
            <Button
              variant="primary"
              size="lg"
              onClick={handleMarkDone}
              icon={<Star className="w-5 h-5 fill-amber-950 text-amber-950" />}
              className="font-black shadow-lg"
            >
              {t('markCompleteBtn')}
            </Button>
          )}
        </div>
      </section>
    </div>
  );
};
