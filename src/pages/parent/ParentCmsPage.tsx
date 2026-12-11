import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { useCurriculum } from '../../hooks/useCurriculum';
import type {
  VirtualLesson,
  Subject,
  Chapter,
  ContentStatus,
  CurriculumCategory,
} from '../../types';
import { CmsLessonEditor } from '../../components/parent/CmsLessonEditor';
import { Button } from '../../components/common/Button';
import {
  Layers,
  Plus,
  Edit3,
  ArrowUp,
  ArrowDown,
  Trash2,
  Shield,
  BookOpen,
  FolderPlus,
  RotateCcw,
  CheckCircle2,
  Globe,
  Save,
  Download,
} from 'lucide-react';

export const ParentCmsPage: React.FC = () => {
  const { language, formatNumber } = useLanguage();
  const {
    subjects,
    chapters,
    lessons,
    addSubject,
    updateSubject,
    toggleSubjectStatus,
    addChapter,
    updateChapter,
    reorderChapter,
    toggleChapterStatus,
    addLesson,
    updateLesson,
    deleteLesson,
    reorderLesson,
    toggleLessonStatus,
    resetToFactoryDefaults,
  } = useCurriculum();

  const [activeTab, setActiveTab] = useState<'lessons' | 'chapters' | 'subjects'>('lessons');
  const [filterSubject, setFilterSubject] = useState<string>('all');
  const [editingLesson, setEditingLesson] = useState<VirtualLesson | null>(null);
  const [isCreatingNewLesson, setIsCreatingNewLesson] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [editingChapter, setEditingChapter] = useState<Chapter | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Quick Add Subject state
  const [newSubBn, setNewSubBn] = useState('');
  const [newSubEn, setNewSubEn] = useState('');
  const [newSubIcon, setNewSubIcon] = useState('📘');
  const [newSubCat, setNewSubCat] = useState<CurriculumCategory>('nctb_aligned');

  // Quick Add Chapter state
  const [newChapSubId, setNewChapSubId] = useState(subjects[0]?.id || 'bangla');
  const [newChapBn, setNewChapBn] = useState('');
  const [newChapEn, setNewChapEn] = useState('');
  const [newChapDescBn, setNewChapDescBn] = useState('');

  const notify = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 3500);
  };

  const handleExportCurriculumJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      subjects,
      chapters,
      lessons,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `brightmind-virtual-curriculum-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('সম্পূর্ণ ভার্চুয়াল কারিকুলাম ব্যাকআপ (JSON) ডাউনলোড হয়েছে!');
  };

  const createBlankLesson = (): VirtualLesson => {
    const firstSub = filterSubject !== 'all' ? filterSubject : subjects[0]?.id || 'bangla';
    const firstChap = chapters.find((c) => c.subjectId === firstSub)?.id || chapters[0]?.id || '';
    return {
      id: `lesson_custom_${Date.now()}`,
      subjectId: firstSub,
      chapterId: firstChap,
      order: lessons.length + 1,
      lessonType: 'lesson',
      titleBn: 'নতুন ভার্চুয়াল পাঠ',
      titleEn: 'New Virtual Lesson',
      ageRange: '7-8',
      classLevel: 'Class 1',
      difficulty: 'easy',
      curriculum: 'nctb_aligned',
      status: 'published',
      estimatedMinutes: 5,
      icon: '📖',
      illustrationPreset: 'bangla_vowels',
      audioNarrationBn: 'এই পাঠে স্বাগতম!',
      audioNarrationEn: 'Welcome to this lesson!',
      references: ['BrightMind Virtual School CMS'],
      objectivesBn: ['নতুন বিষয়টি সহজভাবে বোঝা'],
      objectivesEn: ['Understand the topic easily'],
      explanationBn: 'এখানে শিশুদের উপযোগী সহজ বাংলা ব্যাখ্যা লিখুন।',
      explanationEn: 'Write a simple explanation for 7-8 year olds here.',
      definitions: [],
      examples: [
        {
          id: `ex_${Date.now()}`,
          titleBn: 'প্রথম উদাহরণ',
          titleEn: 'First Example',
          detailBn: 'সহজ উদাহরণের বিবরণ লিখুন।',
          detailEn: 'Describe an everyday example.',
          visualEmoji: '✨',
        },
      ],
      importantFactsBn: ['গুরুত্বপূর্ণ তথ্য লিখুন।'],
      importantFactsEn: ['Write an important fact.'],
      tryItActivity: {
        id: `try_${Date.now()}`,
        promptBn: 'নিচের সঠিক উত্তরটি ট্যাপ করো!',
        promptEn: 'Tap the correct answer!',
        instructionBn: 'একটি কার্ড বেছে নাও।',
        instructionEn: 'Pick one card.',
        interactiveItems: [
          {
            id: 'opt_1',
            labelBn: 'সঠিক বিকল্প',
            labelEn: 'Correct Choice',
            emoji: '🌟',
            isCorrectMatch: true,
            feedbackBn: 'সাবাশ! একদম সঠিক!',
            feedbackEn: 'Great job!',
          },
          {
            id: 'opt_2',
            labelBn: 'অন্য বিকল্প',
            labelEn: 'Other Choice',
            emoji: '🎈',
            isCorrectMatch: false,
            feedbackBn: 'আবার চেষ্টা করো!',
            feedbackEn: 'Try again!',
          },
        ],
      },
      practiceExercises: [
        {
          id: `pe_${Date.now()}`,
          questionBn: 'অনুশীলনী প্রশ্ন লিখুন',
          questionEn: 'Write practice question',
          optionsBn: ['উত্তর ১', 'উত্তর ২'],
          optionsEn: ['Answer 1', 'Answer 2'],
          correctIndex: 0,
          feedbackBn: 'সঠিক উত্তর!',
          feedbackEn: 'Correct!',
        },
      ],
      quizQuestions: [
        {
          id: `q_${Date.now()}`,
          subjectId: firstSub,
          type: 'mcq',
          promptBn: 'প্রথম কুইজ প্রশ্ন লিখুন',
          promptEn: 'Write first quiz question',
          optionsBn: ['সঠিক উত্তর', 'ভুল উত্তর'],
          optionsEn: ['Right answer', 'Wrong answer'],
          correctAnswerIndex: 0,
          hintBn: 'সহায়ক ইঙ্গিত লিখুন',
          hintEn: 'Helpful hint',
          explanationBn: 'সঠিক উত্তরের ব্যাখ্যা',
          explanationEn: 'Explanation of the correct answer',
          visualEmoji: '📝',
        },
      ],
      summaryBn: 'আজকের পাঠের মূল সারাংশ।',
      summaryEn: 'Summary of today’s learning.',
      learningOutcomesBn: ['নতুন দক্ষতা অর্জন'],
      learningOutcomesEn: ['Achieved new skill'],
    };
  };

  const handleSaveLesson = (saved: VirtualLesson) => {
    if (isCreatingNewLesson) {
      addLesson(saved);
      notify('নতুন পাঠটি সফলভাবে ভার্চুয়াল ডাটাবেজে যোগ ও প্রকাশিত হয়েছে!');
    } else {
      updateLesson(saved);
      notify('পাঠের তথ্য সফলভাবে আপডেট করা হয়েছে!');
    }
    setEditingLesson(null);
    setIsCreatingNewLesson(false);
  };

  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubBn.trim() || !newSubEn.trim()) return;
    const id = `sub_${Date.now()}`;
    const newSub: Subject = {
      id,
      order: subjects.length + 1,
      curriculum: newSubCat,
      titleBn: newSubBn.trim(),
      titleEn: newSubEn.trim(),
      subtitleBn: 'ভার্চুয়াল শিখন বিষয়',
      subtitleEn: 'Virtual learning subject',
      introductionBn: `${newSubBn.trim()} বিষয়ে স্বাগতম!`,
      introductionEn: `Welcome to ${newSubEn.trim()}!`,
      descriptionBn: newSubBn.trim(),
      descriptionEn: newSubEn.trim(),
      color: 'amber',
      bgColor: 'bg-amber-50 hover:bg-amber-100/70',
      borderColor: 'border-amber-200',
      textColor: 'text-amber-800',
      accentBg: 'bg-amber-500',
      icon: newSubIcon || '📘',
      ageRange: '7-8',
      classLevel: 'Class 1',
      status: 'published',
    };
    addSubject(newSub);
    setNewSubBn('');
    setNewSubEn('');
    notify('নতুন বিষয় তৈরি করা হয়েছে!');
  };

  const handleAddChapter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChapBn.trim()) return;
    const subChapters = chapters.filter((c) => c.subjectId === newChapSubId);
    const parentSub = subjects.find((s) => s.id === newChapSubId);
    const newChap: Chapter = {
      id: `ch_${Date.now()}`,
      subjectId: newChapSubId,
      chapterNumber: subChapters.length + 1,
      titleBn: newChapBn.trim(),
      titleEn: newChapEn.trim() || newChapBn.trim(),
      descriptionBn: newChapDescBn.trim() || 'নতুন ভার্চুয়াল অধ্যায়',
      descriptionEn: 'New virtual chapter',
      learningOutcomesBn: ['অধ্যায়ের মূল দক্ষতা অর্জন'],
      learningOutcomesEn: ['Master chapter objectives'],
      curriculum: parentSub?.curriculum || 'nctb_aligned',
      status: 'published',
    };
    addChapter(newChap);
    setNewChapBn('');
    setNewChapEn('');
    setNewChapDescBn('');
    notify('নতুন অধ্যায় সফলভাবে যুক্ত হয়েছে!');
  };

  const statusBadge = (status: ContentStatus) => {
    const map: Record<ContentStatus, { label: string; cls: string }> = {
      published: { label: 'প্রকাশিত', cls: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
      approved: { label: 'অনুমোদিত', cls: 'bg-sky-100 text-sky-800 border-sky-200' },
      under_review: { label: 'পর্যালোচনাধীন', cls: 'bg-amber-100 text-amber-800 border-amber-200' },
      draft: { label: 'খসড়া (অপ্রকাশিত)', cls: 'bg-slate-100 text-slate-700 border-slate-200' },
    };
    const info = map[status];
    return (
      <span className={`text-[11px] font-black px-2.5 py-0.5 rounded-full border ${info.cls}`}>
        {info.label}
      </span>
    );
  };

  if (editingLesson) {
    return (
      <CmsLessonEditor
        initialLesson={editingLesson}
        subjects={subjects}
        chapters={chapters}
        onSave={handleSaveLesson}
        onCancel={() => {
          setEditingLesson(null);
          setIsCreatingNewLesson(false);
        }}
      />
    );
  }

  const visibleLessons =
    filterSubject === 'all'
      ? lessons
      : lessons.filter((l) => l.subjectId === filterSubject);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-800 flex items-center gap-2">
            <Layers className="w-7 h-7 text-amber-500" />
            <span>ভার্চুয়াল কারিকুলাম CMS (কোনো কোড ছাড়াই কনটেন্ট পরিচালনা)</span>
          </h1>
          <p className="text-sm font-semibold text-slate-500 mt-1">
            এখান থেকেই সরাসরি নতুন বিষয়, অধ্যায়, পাঠ, ছবি, অডিও, অনুশীলনী ও কুইজ তৈরি, সম্পাদনা ও প্রকাশ করুন
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="primary"
            size="md"
            onClick={() => {
              setIsCreatingNewLesson(true);
              setEditingLesson(createBlankLesson());
            }}
            icon={<Plus className="w-4 h-4" />}
          >
            নতুন পাঠ তৈরি করুন
          </Button>
          <button
            onClick={handleExportCurriculumJson}
            className="p-2.5 rounded-2xl bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 cursor-pointer flex items-center gap-1.5 text-xs font-black"
            title="কারিকুলাম ডাটাবেজ ব্যাকআপ (JSON)"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">ব্যাকআপ</span>
          </button>
          <button
            onClick={() => {
              resetToFactoryDefaults();
              notify('ডিফল্ট ১২টি বিষয়ের কারিকুলাম রিসেট করা হয়েছে!');
            }}
            className="p-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200 cursor-pointer"
            title="ডিফল্ট কারিকুলাম রিসেট"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Status Toast */}
      {statusMessage && (
        <div className="p-4 bg-emerald-100 border-2 border-emerald-300 rounded-2xl text-emerald-900 font-black text-sm flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Zero-PDF Virtual Policy Banner */}
      <div className="bg-sky-50 border-2 border-sky-200 rounded-3xl p-5 flex items-start gap-3 text-sky-900">
        <Shield className="w-6 h-6 text-sky-600 flex-shrink-0 mt-0.5" />
        <div className="text-xs font-semibold leading-relaxed">
          <span className="font-black block text-sm mb-0.5">১০০% ভার্চুয়াল স্কুল ডাটাবেজ:</span>
          এখানে তৈরি বা প্রকাশিত প্রতিটি বিষয়, অধ্যায় ও পাঠ তাৎক্ষণিকভাবে শিশু মোডের "শিখি" অংশে যুক্ত হয়। কোনো বই বা পিডিএফ ডাউনলোডের প্রয়োজন নেই।
        </div>
      </div>

      {/* CMS Management Tabs */}
      <div className="flex gap-2 overflow-x-auto border-b border-slate-200 pb-3 no-scrollbar">
        <button
          onClick={() => setActiveTab('lessons')}
          className={`px-5 py-2.5 rounded-2xl font-black text-sm whitespace-nowrap cursor-pointer transition flex items-center gap-2 ${
            activeTab === 'lessons'
              ? 'bg-amber-400 text-amber-950 border-2 border-amber-300 shadow-xs'
              : 'bg-white text-slate-600 border-2 border-slate-200'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>পাঠসমূহ ({formatNumber(lessons.length)})</span>
        </button>

        <button
          onClick={() => setActiveTab('chapters')}
          className={`px-5 py-2.5 rounded-2xl font-black text-sm whitespace-nowrap cursor-pointer transition flex items-center gap-2 ${
            activeTab === 'chapters'
              ? 'bg-amber-400 text-amber-950 border-2 border-amber-300 shadow-xs'
              : 'bg-white text-slate-600 border-2 border-slate-200'
          }`}
        >
          <FolderPlus className="w-4 h-4" />
          <span>অধ্যায়সমূহ ({formatNumber(chapters.length)})</span>
        </button>

        <button
          onClick={() => setActiveTab('subjects')}
          className={`px-5 py-2.5 rounded-2xl font-black text-sm whitespace-nowrap cursor-pointer transition flex items-center gap-2 ${
            activeTab === 'subjects'
              ? 'bg-amber-400 text-amber-950 border-2 border-amber-300 shadow-xs'
              : 'bg-white text-slate-600 border-2 border-slate-200'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>১২টি বিষয় ও নতুন বিষয় ({formatNumber(subjects.length)})</span>
        </button>
      </div>

      {/* TAB 1: LESSONS */}
      {activeTab === 'lessons' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-black text-slate-500">বিষয় ফিল্টার:</span>
            <select
              value={filterSubject}
              onChange={(e) => setFilterSubject(e.target.value)}
              className="px-3 py-2 rounded-xl border-2 border-slate-200 text-xs font-bold bg-white"
            >
              <option value="all">সব বিষয় ({formatNumber(lessons.length)} টি পাঠ)</option>
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.icon} {s.titleBn}
                </option>
              ))}
            </select>
          </div>

          <div className="bg-white rounded-3xl p-5 border-2 border-slate-100 shadow-sm divide-y divide-slate-100">
            {visibleLessons.map((lesson) => {
              const sub = subjects.find((s) => s.id === lesson.subjectId);
              const isPublished = lesson.status === 'published';

              return (
                <div
                  key={lesson.id}
                  className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-3xl">{lesson.icon}</span>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-black text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full">
                          {sub ? (language === 'bn' ? sub.titleBn : sub.titleEn) : lesson.subjectId}
                        </span>
                        {statusBadge(lesson.status)}
                        <span className="text-[11px] font-bold text-slate-400">
                          {lesson.difficulty.toUpperCase()} • কুইজ: {formatNumber(lesson.quizQuestions.length)}টি
                        </span>
                      </div>
                      <h4 className="text-base font-black text-slate-800">
                        {lesson.titleBn}
                      </h4>
                      <p className="text-xs font-medium text-slate-400">{lesson.titleEn}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => reorderLesson(lesson.id, 'up')}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
                      title="উপরে নিন"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => reorderLesson(lesson.id, 'down')}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
                      title="নিচে নিন"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() =>
                        toggleLessonStatus(lesson.id, isPublished ? 'draft' : 'published')
                      }
                      className={`px-3 py-1.5 rounded-xl text-xs font-black border cursor-pointer ${
                        isPublished
                          ? 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-amber-50'
                          : 'bg-emerald-500 text-white border-emerald-400'
                      }`}
                    >
                      {isPublished ? 'অপ্রকাশিত করুন' : 'প্রকাশ করুন'}
                    </button>

                    <button
                      onClick={() => {
                        setIsCreatingNewLesson(false);
                        setEditingLesson(lesson);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 text-xs font-black flex items-center gap-1 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>সম্পাদনা ও প্রিভিউ</span>
                    </button>

                    <button
                      onClick={() => {
                        deleteLesson(lesson.id);
                        notify('পাঠটি মুছে ফেলা হয়েছে।');
                      }}
                      className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 cursor-pointer"
                      title="মুছুন"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: CHAPTERS */}
      {activeTab === 'chapters' && (
        <div className="space-y-6">
          {/* Edit Existing Chapter Modal/Inline Card */}
          {editingChapter && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateChapter(editingChapter);
                setEditingChapter(null);
                notify('অধ্যায়ের তথ্য সফলভাবে আপডেট করা হয়েছে!');
              }}
              className="bg-sky-50 rounded-3xl p-6 border-2 border-sky-300 space-y-3"
            >
              <h4 className="text-sm font-black text-sky-950">অধ্যায় সম্পাদনা করুন</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={editingChapter.titleBn}
                  onChange={(e) => setEditingChapter({ ...editingChapter, titleBn: e.target.value })}
                  className="p-2.5 rounded-xl border border-sky-200 bg-white text-sm font-bold"
                  placeholder="অধ্যায়ের বাংলা শিরোনাম"
                />
                <input
                  type="text"
                  required
                  value={editingChapter.titleEn}
                  onChange={(e) => setEditingChapter({ ...editingChapter, titleEn: e.target.value })}
                  className="p-2.5 rounded-xl border border-sky-200 bg-white text-sm font-bold"
                  placeholder="English Chapter Title"
                />
                <input
                  type="text"
                  value={editingChapter.descriptionBn}
                  onChange={(e) => setEditingChapter({ ...editingChapter, descriptionBn: e.target.value })}
                  className="p-2.5 rounded-xl border border-sky-200 bg-white text-sm font-semibold"
                  placeholder="বিবরণ (বাংলা)"
                />
                <input
                  type="text"
                  value={editingChapter.descriptionEn}
                  onChange={(e) => setEditingChapter({ ...editingChapter, descriptionEn: e.target.value })}
                  className="p-2.5 rounded-xl border border-sky-200 bg-white text-sm font-semibold"
                  placeholder="Description (English)"
                />
              </div>
              <div className="flex gap-2">
                <Button type="button" variant="secondary" size="sm" onClick={() => setEditingChapter(null)}>
                  বাতিল
                </Button>
                <Button type="submit" variant="primary" size="sm" icon={<Save className="w-4 h-4" />}>
                  সংরক্ষণ
                </Button>
              </div>
            </form>
          )}

          {/* Add New Chapter Form */}
          <form
            onSubmit={handleAddChapter}
            className="bg-white rounded-3xl p-6 border-2 border-amber-200 shadow-xs space-y-4"
          >
            <h3 className="text-base font-black text-slate-800 flex items-center gap-2">
              <Plus className="w-5 h-5 text-amber-500" />
              <span>নতুন অধ্যায় যোগ করুন</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <select
                value={newChapSubId}
                onChange={(e) => setNewChapSubId(e.target.value)}
                className="p-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold bg-slate-50"
              >
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.icon} {s.titleBn}
                  </option>
                ))}
              </select>
              <input
                type="text"
                required
                placeholder="অধ্যায়ের বাংলা শিরোনাম *"
                value={newChapBn}
                onChange={(e) => setNewChapBn(e.target.value)}
                className="p-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold"
              />
              <input
                type="text"
                placeholder="English Chapter Title"
                value={newChapEn}
                onChange={(e) => setNewChapEn(e.target.value)}
                className="p-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold"
              />
              <Button type="submit" variant="primary" size="md">
                অধ্যায় যোগ করুন
              </Button>
            </div>
            <input
              type="text"
              placeholder="অধ্যায়ের সংক্ষিপ্ত বিবরণ (বাংলায়)..."
              value={newChapDescBn}
              onChange={(e) => setNewChapDescBn(e.target.value)}
              className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-semibold"
            />
          </form>

          {/* Chapters List */}
          <div className="bg-white rounded-3xl p-5 border-2 border-slate-100 shadow-sm divide-y divide-slate-100">
            {chapters.map((chap) => {
              const sub = subjects.find((s) => s.id === chap.subjectId);
              const isPub = chap.status === 'published';
              return (
                <div
                  key={chap.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full">
                        {sub?.icon} {sub?.titleBn}
                      </span>
                      {statusBadge(chap.status)}
                    </div>
                    <h4 className="text-base font-black text-slate-800 mt-1">{chap.titleBn}</h4>
                    <p className="text-xs font-semibold text-slate-500">{chap.descriptionBn}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => reorderChapter(chap.id, 'up')}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 cursor-pointer"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => reorderChapter(chap.id, 'down')}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 cursor-pointer"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setEditingChapter(chap)}
                      className="px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 text-xs font-black cursor-pointer flex items-center gap-1"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>সম্পাদনা</span>
                    </button>
                    <button
                      onClick={() => toggleChapterStatus(chap.id, isPub ? 'draft' : 'published')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-black border cursor-pointer ${
                        isPub ? 'bg-slate-100 text-slate-700' : 'bg-emerald-500 text-white'
                      }`}
                    >
                      {isPub ? 'অপ্রকাশিত' : 'প্রকাশ করুন'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: SUBJECTS */}
      {activeTab === 'subjects' && (
        <div className="space-y-6">
          {/* Edit Existing Subject Card */}
          {editingSubject && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateSubject(editingSubject);
                setEditingSubject(null);
                notify('বিষয়ের তথ্য সফলভাবে আপডেট করা হয়েছে!');
              }}
              className="bg-sky-50 rounded-3xl p-6 border-2 border-sky-300 space-y-3"
            >
              <h4 className="text-sm font-black text-sky-950">বিষয় সম্পাদনা করুন ({editingSubject.titleBn})</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  value={editingSubject.titleBn}
                  onChange={(e) => setEditingSubject({ ...editingSubject, titleBn: e.target.value })}
                  className="p-2.5 rounded-xl border border-sky-200 bg-white text-sm font-bold"
                  placeholder="বাংলা নাম"
                />
                <input
                  type="text"
                  required
                  value={editingSubject.titleEn}
                  onChange={(e) => setEditingSubject({ ...editingSubject, titleEn: e.target.value })}
                  className="p-2.5 rounded-xl border border-sky-200 bg-white text-sm font-bold"
                  placeholder="English Name"
                />
                <input
                  type="text"
                  value={editingSubject.icon}
                  onChange={(e) => setEditingSubject({ ...editingSubject, icon: e.target.value })}
                  className="p-2.5 rounded-xl border border-sky-200 bg-white text-sm font-bold text-center"
                  placeholder="Emoji Icon"
                />
              </div>
              <textarea
                rows={2}
                value={editingSubject.introductionBn}
                onChange={(e) => setEditingSubject({ ...editingSubject, introductionBn: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-sky-200 bg-white text-sm font-semibold"
                placeholder="বিষয়ের পরিচিতি (বাংলা)"
              />
              <textarea
                rows={2}
                value={editingSubject.introductionEn}
                onChange={(e) => setEditingSubject({ ...editingSubject, introductionEn: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-sky-200 bg-white text-sm font-semibold"
                placeholder="Subject Introduction (English)"
              />
              <div className="flex gap-2">
                <Button type="button" variant="secondary" size="sm" onClick={() => setEditingSubject(null)}>
                  বাতিল
                </Button>
                <Button type="submit" variant="primary" size="sm" icon={<Save className="w-4 h-4" />}>
                  সংরক্ষণ
                </Button>
              </div>
            </form>
          )}

          <form
            onSubmit={handleAddSubject}
            className="bg-white rounded-3xl p-6 border-2 border-amber-200 shadow-xs space-y-4"
          >
            <h3 className="text-base font-black text-slate-800 flex items-center gap-2">
              <Plus className="w-5 h-5 text-amber-500" />
              <span>নতুন বিষয় যোগ করুন (Add Subject)</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <input
                type="text"
                required
                placeholder="বাংলা নাম *"
                value={newSubBn}
                onChange={(e) => setNewSubBn(e.target.value)}
                className="p-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold"
              />
              <input
                type="text"
                required
                placeholder="English Name *"
                value={newSubEn}
                onChange={(e) => setNewSubEn(e.target.value)}
                className="p-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold"
              />
              <input
                type="text"
                placeholder="আইকন (যেমন: 📘)"
                value={newSubIcon}
                onChange={(e) => setNewSubIcon(e.target.value)}
                className="p-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold text-center"
              />
              <select
                value={newSubCat}
                onChange={(e) => setNewSubCat(e.target.value as CurriculumCategory)}
                className="p-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold bg-slate-50"
              >
                <option value="nctb_aligned">NCTB-Aligned</option>
                <option value="international">International</option>
                <option value="islamic">Islamic Studies</option>
                <option value="modern_skills">Modern Skills</option>
              </select>
              <Button type="submit" variant="primary" size="md">
                বিষয় তৈরি করুন
              </Button>
            </div>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {subjects.map((sub) => {
              const isPub = sub.status === 'published';
              return (
                <div
                  key={sub.id}
                  className="bg-white rounded-3xl p-5 border-2 border-slate-100 shadow-xs flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{sub.icon}</span>
                      <div>
                        <h4 className="text-base font-black text-slate-800">{sub.titleBn}</h4>
                        <span className="text-xs font-semibold text-slate-400">{sub.titleEn}</span>
                      </div>
                    </div>
                    {statusBadge(sub.status)}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingSubject(sub)}
                      className="px-3 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 text-xs font-black cursor-pointer flex items-center gap-1"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>সম্পাদনা</span>
                    </button>
                    <button
                      onClick={() => toggleSubjectStatus(sub.id, isPub ? 'draft' : 'published')}
                      className={`flex-1 py-2 rounded-xl text-xs font-black border cursor-pointer ${
                        isPub
                          ? 'bg-slate-100 text-slate-700 border-slate-200'
                          : 'bg-emerald-500 text-white border-emerald-400'
                      }`}
                    >
                      {isPub ? 'শিশু মোড থেকে লুকান' : 'প্রকাশ করুন'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
