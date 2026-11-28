import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { mockSubjects } from '../../data/mockData';
import type { SubjectId } from '../../types';
import { ProgressBar } from '../../components/common/ProgressBar';
import { Button } from '../../components/common/Button';
import { BookOpen, CheckCircle, PlayCircle, Sparkles } from 'lucide-react';

interface FoundationalUnit {
  id: string;
  subjectId: SubjectId;
  titleBn: string;
  titleEn: string;
  descriptionBn: string;
  descriptionEn: string;
  icon: string;
  totalLessons: number;
  completedLessons: number;
}

export const LearnPage: React.FC = () => {
  const { language, t, formatNumber } = useLanguage();
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'all'>('all');
  const [activeLessonModal, setActiveLessonModal] = useState<string | null>(null);

  const units: FoundationalUnit[] = [
    {
      id: 'u_bn_1',
      subjectId: 'bangla',
      titleBn: 'স্বরবর্ণ ও সুন্দর শব্দমালা',
      titleEn: 'Bangla Vowels & Early Vocabulary',
      descriptionBn: 'অ থেকে ঔ পর্যন্ত ১১টি স্বরবর্ণ চেনা ও উচ্চারণ অনুশীলন',
      descriptionEn: 'Recognizing and pronouncing 11 Bangla vowels with pictures',
      icon: '🍎',
      totalLessons: 6,
      completedLessons: 4,
    },
    {
      id: 'u_bn_2',
      subjectId: 'bangla',
      titleBn: 'ব্যঞ্জনবর্ণের রঙিন রাজ্য',
      titleEn: 'Consonants Wonderland',
      descriptionBn: 'ক, খ, গ, ঘ... ছবি দেখে আনন্দের সাথে বর্ণ চেনা',
      descriptionEn: 'Discovering Bangla consonants through colorful illustrations',
      icon: '🐦',
      totalLessons: 10,
      completedLessons: 2,
    },
    {
      id: 'u_en_1',
      subjectId: 'english',
      titleBn: 'Alphabet & Phonics Fun',
      titleEn: 'Alphabet & Phonics Fun',
      descriptionBn: 'Letter sounds A to Z with cheerful animations and rhyme',
      descriptionEn: 'Letter sounds A to Z with cheerful animations and rhyme',
      icon: '🔤',
      totalLessons: 8,
      completedLessons: 3,
    },
    {
      id: 'u_en_2',
      subjectId: 'english',
      titleBn: 'Sight Words & Family',
      titleEn: 'Sight Words & Family',
      descriptionBn: 'Cat, Sun, Mom, Dad, Book - সহজ ইংরেজি শব্দ শেখা',
      descriptionEn: 'Everyday early words with interactive pronunciation',
      icon: '☀️',
      totalLessons: 6,
      completedLessons: 1,
    },
    {
      id: 'u_ma_1',
      subjectId: 'math',
      titleBn: '১ থেকে ১০ গণনা ও বস্তু মেলানো',
      titleEn: 'Counting 1 to 10 with Objects',
      descriptionBn: 'ফলমূল ও খেলনা গুনে গুনে সঠিক সংখ্যা নির্বাচন',
      descriptionEn: 'Counting fun objects and identifying the correct numerals',
      icon: '🔢',
      totalLessons: 7,
      completedLessons: 5,
    },
    {
      id: 'u_ma_2',
      subjectId: 'math',
      titleBn: 'সহজ জ্যামিতিক আকৃতি ও তুলনা',
      titleEn: 'Shapes & Spatial Comparison',
      descriptionBn: 'গোল বৃত্ত, চৌকা চারকোনা, তিনকোনা ত্রিভুজ ও বড়-ছোট তুলনা',
      descriptionEn: 'Circles, squares, triangles, big vs small comparisons',
      icon: '🔺',
      totalLessons: 8,
      completedLessons: 0,
    },
    {
      id: 'u_sc_1',
      subjectId: 'science',
      titleBn: 'আমাদের ফুল, ফল ও গাছপালা',
      titleEn: 'Plants, Flowers & Fruits Around Us',
      descriptionBn: 'শাপলা, কাঁঠাল, আমগাছ ও প্রকৃতির নানা রূপের পরিচিতি',
      descriptionEn: 'National flower, fruits and trees of beautiful Bangladesh',
      icon: '🌺',
      totalLessons: 6,
      completedLessons: 2,
    },
    {
      id: 'u_sc_2',
      subjectId: 'science',
      titleBn: 'পরিষ্কার-পরিচ্ছন্নতা ও স্বাস্থ্যবিধি',
      titleEn: 'Clean Habits & Healthy Living',
      descriptionBn: 'হাত ধোয়া, দাঁত মাজা ও প্রতিদিন পুষ্টিকর খাবার খাওয়া',
      descriptionEn: 'Washing hands, dental care and eating nutritious meals',
      icon: '🧼',
      totalLessons: 6,
      completedLessons: 1,
    },
  ];

  const filteredUnits = selectedSubject === 'all'
    ? units
    : units.filter(u => u.subjectId === selectedSubject);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-gradient-to-r from-sky-400 to-blue-500 rounded-3xl p-6 sm:p-8 text-white shadow-sm border-2 border-sky-300">
        <div className="flex items-center gap-3 mb-2">
          <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-black backdrop-blur-sm">
            {t('nctbAligned')}
          </span>
          <span className="px-3 py-1 rounded-full bg-amber-400 text-amber-950 text-xs font-black">
            {t('foundationalSkill')}
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black">
          {t('learnHeaderTitle')}
        </h1>
        <p className="text-sky-100 font-semibold text-sm sm:text-base mt-1 max-w-xl">
          {t('learnHeaderSubtitle')}
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        <button
          onClick={() => setSelectedSubject('all')}
          className={`px-5 py-2.5 rounded-2xl font-black text-sm whitespace-nowrap transition cursor-pointer ${
            selectedSubject === 'all'
              ? 'bg-amber-400 text-amber-950 shadow-sm border-2 border-amber-300'
              : 'bg-white text-slate-700 hover:bg-slate-100 border-2 border-slate-200'
          }`}
        >
          সব বিষয় (All Subjects)
        </button>
        {mockSubjects.map(sub => (
          <button
            key={sub.id}
            onClick={() => setSelectedSubject(sub.id)}
            className={`px-5 py-2.5 rounded-2xl font-black text-sm whitespace-nowrap transition flex items-center gap-2 cursor-pointer ${
              selectedSubject === sub.id
                ? 'bg-amber-400 text-amber-950 shadow-sm border-2 border-amber-300'
                : 'bg-white text-slate-700 hover:bg-slate-100 border-2 border-slate-200'
            }`}
          >
            <span>{sub.icon}</span>
            <span>{language === 'bn' ? sub.titleBn : sub.titleEn}</span>
          </button>
        ))}
      </div>

      {/* Subject Units Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredUnits.map((unit) => {
          const percent = Math.round((unit.completedLessons / unit.totalLessons) * 100);
          const isComplete = percent === 100;

          return (
            <div
              key={unit.id}
              className="bg-white rounded-3xl p-6 border-2 border-slate-100 shadow-sm hover:shadow-md hover:border-amber-200 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center text-3xl border border-amber-100">
                    {unit.icon}
                  </div>
                  <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                    {formatNumber(unit.completedLessons)}/{formatNumber(unit.totalLessons)} পাঠ
                  </span>
                </div>

                <h3 className="text-xl font-black text-slate-800 mb-1">
                  {language === 'bn' ? unit.titleBn : unit.titleEn}
                </h3>
                <p className="text-sm font-semibold text-slate-500">
                  {language === 'bn' ? unit.descriptionBn : unit.descriptionEn}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
                <div className="flex justify-between items-center text-xs font-bold text-slate-500">
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                    <span>অগ্রগতি</span>
                  </span>
                  <span>{formatNumber(percent)}%</span>
                </div>
                <ProgressBar
                  value={percent}
                  color={unit.subjectId === 'bangla' ? 'emerald' : unit.subjectId === 'english' ? 'sky' : unit.subjectId === 'math' ? 'amber' : 'purple'}
                  height="sm"
                />

                <Button
                  variant={isComplete ? 'secondary' : 'primary'}
                  size="md"
                  fullWidth
                  onClick={() => setActiveLessonModal(unit.titleBn)}
                  icon={isComplete ? <CheckCircle className="w-5 h-5 text-emerald-600" /> : <PlayCircle className="w-5 h-5" />}
                >
                  {isComplete ? 'পুনরায় অনুশীলন করো' : 'শুরু করো'}
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Lesson Demo Modal */}
      {activeLessonModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full text-center border-4 border-amber-300 shadow-2xl space-y-4">
            <div className="w-20 h-20 rounded-3xl bg-amber-100 mx-auto flex items-center justify-center text-5xl">
              🎉
            </div>
            <h3 className="text-2xl font-black text-slate-800">
              {activeLessonModal}
            </h3>
            <p className="text-sm font-semibold text-slate-500">
              শিখন মডিউলটি প্রস্তুত! পরবর্তী ধাপে বর্ণমালা অ্যানিমেশন ও অডিও ভয়েস যুক্ত হবে।
            </p>
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>তুমি এই পাঠের জন্য ৩টি স্টার অর্জন করার সুযোগ পাবে!</span>
            </div>
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={() => setActiveLessonModal(null)}
            >
              দারুণ! ঠিক আছে
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
