import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { LanguageSwitch } from '../components/common/LanguageSwitch';
import {
  LayoutDashboard,
  Calendar,
  LineChart,
  Layers,
  Settings,
  ArrowLeft,
  ShieldCheck,
  HeartHandshake,
} from 'lucide-react';

export const ParentLayout: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const parentNavItems = [
    { to: '/parent', label: t('parentDashboardTitle'), icon: LayoutDashboard },
    { to: '/parent/routine', label: t('routinePlannerTitle'), icon: Calendar },
    { to: '/parent/progress', label: t('learningConsistency'), icon: LineChart },
    { to: '/parent/cms', label: 'কনটেন্ট CMS', icon: Layers },
    { to: '/parent/settings', label: t('settingsTitle'), icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-4">
          {/* Brand & Mode */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-2xl border border-slate-200 transition active:scale-95 flex items-center gap-1.5 font-bold text-sm cursor-pointer"
              title={t('backToChild')}
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">{t('backToChild')}</span>
            </button>

            <div className="border-l border-slate-200 pl-3">
              <h1 className="text-lg sm:text-xl font-black text-slate-800 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                {t('parentDashboardTitle')}
              </h1>
              <span className="text-xs font-semibold text-slate-400 hidden sm:block">
                সন্তানের শিখন পর্যবেক্ষণ, রুটিন ও নিরাপত্তা নিয়ন্ত্রণ
              </span>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            <LanguageSwitch />
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-slate-100/70 border-t border-slate-200 overflow-x-auto no-scrollbar">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex gap-2 py-2">
            {parentNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/parent'}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-xs border border-slate-200'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 text-slate-500" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </div>
      </header>

      {/* Safety Reassurance Banner */}
      <div className="bg-emerald-50 border-b border-emerald-100 py-2.5 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 text-xs font-bold text-emerald-800">
          <div className="flex items-center gap-2">
            <HeartHandshake className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>{t('safeEnvironmentNote')}</span>
          </div>
          <span className="hidden sm:inline bg-emerald-100/80 px-2 py-0.5 rounded-full text-[11px]">
            এনসিটিবি শ্রেণি ১ কারিকুলাম ও আন্তর্জাতিক মানসম্পন্ন
          </span>
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
        <Outlet />
      </main>

      {/* Parent Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-400">
        <div className="max-w-6xl mx-auto px-4">
          <p>© 2026 BrightMind Kids — সম্পূর্ণ বিজ্ঞাপনমুক্ত ও নিরাপদ বাংলাদেশি শৈশব শিক্ষা প্ল্যাটফর্ম</p>
        </div>
      </footer>
    </div>
  );
};
