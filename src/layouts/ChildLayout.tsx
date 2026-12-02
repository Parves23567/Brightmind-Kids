import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { useCurriculum } from '../hooks/useCurriculum';
import { mockProfile } from '../data/mockData';
import { LanguageSwitch } from '../components/common/LanguageSwitch';
import { ParentalGateModal } from '../components/common/ParentalGateModal';
import { AITutorModal } from '../components/child/AITutorModal';
import {
  Home,
  BookOpen,
  Gamepad2,
  Trophy,
  User,
  Shield,
  Star,
  Flame,
  Sparkles,
  WifiOff,
} from 'lucide-react';

export const ChildLayout: React.FC = () => {
  const { t, formatNumber } = useLanguage();
  const navigate = useNavigate();
  const isOnline = useOnlineStatus();
  const { earnedStars, pendingSyncCount } = useCurriculum();

  const [isParentGateOpen, setIsParentGateOpen] = useState(false);
  const [isAiTutorOpen, setIsAiTutorOpen] = useState(false);

  // Exact 5 Navigation Items requested:
  // হোম, শিখি, খেলি, পুরস্কার, আমার পরিচয়
  const navItems = [
    { to: '/', label: t('home'), icon: Home },
    { to: '/learn', label: t('learn'), icon: BookOpen },
    { to: '/games', label: t('games'), icon: Gamepad2 },
    { to: '/awards', label: t('awards'), icon: Trophy },
    { to: '/profile', label: t('profile'), icon: User },
  ];

  return (
    <div className="min-h-screen bg-amber-50/30 flex flex-col font-sans pb-24 md:pb-8">
      {/* Offline Alert Banner */}
      {!isOnline && (
        <div className="bg-rose-500 text-white px-4 py-2 text-center text-xs font-bold flex items-center justify-center gap-2">
          <WifiOff className="w-4 h-4" />
          <span>{t('offlineNotice')}</span>
        </div>
      )}

      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-amber-200 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-4">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2.5 group">
            <div className="w-11 h-11 bg-gradient-to-tr from-amber-400 to-yellow-300 rounded-2xl flex items-center justify-center text-2xl shadow-sm border-2 border-amber-300 group-hover:scale-105 transition-transform">
              🧠
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black text-amber-950 tracking-tight flex items-center gap-1">
                {t('appName')}
                <Sparkles className="w-4 h-4 text-amber-500 inline" />
              </span>
              <span className="hidden sm:block text-[11px] font-bold text-slate-400 -mt-1">
                {t('childMode')} • শ্রেণি ১
              </span>
            </div>
          </NavLink>

          {/* Center / Right controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick Star Counter */}
            <div className="hidden sm:flex items-center gap-1.5 bg-amber-100/70 border border-amber-200 px-3 py-1 rounded-full text-xs font-black text-amber-900">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
              <span>{formatNumber(earnedStars)} {t('stars')}</span>
              {pendingSyncCount > 0 && (
                <span className="text-[10px] text-amber-700" title={t('syncPendingNotice')}>
                  • ⏳
                </span>
              )}
            </div>

            {/* Streak Counter */}
            <div className="hidden sm:flex items-center gap-1.5 bg-orange-100/70 border border-orange-200 px-3 py-1 rounded-full text-xs font-black text-orange-900">
              <Flame className="w-3.5 h-3.5 fill-orange-400 text-orange-500" />
              <span>{formatNumber(mockProfile.streakDays)} {t('streak')}</span>
            </div>

            {/* Language Switch */}
            <LanguageSwitch />

            {/* Parent Mode Switch with Gate */}
            <button
              onClick={() => setIsParentGateOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 border-2 border-slate-200 rounded-2xl text-xs sm:text-sm font-black text-slate-700 transition active:scale-95 cursor-pointer shadow-xs"
              title="Parent Dashboard Gate"
            >
              <Shield className="w-4 h-4 text-slate-600" />
              <span className="hidden md:inline">{t('switchToParent')}</span>
            </button>
          </div>
        </div>

        {/* Desktop Navigation Bar */}
        <div className="hidden md:block border-t border-amber-100 bg-white">
          <div className="max-w-6xl mx-auto px-6 flex items-center justify-center gap-2 py-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-base transition-all duration-200 ${
                      isActive
                        ? 'bg-amber-400 text-amber-950 shadow-sm border border-amber-300'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-amber-50'
                    }`
                  }
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <Outlet />
      </main>

      {/* Floating AI Tutor Button */}
      <button
        onClick={() => setIsAiTutorOpen(true)}
        className="fixed bottom-20 md:bottom-8 right-5 z-40 bg-gradient-to-tr from-amber-400 to-yellow-300 hover:from-amber-500 hover:to-yellow-400 text-amber-950 p-3.5 sm:px-4 sm:py-3 rounded-full shadow-xl border-2 border-amber-300 flex items-center gap-2 font-black transition-all transform hover:scale-105 active:scale-95 cursor-pointer animate-soft-bounce"
        title="মিষ্টি বন্ধু এআই শিক্ষক"
      >
        <span className="text-2xl">🤖</span>
        <span className="hidden sm:inline text-sm">{t('aiTutor')}</span>
      </button>

      {/* Mobile & Tablet Fixed Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t-2 border-amber-200 shadow-lg px-2 py-1.5 safe-area-bottom">
        <div className="flex items-center justify-around max-w-lg mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl transition-all duration-200 ${
                    isActive
                      ? 'text-amber-950 font-black'
                      : 'text-slate-500 font-bold hover:text-slate-700'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div
                      className={`p-1.5 rounded-xl transition-all ${
                        isActive ? 'bg-amber-400 text-amber-950 scale-110 shadow-xs' : ''
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] mt-0.5 tracking-tight">{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Parental Gate Modal */}
      <ParentalGateModal
        isOpen={isParentGateOpen}
        onClose={() => setIsParentGateOpen(false)}
        onSuccess={() => {
          setIsParentGateOpen(false);
          navigate('/parent');
        }}
      />

      {/* AI Tutor Modal */}
      <AITutorModal
        isOpen={isAiTutorOpen}
        onClose={() => setIsAiTutorOpen(false)}
      />
    </div>
  );
};
