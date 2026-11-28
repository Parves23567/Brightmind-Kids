import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { defaultParentSettings } from '../../data/mockData';
import { Button } from '../../components/common/Button';
import {
  Clock,
  Volume2,
  Music,
  Eye,
  Globe,
  Save,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';

export const ParentSettingsPage: React.FC = () => {
  const { language, setLanguage, t, formatNumber } = useLanguage();
  const [settings, setSettings] = useState(defaultParentSettings);
  const [isSaved, setIsSaved] = useState(false);

  const timeLimits = [15, 20, 30, 45, 60];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-3xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-800">
          {t('settingsTitle')}
        </h1>
        <p className="text-sm font-semibold text-slate-500 mt-1">
          {t('settingsSubtitle')}
        </p>
      </div>

      {/* Save Success Alert */}
      {isSaved && (
        <div className="p-4 bg-emerald-100 border-2 border-emerald-300 rounded-3xl text-emerald-800 font-black text-sm flex items-center gap-2.5 animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <span>{t('settingsSavedAlert')}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* 1. Daily Screen Time Limit */}
        <div className="bg-white rounded-3xl p-6 border-2 border-slate-100 shadow-sm space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-700">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-800">
                {t('dailyGoalSetting')}
              </h3>
              <p className="text-xs font-semibold text-slate-400">
                শিশুর চোখের সুরক্ষা ও সময় সচেতনতা বজায় রাখার জন্য নির্ধারিত সময়সীমা
              </p>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-2 pt-2">
            {timeLimits.map((mins) => (
              <button
                key={mins}
                type="button"
                onClick={() =>
                  setSettings((prev) => ({ ...prev, dailyTimeLimitMinutes: mins }))
                }
                className={`py-3 px-2 rounded-2xl text-center font-black transition border-2 cursor-pointer ${
                  settings.dailyTimeLimitMinutes === mins
                    ? 'bg-amber-400 text-amber-950 border-amber-300 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                <div className="text-lg">{formatNumber(mins)}</div>
                <div className="text-[11px] font-bold text-slate-500">{t('minutes')}</div>
              </button>
            ))}
          </div>
        </div>

        {/* 2. Audio & Accessibility Controls */}
        <div className="bg-white rounded-3xl p-6 border-2 border-slate-100 shadow-sm space-y-5">
          <h3 className="text-base font-black text-slate-800">
            অডিও ও ডিসপ্লে নিয়ন্ত্রণ
          </h3>

          {/* Sound Effects Toggle */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-sky-100 flex items-center justify-center text-sky-700">
                <Volume2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black text-slate-800">
                  {t('soundSetting')}
                </h4>
                <p className="text-xs font-medium text-slate-400">
                  সঠিক উত্তরের আনন্দদায়ক সাউন্ড ও উচ্চারণ অডিও
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setSettings((prev) => ({ ...prev, soundEffects: !prev.soundEffects }))
              }
              className={`w-14 h-8 rounded-full transition-colors relative cursor-pointer border-2 ${
                settings.soundEffects
                  ? 'bg-emerald-500 border-emerald-400'
                  : 'bg-slate-200 border-slate-300'
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full bg-white transition-transform shadow-sm ${
                  settings.soundEffects ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Music Toggle */}
          <div className="flex items-center justify-between gap-4 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-700">
                <Music className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black text-slate-800">
                  {t('musicSetting')}
                </h4>
                <p className="text-xs font-medium text-slate-400">
                  মনোযোগ বৃদ্ধির জন্য মৃদু আনন্দময় সুর
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setSettings((prev) => ({
                  ...prev,
                  backgroundMusic: !prev.backgroundMusic,
                }))
              }
              className={`w-14 h-8 rounded-full transition-colors relative cursor-pointer border-2 ${
                settings.backgroundMusic
                  ? 'bg-emerald-500 border-emerald-400'
                  : 'bg-slate-200 border-slate-300'
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full bg-white transition-transform shadow-sm ${
                  settings.backgroundMusic ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* High Contrast */}
          <div className="flex items-center justify-between gap-4 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-700">
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black text-slate-800">
                  {t('highContrastSetting')}
                </h4>
                <p className="text-xs font-medium text-slate-400">
                  বড় হরফ ও স্পষ্ট রঙের মাধ্যমে দৃষ্টি সহায়ক প্রদর্শন
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setSettings((prev) => ({ ...prev, highContrast: !prev.highContrast }))
              }
              className={`w-14 h-8 rounded-full transition-colors relative cursor-pointer border-2 ${
                settings.highContrast
                  ? 'bg-emerald-500 border-emerald-400'
                  : 'bg-slate-200 border-slate-300'
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full bg-white transition-transform shadow-sm ${
                  settings.highContrast ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* 3. Language Selector */}
        <div className="bg-white rounded-3xl p-6 border-2 border-slate-100 shadow-sm space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-700">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-800">
                প্রাথমিক ভাষা নির্বাচন
              </h3>
              <p className="text-xs font-semibold text-slate-400">
                অ্যাপ ইন্টারফেস ও নির্দেশনার ভাষা
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => setLanguage('bn')}
              className={`p-4 rounded-2xl border-2 font-black text-base flex items-center justify-center gap-2 transition cursor-pointer ${
                language === 'bn'
                  ? 'bg-amber-400 text-amber-950 border-amber-300 shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              <span className="text-xl">🇧🇩</span>
              <span>বাংলা (ডিফল্ট)</span>
            </button>

            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`p-4 rounded-2xl border-2 font-black text-base flex items-center justify-center gap-2 transition cursor-pointer ${
                language === 'en'
                  ? 'bg-amber-400 text-amber-950 border-amber-300 shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              <Globe className="w-5 h-5 text-amber-900" />
              <span>English</span>
            </button>
          </div>
        </div>

        {/* Safe Environment Guarantee Box */}
        <div className="bg-emerald-50 rounded-3xl p-5 border-2 border-emerald-200 flex items-center gap-3.5 text-emerald-900">
          <ShieldCheck className="w-7 h-7 text-emerald-600 flex-shrink-0" />
          <div className="text-xs font-semibold">
            {t('safeEnvironmentNote')}
          </div>
        </div>

        {/* Save Button */}
        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            icon={<Save className="w-5 h-5" />}
          >
            {t('saveSettings')}
          </Button>
        </div>
      </form>
    </div>
  );
};
