import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { mockCmsLessons, mockSubjects } from '../../data/mockData';
import type { CmsLessonItem, ContentStatus } from '../../types';
import {
  Eye,
  Shield,
  Layers,
} from 'lucide-react';

export const ParentCmsPage: React.FC = () => {
  const { language, formatNumber } = useLanguage();
  const [lessons] = useState<CmsLessonItem[]>(mockCmsLessons);
  const [filterStatus, setFilterStatus] = useState<ContentStatus | 'all'>('all');

  const statusMap = {
    published: { labelBn: 'প্রকাশিত (Published)', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
    approved: { labelBn: 'অনুমোদিত (Approved)', color: 'bg-sky-100 text-sky-800 border-sky-200' },
    under_review: { labelBn: 'পর্যালোচনাধীন (Under Review)', color: 'bg-amber-100 text-amber-800 border-amber-200' },
    draft: { labelBn: 'খসড়া (Draft)', color: 'bg-slate-100 text-slate-800 border-slate-200' },
  };

  const filteredLessons =
    filterStatus === 'all'
      ? lessons
      : lessons.filter((l) => l.status === filterStatus);

  const getSubjectTitle = (id: string) => {
    const s = mockSubjects.find((sub) => sub.id === id);
    return s ? (language === 'bn' ? s.titleBn : s.titleEn) : id;
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-800 flex items-center gap-2">
          <Layers className="w-7 h-7 text-amber-500" />
          <span>সুরক্ষিত কনটেন্ট ম্যানেজমেন্ট (Content CMS)</span>
        </h1>
        <p className="text-sm font-semibold text-slate-500 mt-1">
          পাঠ্যক্রমের বই, অধ্যায় ও পাঠের অনুমোদন ও প্রকাশনা নিয়ন্ত্রণ
        </p>
      </div>

      {/* Safety Reassurance Notice */}
      <div className="bg-sky-50 border-2 border-sky-200 rounded-3xl p-5 flex items-start gap-3.5 text-sky-900">
        <Shield className="w-6 h-6 text-sky-600 flex-shrink-0 mt-0.5" />
        <div className="text-xs font-semibold leading-relaxed">
          <span className="font-black block text-sm mb-0.5">নিরাপদ কনটেন্ট নীতি:</span>
          কেবলমাত্র <strong>'অনুমোদিত (Approved)'</strong> ও <strong>'প্রকাশিত (Published)'</strong> পাঠগুলো শিশুর 'শিখি' অংশে প্রদর্শিত হয়। খসড়া বা পর্যালোচনাধীন কোনো বিষয়বস্তু শিশু মোডে দৃশ্যমান হয় না।
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        <button
          onClick={() => setFilterStatus('all')}
          className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-black transition cursor-pointer ${
            filterStatus === 'all'
              ? 'bg-amber-400 text-amber-950 shadow-sm border-2 border-amber-300'
              : 'bg-white text-slate-600 hover:bg-slate-100 border-2 border-slate-200'
          }`}
        >
          সব পাঠ ({formatNumber(lessons.length)})
        </button>

        {(['published', 'approved', 'under_review', 'draft'] as ContentStatus[]).map((st) => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-black transition cursor-pointer ${
              filterStatus === st
                ? 'bg-amber-400 text-amber-950 shadow-sm border-2 border-amber-300'
                : 'bg-white text-slate-600 hover:bg-slate-100 border-2 border-slate-200'
            }`}
          >
            {statusMap[st].labelBn}
          </button>
        ))}
      </div>

      {/* Content Table / Card List */}
      <div className="bg-white rounded-3xl p-6 border-2 border-slate-100 shadow-sm space-y-4">
        <div className="divide-y divide-slate-100">
          {filteredLessons.map((item) => (
            <div
              key={item.id}
              className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-400">
                    {item.curriculum.toUpperCase()}
                  </span>
                  <span className="text-xs font-black text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full">
                    {getSubjectTitle(item.subjectId)}
                  </span>
                </div>
                <h4 className="text-base font-black text-slate-800">
                  {language === 'bn' ? item.titleBn : item.titleEn}
                </h4>
                <p className="text-xs font-medium text-slate-400">
                  সর্বশেষ আপডেট: {item.updatedAt}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`text-xs font-black px-3 py-1 rounded-full border ${statusMap[item.status].color}`}
                >
                  {statusMap[item.status].labelBn}
                </span>

                <button
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                  title="পাঠটি পূর্বরূপ দেখুন"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
