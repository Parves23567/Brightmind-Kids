import React, { useState } from 'react';
import type {
  VirtualLesson,
  Subject,
  Chapter,
  CurriculumCategory,
  DifficultyLevel,
  ContentStatus,
  IllustrationPreset,
} from '../../types';
import { VirtualLessonViewer } from '../child/VirtualLessonViewer';
import { Button } from '../common/Button';
import { Eye, Edit3, Save, X, Plus, Trash2, Upload } from 'lucide-react';

interface CmsLessonEditorProps {
  initialLesson: VirtualLesson;
  subjects: Subject[];
  chapters: Chapter[];
  onSave: (lesson: VirtualLesson) => void;
  onCancel: () => void;
}

const ILLUSTRATION_OPTIONS: { value: IllustrationPreset; label: string }[] = [
  { value: 'bangla_vowels', label: 'বাংলা স্বরবর্ণ ডায়াগ্রাম' },
  { value: 'english_phonics', label: 'English Phonics কার্ড' },
  { value: 'math_counting', label: 'গণিত গণনা ও যোগ' },
  { value: 'bangladesh_map', label: 'বাংলাদেশ পতাকা ও প্রতীক' },
  { value: 'science_plant', label: 'উদ্ভিদ ও সূর্যালোক' },
  { value: 'islamic_dua', label: 'ইসলাম শিক্ষা আরবি কার্ড' },
  { value: 'world_globe', label: 'পৃথিবী ও মহাদেশ' },
  { value: 'computer_parts', label: 'কম্পিউটারের অংশ' },
  { value: 'steam_gears', label: 'স্টিম ও অ্যালগরিদম' },
  { value: 'life_saving', label: 'প্রয়োজন ও সঞ্চয়' },
  { value: 'health_plate', label: 'স্বাস্থ্যকর খাবার থালা' },
  { value: 'arts_colors', label: 'রঙ মেশানোর জাদু' },
];

export const CmsLessonEditor: React.FC<CmsLessonEditorProps> = ({
  initialLesson,
  subjects,
  chapters,
  onSave,
  onCancel,
}) => {
  const [form, setForm] = useState<VirtualLesson>(initialLesson);
  const [previewMode, setPreviewMode] = useState(false);

  const subjectChapters = chapters.filter((c) => c.subjectId === form.subjectId);

  const handleSubjectChange = (newSubjectId: string) => {
    const firstChapter = chapters.find((c) => c.subjectId === newSubjectId);
    setForm((prev) => ({
      ...prev,
      subjectId: newSubjectId,
      chapterId: firstChapter ? firstChapter.id : '',
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, customImageUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddDefinition = () => {
    setForm((prev) => ({
      ...prev,
      definitions: [
        ...prev.definitions,
        {
          id: `def_${Date.now()}`,
          termBn: 'নতুন শব্দ/সংজ্ঞা',
          termEn: 'New Term',
          meaningBn: 'সহজ বাংলা অর্থ লিখুন...',
          meaningEn: 'Simple English definition...',
        },
      ],
    }));
  };

  const handleAddExample = () => {
    setForm((prev) => ({
      ...prev,
      examples: [
        ...prev.examples,
        {
          id: `ex_${Date.now()}`,
          titleBn: 'নতুন উদাহরণ',
          titleEn: 'New Example',
          detailBn: 'বাস্তব জীবনের উদাহরণ লিখুন...',
          detailEn: 'Real-life example detail...',
          visualEmoji: '🌟',
        },
      ],
    }));
  };

  const handleAddTryItItem = () => {
    setForm((prev) => ({
      ...prev,
      tryItActivity: {
        ...prev.tryItActivity,
        interactiveItems: [
          ...prev.tryItActivity.interactiveItems,
          {
            id: `try_item_${Date.now()}`,
            labelBn: 'নতুন কার্ড',
            labelEn: 'New Card',
            emoji: '🎯',
            isCorrectMatch: false,
            feedbackBn: 'আবার চেষ্টা করো!',
            feedbackEn: 'Try again!',
          },
        ],
      },
    }));
  };

  const handleAddPracticeExercise = () => {
    setForm((prev) => ({
      ...prev,
      practiceExercises: [
        ...prev.practiceExercises,
        {
          id: `pe_${Date.now()}`,
          questionBn: 'অনুশীলনীর প্রশ্ন লিখুন...',
          questionEn: 'Write practice question...',
          optionsBn: ['বিকল্প ১', 'বিকল্প ২', 'বিকল্প ৩'],
          optionsEn: ['Option 1', 'Option 2', 'Option 3'],
          correctIndex: 0,
          feedbackBn: 'সাবাশ! সঠিক উত্তর!',
          feedbackEn: 'Great job! Correct answer!',
        },
      ],
    }));
  };

  const handleAddQuizQuestion = () => {
    setForm((prev) => ({
      ...prev,
      quizQuestions: [
        ...prev.quizQuestions,
        {
          id: `q_${Date.now()}`,
          subjectId: prev.subjectId,
          lessonId: prev.id,
          type: 'mcq',
          promptBn: 'নতুন কুইজ প্রশ্ন লিখুন...',
          promptEn: 'Enter new quiz question...',
          optionsBn: ['বিকল্প ১', 'বিকল্প ২', 'বিকল্প ৩'],
          optionsEn: ['Option 1', 'Option 2', 'Option 3'],
          correctAnswerIndex: 0,
          hintBn: 'সহজ ইঙ্গিত...',
          hintEn: 'Helpful hint...',
          explanationBn: 'সঠিক উত্তরের ব্যাখ্যা...',
          explanationEn: 'Answer explanation...',
          visualEmoji: '❓',
        },
      ],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="bg-white rounded-3xl border-2 border-amber-300 shadow-lg overflow-hidden">
      {/* Top Toolbar */}
      <div className="p-4 sm:p-5 bg-amber-50 border-b border-amber-200 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-black text-amber-950">
            ভিজ্যুয়াল পাঠ সম্পাদক (Visual Lesson Editor)
          </h3>
          <p className="text-xs font-semibold text-amber-800">
            কোনো কোড না লিখেই ১০-ধাপের সম্পূর্ণ পাঠ, উদাহরণ, অনুশীলনী, কুইজ ও ছবি তৈরি বা সম্পাদনা করুন
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPreviewMode(!previewMode)}
            className={`px-4 py-2 rounded-2xl text-xs font-black flex items-center gap-1.5 border-2 cursor-pointer transition ${
              previewMode
                ? 'bg-sky-500 text-white border-sky-400'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {previewMode ? <Edit3 className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{previewMode ? 'সম্পাদনায় ফিরে যান' : 'লাইভ প্রিভিউ দেখুন'}</span>
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="p-2 rounded-xl bg-white hover:bg-rose-50 text-slate-500 hover:text-rose-600 border border-slate-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {previewMode ? (
        <div className="p-4 sm:p-6 bg-amber-50/30">
          <VirtualLessonViewer lesson={form} />
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-6">
          {/* Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">বিষয় (Subject)</label>
              <select
                value={form.subjectId}
                onChange={(e) => handleSubjectChange(e.target.value)}
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold bg-slate-50"
              >
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.icon} {s.titleBn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">অধ্যায় (Chapter)</label>
              <select
                value={form.chapterId}
                onChange={(e) => setForm({ ...form, chapterId: e.target.value })}
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold bg-slate-50"
              >
                {subjectChapters.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.titleBn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">প্রকাশনা অবস্থা (Status)</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as ContentStatus })}
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold bg-slate-50"
              >
                <option value="published">প্রকাশিত (Published)</option>
                <option value="approved">অনুমোদিত (Approved)</option>
                <option value="under_review">পর্যালোচনাধীন (Under Review)</option>
                <option value="draft">খসড়া (Draft)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">কারিকুলাম বিভাগ</label>
              <select
                value={form.curriculum}
                onChange={(e) => setForm({ ...form, curriculum: e.target.value as CurriculumCategory })}
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold bg-slate-50"
              >
                <option value="nctb_aligned">NCTB-Aligned</option>
                <option value="international">International Supplementary</option>
                <option value="islamic">Islamic Learning</option>
                <option value="modern_skills">Modern Skills</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">কঠিন্যের স্তর (Difficulty)</label>
              <select
                value={form.difficulty}
                onChange={(e) => setForm({ ...form, difficulty: e.target.value as DifficultyLevel })}
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold bg-slate-50"
              >
                <option value="easy">সহজ (Easy)</option>
                <option value="medium">মাঝারি (Medium)</option>
                <option value="challenge">চ্যালেঞ্জ (Challenge)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">পাঠের ধরন (Type)</label>
              <select
                value={form.lessonType}
                onChange={(e) =>
                  setForm({
                    ...form,
                    lessonType: e.target.value as 'lesson' | 'revision' | 'assessment',
                  })
                }
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold bg-slate-50"
              >
                <option value="lesson">মূল পাঠ (Lesson)</option>
                <option value="revision">পুনরালোচনা (Revision)</option>
                <option value="assessment">অধ্যায় মূল্যায়ন (Assessment)</option>
              </select>
            </div>
          </div>

          {/* Titles, Icon, Age & Minutes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2">
              <label className="block text-xs font-black text-slate-600 mb-1">বাংলা শিরোনাম *</label>
              <input
                type="text"
                required
                value={form.titleBn}
                onChange={(e) => setForm({ ...form, titleBn: e.target.value })}
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold"
              />
            </div>
            <div className="lg:col-span-2">
              <label className="block text-xs font-black text-slate-600 mb-1">English Title *</label>
              <input
                type="text"
                required
                value={form.titleEn}
                onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">আইকন (Emoji)</label>
              <input
                type="text"
                value={form.icon}
                onChange={(e) => setForm({ ...form, icon: e.target.value })}
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold text-center"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">বয়সসীমা (Age Range)</label>
              <input
                type="text"
                value={form.ageRange}
                onChange={(e) => setForm({ ...form, ageRange: e.target.value })}
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">শ্রেণি (Class Level)</label>
              <input
                type="text"
                value={form.classLevel}
                onChange={(e) => setForm({ ...form, classLevel: e.target.value })}
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">সময় (মিনিট)</label>
              <input
                type="number"
                min={1}
                value={form.estimatedMinutes}
                onChange={(e) => setForm({ ...form, estimatedMinutes: Number(e.target.value) || 5 })}
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold"
              />
            </div>
          </div>

          {/* 1. Objectives */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">
                ১. আজ আমরা কী শিখব? (প্রতি লাইনে একটি লক্ষ্য)
              </label>
              <textarea
                rows={3}
                value={form.objectivesBn.join('\n')}
                onChange={(e) =>
                  setForm({
                    ...form,
                    objectivesBn: e.target.value.split('\n').filter((s) => s.trim() !== ''),
                  })
                }
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">
                Learning Objectives (English, one per line)
              </label>
              <textarea
                rows={3}
                value={form.objectivesEn.join('\n')}
                onChange={(e) =>
                  setForm({
                    ...form,
                    objectivesEn: e.target.value.split('\n').filter((s) => s.trim() !== ''),
                  })
                }
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-semibold"
              />
            </div>
          </div>

          {/* 2. Explanations */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">
                ২. সহজ ভাষায় মূল আলোচনা (বাংলা) *
              </label>
              <textarea
                rows={4}
                required
                value={form.explanationBn}
                onChange={(e) => setForm({ ...form, explanationBn: e.target.value })}
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">
                Main Explanation (English) *
              </label>
              <textarea
                rows={4}
                required
                value={form.explanationEn}
                onChange={(e) => setForm({ ...form, explanationEn: e.target.value })}
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-semibold"
              />
            </div>
          </div>

          {/* Definitions Manager */}
          <div className="space-y-3 bg-emerald-50/50 p-4 rounded-2xl border border-emerald-200">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black text-emerald-950">
                📌 গুরুত্বপূর্ণ সংজ্ঞা (Definitions: {form.definitions.length})
              </h4>
              <button
                type="button"
                onClick={handleAddDefinition}
                className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-black rounded-xl flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>সংজ্ঞা যোগ করুন</span>
              </button>
            </div>
            {form.definitions.map((def, idx) => (
              <div key={def.id} className="bg-white p-3 rounded-xl border border-emerald-200 grid grid-cols-1 sm:grid-cols-2 gap-2 relative">
                <input
                  type="text"
                  placeholder="শব্দ/পরিভাষা (বাংলা)"
                  value={def.termBn}
                  onChange={(e) => {
                    const next = [...form.definitions];
                    next[idx] = { ...def, termBn: e.target.value };
                    setForm({ ...form, definitions: next });
                  }}
                  className="p-2 rounded-lg border border-slate-200 text-xs font-bold"
                />
                <input
                  type="text"
                  placeholder="Term (English)"
                  value={def.termEn}
                  onChange={(e) => {
                    const next = [...form.definitions];
                    next[idx] = { ...def, termEn: e.target.value };
                    setForm({ ...form, definitions: next });
                  }}
                  className="p-2 rounded-lg border border-slate-200 text-xs font-bold"
                />
                <input
                  type="text"
                  placeholder="অর্থ/সংজ্ঞা (বাংলা)"
                  value={def.meaningBn}
                  onChange={(e) => {
                    const next = [...form.definitions];
                    next[idx] = { ...def, meaningBn: e.target.value };
                    setForm({ ...form, definitions: next });
                  }}
                  className="p-2 rounded-lg border border-slate-200 text-xs font-semibold"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Meaning (English)"
                    value={def.meaningEn}
                    onChange={(e) => {
                      const next = [...form.definitions];
                      next[idx] = { ...def, meaningEn: e.target.value };
                      setForm({ ...form, definitions: next });
                    }}
                    className="flex-1 p-2 rounded-lg border border-slate-200 text-xs font-semibold"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        definitions: prev.definitions.filter((_, i) => i !== idx),
                      }))
                    }
                    className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* 3. Examples Manager */}
          <div className="space-y-3 bg-sky-50/50 p-4 rounded-2xl border border-sky-200">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black text-sky-950">
                ৩. উদাহরণসমূহ (Examples: {form.examples.length})
              </h4>
              <button
                type="button"
                onClick={handleAddExample}
                className="px-3 py-1.5 bg-sky-500 hover:bg-sky-600 text-white text-xs font-black rounded-xl flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>উদাহরণ যোগ করুন</span>
              </button>
            </div>
            {form.examples.map((ex, idx) => (
              <div key={ex.id} className="bg-white p-3 rounded-xl border border-sky-200 grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="উদাহরণের শিরোনাম (বাংলা)"
                  value={ex.titleBn}
                  onChange={(e) => {
                    const next = [...form.examples];
                    next[idx] = { ...ex, titleBn: e.target.value };
                    setForm({ ...form, examples: next });
                  }}
                  className="p-2 rounded-lg border border-slate-200 text-xs font-bold"
                />
                <input
                  type="text"
                  placeholder="Example Title (English)"
                  value={ex.titleEn}
                  onChange={(e) => {
                    const next = [...form.examples];
                    next[idx] = { ...ex, titleEn: e.target.value };
                    setForm({ ...form, examples: next });
                  }}
                  className="p-2 rounded-lg border border-slate-200 text-xs font-bold"
                />
                <input
                  type="text"
                  placeholder="বিস্তারিত উদাহরণ (বাংলা)"
                  value={ex.detailBn}
                  onChange={(e) => {
                    const next = [...form.examples];
                    next[idx] = { ...ex, detailBn: e.target.value };
                    setForm({ ...form, examples: next });
                  }}
                  className="p-2 rounded-lg border border-slate-200 text-xs font-semibold"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Detail (English)"
                    value={ex.detailEn}
                    onChange={(e) => {
                      const next = [...form.examples];
                      next[idx] = { ...ex, detailEn: e.target.value };
                      setForm({ ...form, examples: next });
                    }}
                    className="flex-1 p-2 rounded-lg border border-slate-200 text-xs font-semibold"
                  />
                  <input
                    type="text"
                    placeholder="Emoji"
                    value={ex.visualEmoji || ''}
                    onChange={(e) => {
                      const next = [...form.examples];
                      next[idx] = { ...ex, visualEmoji: e.target.value };
                      setForm({ ...form, examples: next });
                    }}
                    className="w-12 p-2 rounded-lg border border-slate-200 text-center text-sm"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        examples: prev.examples.filter((_, i) => i !== idx),
                      }))
                    }
                    className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* 4. Media: Illustration, Image Upload & Audio Narration */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">বিল্ট-ইন ইলাস্ট্রেশন (SVG Preset)</label>
              <select
                value={form.illustrationPreset}
                onChange={(e) =>
                  setForm({ ...form, illustrationPreset: e.target.value as IllustrationPreset })
                }
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold bg-white"
              >
                {ILLUSTRATION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">
                কাস্টম ছবির URL অথবা আপলোড (Image / Illustration)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="https://... অথবা ছবি আপলোড করুন"
                  value={form.customImageUrl || ''}
                  onChange={(e) => setForm({ ...form, customImageUrl: e.target.value })}
                  className="flex-1 p-2.5 rounded-xl border-2 border-slate-200 text-sm font-semibold bg-white"
                />
                <label className="px-3 py-2 bg-amber-100 hover:bg-amber-200 text-amber-950 rounded-xl border border-amber-300 text-xs font-black flex items-center gap-1 cursor-pointer">
                  <Upload className="w-4 h-4" />
                  <span>আপলোড</span>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              </div>
            </div>
            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">অডিও বর্ণনা (বাংলা Read-Aloud)</label>
              <textarea
                rows={2}
                value={form.audioNarrationBn}
                onChange={(e) => setForm({ ...form, audioNarrationBn: e.target.value })}
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-semibold bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">Audio Narration (English)</label>
              <textarea
                rows={2}
                value={form.audioNarrationEn}
                onChange={(e) => setForm({ ...form, audioNarrationEn: e.target.value })}
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-semibold bg-white"
              />
            </div>
          </div>

          {/* 5. Important Facts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">
                ৫. গুরুত্বপূর্ণ তথ্য (বাংলা, প্রতি লাইনে একটি)
              </label>
              <textarea
                rows={2}
                value={form.importantFactsBn.join('\n')}
                onChange={(e) =>
                  setForm({
                    ...form,
                    importantFactsBn: e.target.value.split('\n').filter((s) => s.trim() !== ''),
                  })
                }
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">
                Important Facts (English, one per line)
              </label>
              <textarea
                rows={2}
                value={form.importantFactsEn.join('\n')}
                onChange={(e) =>
                  setForm({
                    ...form,
                    importantFactsEn: e.target.value.split('\n').filter((s) => s.trim() !== ''),
                  })
                }
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-semibold"
              />
            </div>
          </div>

          {/* Islamic Arabic Content Section */}
          {(form.subjectId === 'islamic' || form.islamicContent) && (
            <div className="bg-teal-50 p-4 rounded-2xl border-2 border-teal-200 space-y-3">
              <h4 className="text-sm font-black text-teal-900">
                🕌 ইসলাম শিক্ষা: বিশুদ্ধ আরবি, বাংলা/ইংরেজি উচ্চারণ, অর্থ ও সূত্র
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Arabic Text"
                  dir="rtl"
                  value={form.islamicContent?.arabicText || ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      islamicContent: {
                        arabicText: e.target.value,
                        pronunciationBn: form.islamicContent?.pronunciationBn || '',
                        pronunciationEn: form.islamicContent?.pronunciationEn || '',
                        meaningBn: form.islamicContent?.meaningBn || '',
                        meaningEn: form.islamicContent?.meaningEn || '',
                        reference: form.islamicContent?.reference || '',
                      },
                    })
                  }
                  className="p-2.5 rounded-xl border border-teal-300 bg-white text-base font-bold"
                />
                <input
                  type="text"
                  placeholder="Reference (e.g. Surah Al-Ikhlas 112:1–4)"
                  value={form.islamicContent?.reference || ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      islamicContent: {
                        arabicText: form.islamicContent?.arabicText || '',
                        pronunciationBn: form.islamicContent?.pronunciationBn || '',
                        pronunciationEn: form.islamicContent?.pronunciationEn || '',
                        meaningBn: form.islamicContent?.meaningBn || '',
                        meaningEn: form.islamicContent?.meaningEn || '',
                        reference: e.target.value,
                      },
                    })
                  }
                  className="p-2.5 rounded-xl border border-teal-300 bg-white text-sm font-bold"
                />
                <input
                  type="text"
                  placeholder="বাংলা উচ্চারণ নির্দেশিকা"
                  value={form.islamicContent?.pronunciationBn || ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      islamicContent: {
                        arabicText: form.islamicContent?.arabicText || '',
                        pronunciationBn: e.target.value,
                        pronunciationEn: form.islamicContent?.pronunciationEn || '',
                        meaningBn: form.islamicContent?.meaningBn || '',
                        meaningEn: form.islamicContent?.meaningEn || '',
                        reference: form.islamicContent?.reference || '',
                      },
                    })
                  }
                  className="p-2.5 rounded-xl border border-teal-300 bg-white text-sm font-bold"
                />
                <input
                  type="text"
                  placeholder="English Transliteration / Pronunciation"
                  value={form.islamicContent?.pronunciationEn || ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      islamicContent: {
                        arabicText: form.islamicContent?.arabicText || '',
                        pronunciationBn: form.islamicContent?.pronunciationBn || '',
                        pronunciationEn: e.target.value,
                        meaningBn: form.islamicContent?.meaningBn || '',
                        meaningEn: form.islamicContent?.meaningEn || '',
                        reference: form.islamicContent?.reference || '',
                      },
                    })
                  }
                  className="p-2.5 rounded-xl border border-teal-300 bg-white text-sm font-bold"
                />
                <input
                  type="text"
                  placeholder="বাংলা অর্থ"
                  value={form.islamicContent?.meaningBn || ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      islamicContent: {
                        arabicText: form.islamicContent?.arabicText || '',
                        pronunciationBn: form.islamicContent?.pronunciationBn || '',
                        pronunciationEn: form.islamicContent?.pronunciationEn || '',
                        meaningBn: e.target.value,
                        meaningEn: form.islamicContent?.meaningEn || '',
                        reference: form.islamicContent?.reference || '',
                      },
                    })
                  }
                  className="p-2.5 rounded-xl border border-teal-300 bg-white text-sm font-bold"
                />
                <input
                  type="text"
                  placeholder="English Meaning"
                  value={form.islamicContent?.meaningEn || ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      islamicContent: {
                        arabicText: form.islamicContent?.arabicText || '',
                        pronunciationBn: form.islamicContent?.pronunciationBn || '',
                        pronunciationEn: form.islamicContent?.pronunciationEn || '',
                        meaningBn: form.islamicContent?.meaningBn || '',
                        meaningEn: e.target.value,
                        reference: form.islamicContent?.reference || '',
                      },
                    })
                  }
                  className="p-2.5 rounded-xl border border-teal-300 bg-white text-sm font-bold"
                />
              </div>
            </div>
          )}

          {/* 6. Try It Activity Manager */}
          <div className="space-y-3 bg-indigo-50/50 p-4 rounded-2xl border border-indigo-200">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black text-indigo-950">
                ৬. নিজে চেষ্টা করি (Interactive Activity)
              </h4>
              <button
                type="button"
                onClick={handleAddTryItItem}
                className="px-3 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-black rounded-xl flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>কার্ড যোগ করুন</span>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="অ্যাক্টিভিটি প্রশ্ন (বাংলা)"
                value={form.tryItActivity.promptBn}
                onChange={(e) =>
                  setForm({
                    ...form,
                    tryItActivity: { ...form.tryItActivity, promptBn: e.target.value },
                  })
                }
                className="p-2 rounded-xl border border-indigo-200 bg-white text-xs font-bold"
              />
              <input
                type="text"
                placeholder="Activity Prompt (English)"
                value={form.tryItActivity.promptEn}
                onChange={(e) =>
                  setForm({
                    ...form,
                    tryItActivity: { ...form.tryItActivity, promptEn: e.target.value },
                  })
                }
                className="p-2 rounded-xl border border-indigo-200 bg-white text-xs font-bold"
              />
            </div>

            {form.tryItActivity.interactiveItems.map((item, idx) => (
              <div key={item.id} className="bg-white p-3 rounded-xl border border-indigo-200 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  placeholder="কার্ড লেখা (বাংলা)"
                  value={item.labelBn}
                  onChange={(e) => {
                    const next = [...form.tryItActivity.interactiveItems];
                    next[idx] = { ...item, labelBn: e.target.value };
                    setForm({ ...form, tryItActivity: { ...form.tryItActivity, interactiveItems: next } });
                  }}
                  className="p-2 rounded-lg border border-slate-200 text-xs font-bold"
                />
                <input
                  type="text"
                  placeholder="ফিডব্যাক (বাংলা)"
                  value={item.feedbackBn}
                  onChange={(e) => {
                    const next = [...form.tryItActivity.interactiveItems];
                    next[idx] = { ...item, feedbackBn: e.target.value };
                    setForm({ ...form, tryItActivity: { ...form.tryItActivity, interactiveItems: next } });
                  }}
                  className="p-2 rounded-lg border border-slate-200 text-xs font-semibold"
                />
                <div className="flex items-center gap-2">
                  <label className="flex items-center gap-1 text-xs font-black text-emerald-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(item.isCorrectMatch)}
                      onChange={(e) => {
                        const next = [...form.tryItActivity.interactiveItems];
                        next[idx] = { ...item, isCorrectMatch: e.target.checked };
                        setForm({ ...form, tryItActivity: { ...form.tryItActivity, interactiveItems: next } });
                      }}
                    />
                    সঠিক উত্তর
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        tryItActivity: {
                          ...form.tryItActivity,
                          interactiveItems: form.tryItActivity.interactiveItems.filter((_, i) => i !== idx),
                        },
                      })
                    }
                    className="ml-auto p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* 7. Practice Exercises Manager */}
          <div className="space-y-3 bg-teal-50/50 p-4 rounded-2xl border border-teal-200">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black text-teal-950">
                ৭. অনুশীলনী প্রশ্ন (Practice Exercises: {form.practiceExercises.length})
              </h4>
              <button
                type="button"
                onClick={handleAddPracticeExercise}
                className="px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-black rounded-xl flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>অনুশীলনী যোগ করুন</span>
              </button>
            </div>
            {form.practiceExercises.map((pe, idx) => (
              <div key={pe.id} className="bg-white p-3 rounded-xl border border-teal-200 space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="অনুশীলনী প্রশ্ন (বাংলা)"
                    value={pe.questionBn}
                    onChange={(e) => {
                      const next = [...form.practiceExercises];
                      next[idx] = { ...pe, questionBn: e.target.value };
                      setForm({ ...form, practiceExercises: next });
                    }}
                    className="flex-1 p-2 rounded-lg border border-slate-200 text-xs font-bold"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        practiceExercises: prev.practiceExercises.filter((_, i) => i !== idx),
                      }))
                    }
                    className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="বিকল্পগুলো কমা দিয়ে (যেমন: ক, খ, গ)"
                    value={pe.optionsBn.join(', ')}
                    onChange={(e) => {
                      const opts = e.target.value.split(',').map((s) => s.trim());
                      const next = [...form.practiceExercises];
                      next[idx] = { ...pe, optionsBn: opts, optionsEn: opts };
                      setForm({ ...form, practiceExercises: next });
                    }}
                    className="p-2 rounded-lg border border-slate-200 text-xs font-bold"
                  />
                  <select
                    value={pe.correctIndex}
                    onChange={(e) => {
                      const next = [...form.practiceExercises];
                      next[idx] = { ...pe, correctIndex: Number(e.target.value) };
                      setForm({ ...form, practiceExercises: next });
                    }}
                    className="p-2 rounded-lg border border-slate-200 text-xs font-bold bg-emerald-50"
                  >
                    {pe.optionsBn.map((opt, oIdx) => (
                      <option key={oIdx} value={oIdx}>
                        সঠিক: {opt || `Option ${oIdx + 1}`}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>

          {/* 8. Quiz Questions Manager */}
          <div className="space-y-3 bg-amber-50/50 p-4 rounded-2xl border border-amber-200">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black text-amber-950">
                ৮. কুইজ ও সঠিক উত্তর (Quiz Questions: {form.quizQuestions.length})
              </h4>
              <button
                type="button"
                onClick={handleAddQuizQuestion}
                className="px-3 py-1.5 bg-amber-400 hover:bg-amber-500 text-amber-950 text-xs font-black rounded-xl flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>নতুন প্রশ্ন যোগ করুন</span>
              </button>
            </div>

            {form.quizQuestions.map((q, qIdx) => (
              <div key={q.id} className="bg-white p-4 rounded-2xl border border-amber-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-amber-800">প্রশ্ন #{qIdx + 1}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        quizQuestions: prev.quizQuestions.filter((_, i) => i !== qIdx),
                      }))
                    }
                    className="text-rose-500 hover:text-rose-700 p-1 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="প্রশ্ন (বাংলা)"
                    value={q.promptBn}
                    onChange={(e) => {
                      const next = [...form.quizQuestions];
                      next[qIdx] = { ...q, promptBn: e.target.value };
                      setForm({ ...form, quizQuestions: next });
                    }}
                    className="p-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                  <input
                    type="text"
                    placeholder="Question (English)"
                    value={q.promptEn}
                    onChange={(e) => {
                      const next = [...form.quizQuestions];
                      next[qIdx] = { ...q, promptEn: e.target.value };
                      setForm({ ...form, quizQuestions: next });
                    }}
                    className="p-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="উত্তরসমূহ কমা দিয়ে (বাংলা)"
                    value={q.optionsBn.join(', ')}
                    onChange={(e) => {
                      const opts = e.target.value.split(',').map((s) => s.trim());
                      const next = [...form.quizQuestions];
                      next[qIdx] = { ...q, optionsBn: opts };
                      setForm({ ...form, quizQuestions: next });
                    }}
                    className="p-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                  <input
                    type="text"
                    placeholder="Options comma-separated (English)"
                    value={q.optionsEn.join(', ')}
                    onChange={(e) => {
                      const opts = e.target.value.split(',').map((s) => s.trim());
                      const next = [...form.quizQuestions];
                      next[qIdx] = { ...q, optionsEn: opts };
                      setForm({ ...form, quizQuestions: next });
                    }}
                    className="p-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <select
                    value={q.correctAnswerIndex}
                    onChange={(e) => {
                      const next = [...form.quizQuestions];
                      next[qIdx] = { ...q, correctAnswerIndex: Number(e.target.value) };
                      setForm({ ...form, quizQuestions: next });
                    }}
                    className="p-2 rounded-xl border border-slate-200 text-xs font-bold bg-emerald-50"
                  >
                    {q.optionsBn.map((opt, oIdx) => (
                      <option key={oIdx} value={oIdx}>
                        সঠিক উত্তর: {opt || `Option ${oIdx + 1}`}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="ইঙ্গিত / হিন্ট (বাংলা)"
                    value={q.hintBn}
                    onChange={(e) => {
                      const next = [...form.quizQuestions];
                      next[qIdx] = { ...q, hintBn: e.target.value };
                      setForm({ ...form, quizQuestions: next });
                    }}
                    className="p-2 rounded-xl border border-slate-200 text-xs font-semibold"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="সঠিক উত্তরের ব্যাখ্যা (বাংলা)"
                    value={q.explanationBn}
                    onChange={(e) => {
                      const next = [...form.quizQuestions];
                      next[qIdx] = { ...q, explanationBn: e.target.value };
                      setForm({ ...form, quizQuestions: next });
                    }}
                    className="p-2 rounded-xl border border-slate-200 text-xs font-semibold"
                  />
                  <input
                    type="text"
                    placeholder="Answer Explanation (English)"
                    value={q.explanationEn}
                    onChange={(e) => {
                      const next = [...form.quizQuestions];
                      next[qIdx] = { ...q, explanationEn: e.target.value };
                      setForm({ ...form, quizQuestions: next });
                    }}
                    className="p-2 rounded-xl border border-slate-200 text-xs font-semibold"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* 10. Summary, Outcomes & References */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">১০. আজকের শেখা (সারাংশ - বাংলা)</label>
              <textarea
                rows={2}
                value={form.summaryBn}
                onChange={(e) => setForm({ ...form, summaryBn: e.target.value })}
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">Today's Summary (English)</label>
              <textarea
                rows={2}
                value={form.summaryEn}
                onChange={(e) => setForm({ ...form, summaryEn: e.target.value })}
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">শিখনফল (বাংলা, প্রতি লাইনে একটি)</label>
              <textarea
                rows={2}
                value={form.learningOutcomesBn.join('\n')}
                onChange={(e) =>
                  setForm({
                    ...form,
                    learningOutcomesBn: e.target.value.split('\n').filter((s) => s.trim() !== ''),
                  })
                }
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">তথ্যসূত্র (References, comma-separated)</label>
              <textarea
                rows={2}
                value={form.references.join(', ')}
                onChange={(e) =>
                  setForm({
                    ...form,
                    references: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                  })
                }
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-semibold"
              />
            </div>
          </div>

          {/* Save & Cancel */}
          <div className="flex gap-3 pt-2 border-t border-slate-100">
            <Button type="button" variant="secondary" size="lg" onClick={onCancel}>
              বাতিল করুন
            </Button>
            <Button type="submit" variant="primary" size="lg" icon={<Save className="w-5 h-5" />}>
              পাঠ সংরক্ষণ ও আপডেট করুন
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};
