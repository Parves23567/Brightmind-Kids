import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import { useCurriculum } from '../../hooks/useCurriculum';
import {
  mockProfile,
  mockDailyGoal,
  mockContinueLesson,
  mockGames,
  mockAwards,
} from '../../data/mockData';
import { GreetingBanner } from '../../components/child/GreetingBanner';
import { DailyGoalCard } from '../../components/child/DailyGoalCard';
import { ContinueLearningCard } from '../../components/child/ContinueLearningCard';
import { SubjectCard } from '../../components/child/SubjectCard';
import { GameCard } from '../../components/child/GameCard';
import { RewardBadgeCard } from '../../components/child/RewardBadgeCard';
import { SmartQuizEngine } from '../../components/common/SmartQuizEngine';
import { Button } from '../../components/common/Button';
import {
  Sparkles,
  Gamepad2,
  Trophy,
  ArrowRight,
  Award,
  Zap,
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const {
    lessons,
    getPublishedSubjects,
    getLessonsBySubject,
    completedLessonIds,
    earnedStars,
  } = useCurriculum();

  const [isQuizModalOpen, setIsQuizModalOpen] = useState(false);
  const [claimedChallenge, setClaimedChallenge] = useState(false);

  const publishedSubjects = getPublishedSubjects();
  const liveProfile = {
    ...mockProfile,
    totalStars: earnedStars,
    completedLessons: completedLessonIds.length,
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* 1. Greeting Banner with Child Name & Live Stars */}
      <section>
        <GreetingBanner profile={liveProfile} />
      </section>

      {/* 2. Today's Learning Goal & Continue Learning Row */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 flex flex-col">
          <DailyGoalCard goal={mockDailyGoal} />
        </div>
        <div className="lg:col-span-7 flex flex-col justify-center">
          <ContinueLearningCard
            lesson={mockContinueLesson}
            onContinue={() =>
              navigate('/learn/subject/bangla/lesson/lesson_bangla_vowels_1')
            }
          />
        </div>
      </section>

      {/* 3. Daily Special Challenge */}
      <section className="bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 text-white rounded-3xl p-6 sm:p-7 shadow-sm border-2 border-purple-400 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 relative z-10">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-3xl flex-shrink-0">
              🎯
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-400 text-amber-950 font-black text-xs mb-1">
                <Zap className="w-3.5 h-3.5" />
                <span>বোনাস চ্যালেঞ্জ</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black">
                {t('dailyChallengeTitle')}
              </h3>
              <p className="text-purple-100 text-xs sm:text-sm font-semibold mt-1 max-w-xl">
                {t('dailyChallengeDesc')}
              </p>
            </div>
          </div>

          <div className="flex-shrink-0">
            {claimedChallenge ? (
              <span className="inline-flex items-center gap-1.5 px-5 py-3 rounded-2xl bg-emerald-500 text-white font-black text-sm shadow">
                অর্জিত হয়েছে! +১০ ⭐
              </span>
            ) : (
              <Button
                variant="primary"
                size="lg"
                onClick={() => setClaimedChallenge(true)}
                icon={<Award className="w-5 h-5 text-amber-950" />}
                className="font-black shadow-lg"
              >
                {t('claimReward')}
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* 4. All 12 Virtual Learning Subjects */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
              <span>{t('subjectsTitle')}</span>
              <Sparkles className="w-5 h-5 text-amber-500" />
            </h2>
            <p className="text-sm font-semibold text-slate-500">
              {t('subjectsSubtitle')}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/learn')}
            icon={<ArrowRight className="w-4 h-4" />}
            className="text-amber-800 font-black hover:text-amber-950"
          >
            {t('viewAll')}
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {publishedSubjects.map((subject) => {
            const subLessons = getLessonsBySubject(subject.id);
            const doneCount = subLessons.filter((l) =>
              completedLessonIds.includes(l.id)
            ).length;

            return (
              <SubjectCard
                key={subject.id}
                subject={subject}
                lessonsCount={subLessons.length}
                completedCount={doneCount}
                onClick={() => navigate(`/learn/subject/${subject.id}`)}
              />
            );
          })}
        </div>
      </section>

      {/* 5. Quick Smart Quiz Practice Banner */}
      <section className="bg-amber-100/70 border-4 border-dashed border-amber-300 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-3xl bg-amber-200 flex items-center justify-center text-4xl shadow-inner">
            📝
          </div>
          <div>
            <span className="text-xs font-bold text-amber-800 bg-amber-200/80 px-2.5 py-0.5 rounded-full">
              বুদ্ধির পরীক্ষা
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-amber-950 mt-1">
              আজকের মজার কুইজ অনুশীলন
            </h3>
            <p className="text-xs sm:text-sm font-semibold text-amber-900/80 mt-0.5">
              বাংলা, ইংরেজি, গণিত, ইসলাম শিক্ষা ও বিজ্ঞানের সহজ প্রশ্নের উত্তর দাও!
            </p>
          </div>
        </div>

        <div className="flex-shrink-0">
          <Button
            variant="primary"
            size="lg"
            onClick={() => setIsQuizModalOpen(true)}
            icon={<Sparkles className="w-5 h-5 text-amber-950" />}
          >
            কুইজ শুরু করো 🚀
          </Button>
        </div>
      </section>

      {/* 6. Fun Educational Games Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
              <span>{t('gamesSectionTitle')}</span>
              <Gamepad2 className="w-6 h-6 text-pink-500" />
            </h2>
            <p className="text-sm font-semibold text-slate-500">
              {t('gamesSectionSubtitle')}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/games')}
            icon={<ArrowRight className="w-4 h-4" />}
            className="text-pink-700 font-black hover:text-pink-900"
          >
            {t('viewAll')}
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {mockGames.slice(0, 4).map((game) => (
            <GameCard
              key={game.id}
              game={game}
              onPlay={() => navigate('/games')}
            />
          ))}
        </div>
      </section>

      {/* 7. Rewards & Badges Preview */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
              <span>{t('rewardsTitle')}</span>
              <Trophy className="w-6 h-6 text-amber-500" />
            </h2>
            <p className="text-sm font-semibold text-slate-500">
              {t('awardsHeaderSubtitle')}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/awards')}
            icon={<ArrowRight className="w-4 h-4" />}
            className="text-amber-800 font-black hover:text-amber-950"
          >
            {t('viewAll')}
          </Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {mockAwards.map((award) => (
            <RewardBadgeCard key={award.id} award={award} />
          ))}
        </div>
      </section>

      {/* Smart Quiz Engine Modal */}
      {isQuizModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <SmartQuizEngine
              title="দৈনিক বুদ্ধিমান কুইজ"
              questions={lessons.flatMap((l) => l.quizQuestions).slice(0, 6)}
              onComplete={() => {}}
              onClose={() => setIsQuizModalOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};
