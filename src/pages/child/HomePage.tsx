import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import {
  mockProfile,
  mockDailyGoal,
  mockContinueLesson,
  mockSubjects,
  mockGames,
  mockAwards,
} from '../../data/mockData';
import { GreetingBanner } from '../../components/child/GreetingBanner';
import { DailyGoalCard } from '../../components/child/DailyGoalCard';
import { ContinueLearningCard } from '../../components/child/ContinueLearningCard';
import { SubjectCard } from '../../components/child/SubjectCard';
import { GameCard } from '../../components/child/GameCard';
import { RewardBadgeCard } from '../../components/child/RewardBadgeCard';
import { Button } from '../../components/common/Button';
import { Sparkles, Gamepad2, Trophy, ArrowRight } from 'lucide-react';

export const HomePage: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* 1. Greeting Banner with Child Name & Stats */}
      <section>
        <GreetingBanner profile={mockProfile} />
      </section>

      {/* 2. Today's Learning Goal & Continue Learning Row */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 flex flex-col">
          <DailyGoalCard goal={mockDailyGoal} />
        </div>
        <div className="lg:col-span-7 flex flex-col justify-center">
          <ContinueLearningCard
            lesson={mockContinueLesson}
            onContinue={() => navigate('/learn')}
          />
        </div>
      </section>

      {/* 3. Subjects Cards: বাংলা, English, Mathematics, Science */}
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {mockSubjects.map((subject) => (
            <SubjectCard
              key={subject.id}
              subject={subject}
              onClick={() => navigate('/learn')}
            />
          ))}
        </div>
      </section>

      {/* 4. Fun Educational Games Section */}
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
          {mockGames.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              onPlay={() => navigate('/games')}
            />
          ))}
        </div>
      </section>

      {/* 5. Rewards & Badges Preview */}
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
    </div>
  );
};
