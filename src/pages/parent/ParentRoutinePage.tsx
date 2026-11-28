import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { mockRoutines, mockSubjects } from '../../data/mockData';
import type { RoutineItem } from '../../types';
import {
  Calendar,
  Clock,
  CheckCircle2,
  Circle,
  Sparkles,
} from 'lucide-react';

export const ParentRoutinePage: React.FC = () => {
  const { language, t, formatNumber } = useLanguage();
  const [routines, setRoutines] = useState<RoutineItem[]>(mockRoutines);
  const [selectedDay, setSelectedDay] = useState(0);

  const daysBn = ['শনিবার', 'রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার'];
  const daysEn = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  const toggleComplete = (id: string) => {
    setRoutines((prev) =>
      prev.map((r) => (r.id === id ? { ...r, isCompleted: !r.isCompleted } : r))
    );
  };

  const getSubjectName = (subId: string) => {
    const sub = mockSubjects.find((s) => s.id === subId);
    if (!sub) return subId;
    return language === 'bn' ? sub.titleBn : sub.titleEn;
  };

  const completedCount = routines.filter((r) => r.isCompleted).length;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-800 flex items-center gap-2">
            <Calendar className="w-7 h-7 text-amber-500" />
            <span>{t('routinePlannerTitle')}</span>
          </h1>
          <p className="text-sm font-semibold text-slate-500 mt-1">
            {t('routinePlannerSubtitle')}
          </p>
        </div>

        <div className="bg-amber-100 text-amber-900 px-4 py-2 rounded-2xl text-xs font-black border border-amber-200">
          আজ সম্পন্ন হয়েছে: {formatNumber(completedCount)} / {formatNumber(routines.length)} সেশন
        </div>
      </div>

      {/* Days Selector */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {daysBn.map((dayName, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedDay(idx)}
            className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black whitespace-nowrap transition cursor-pointer ${
              selectedDay === idx
                ? 'bg-amber-400 text-amber-950 shadow-sm border-2 border-amber-300'
                : 'bg-white text-slate-600 hover:bg-slate-100 border-2 border-slate-200'
            }`}
          >
            {language === 'bn' ? dayName : daysEn[idx]}
          </button>
        ))}
      </div>

      {/* Routine Sessions List */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-100 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h3 className="text-lg font-black text-slate-800">
            {language === 'bn' ? daysBn[selectedDay] : daysEn[selectedDay]} এর পড়ার সময়সূচি
          </h3>
          <span className="text-xs font-semibold text-slate-400">
            প্রতিটি সেশন ১০-১৫ মিনিটের
          </span>
        </div>

        <div className="space-y-3">
          {routines.map((item) => {
            const timeSlot = language === 'bn' ? item.timeSlotBn : item.timeSlotEn;
            const topic = language === 'bn' ? item.topicBn : item.topicEn;

            return (
              <div
                key={item.id}
                className={`p-4 rounded-2xl border-2 transition flex items-center justify-between gap-4 ${
                  item.isCompleted
                    ? 'bg-emerald-50/60 border-emerald-200'
                    : 'bg-slate-50 border-slate-200 hover:border-amber-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleComplete(item.id)}
                    className="cursor-pointer text-emerald-600 transition hover:scale-110"
                    title="সম্পন্ন চিহ্নিত করুন"
                  >
                    {item.isCompleted ? (
                      <CheckCircle2 className="w-6 h-6 fill-emerald-100" />
                    ) : (
                      <Circle className="w-6 h-6 text-slate-300" />
                    )}
                  </button>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                        {getSubjectName(item.subjectId)}
                      </span>
                      <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {timeSlot}
                      </span>
                    </div>
                    <h4
                      className={`text-base font-black mt-1 ${
                        item.isCompleted ? 'text-emerald-950 line-through opacity-70' : 'text-slate-800'
                      }`}
                    >
                      {topic}
                    </h4>
                  </div>
                </div>

                <div className="text-xs font-bold text-slate-500 bg-white px-3 py-1 rounded-xl border border-slate-200 flex-shrink-0">
                  {formatNumber(item.durationMinutes)} {t('minutes')}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Routine Recommendations */}
      <div className="bg-amber-50 rounded-3xl p-6 border-2 border-amber-200 space-y-3">
        <h4 className="text-base font-black text-amber-950 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-600" />
          <span>৭ বছর বয়সী শিশুর পড়ার রুটিনের সেরা নিয়ম</span>
        </h4>
        <ul className="text-xs font-semibold text-amber-900 space-y-1.5 list-disc list-inside leading-relaxed">
          <li>একটানা ২০ মিনিটের বেশি স্ক্রিন ব্যবহার না করে মাঝে বিরতি দিন।</li>
          <li>প্রতিটি সেশন শেষে উৎসাহিত করতে প্রশংসাসূচক কথা বলুন ও স্টার অর্জন উদযাপন করুন।</li>
          <li>রাতের সেশনে শান্ত গল্প বা নৈতিক পাঠ রাখুন যাতে ঘুম সুন্দর হয়।</li>
        </ul>
      </div>
    </div>
  );
};
