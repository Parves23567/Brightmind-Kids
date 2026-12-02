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
import { Eye, Edit3, Save, X, Plus, Trash2 } from 'lucide-react';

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
          promptBn: 'নতুন প্রশ্ন লিখুন...',
          promptEn: 'Enter new question...',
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
            কোনো কোড না লিখেই বাংলা/ইংরেজি পাঠ, কুইজ ও ছবি তৈরি বা সম্পাদনা করুন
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

          {/* Titles & Age */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black text-slate-600 mb-1">বাংলা শিরোনাম *</label>
              <input
                type="text"
                required
                value={form.titleBn}
                onChange={(e) => setForm({ ...form, titleBn: e.target.value })}
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold"
              />
            </div>
            <div>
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
          </div>

          {/* Objectives & Explanations */}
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

          {/* Media: Illustration, Custom Image & Audio Narration */}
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
                কাস্টম ছবির URL (ঐচ্ছিক)
              </label>
              <input
                type="url"
                placeholder="https://..."
                value={form.customImageUrl || ''}
                onChange={(e) => setForm({ ...form, customImageUrl: e.target.value })}
                className="w-full p-2.5 rounded-xl border-2 border-slate-200 text-sm font-semibold bg-white"
              />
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

          {/* Islamic Arabic Content Section (for Islamic subject or optional) */}
          {(form.subjectId === 'islamic' || form.islamicContent) && (
            <div className="bg-teal-50 p-4 rounded-2xl border-2 border-teal-200 space-y-3">
              <h4 className="text-sm font-black text-teal-900">
                🕌 ইসলাম শিক্ষা: বিশুদ্ধ আরবি, উচ্চারণ ও সূত্র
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
                  placeholder="Reference (e.g. Surah Al-Ikhlas 112:1)"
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
              </div>
            </div>
          )}

          {/* Quiz Questions Manager */}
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
                    placeholder="উত্তরসমূহ কমা দিয়ে (যেমন: ক, খ, গ)"
                    value={q.optionsBn.join(', ')}
                    onChange={(e) => {
                      const opts = e.target.value.split(',').map((s) => s.trim());
                      const next = [...form.quizQuestions];
                      next[qIdx] = { ...q, optionsBn: opts, optionsEn: opts };
                      setForm({ ...form, quizQuestions: next });
                    }}
                    className="p-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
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
                </div>

                <input
                  type="text"
                  placeholder="সঠিক উত্তরের ব্যাখ্যা (বাংলা)"
                  value={q.explanationBn}
                  onChange={(e) => {
                    const next = [...form.quizQuestions];
                    next[qIdx] = { ...q, explanationBn: e.target.value };
                    setForm({ ...form, quizQuestions: next });
                  }}
                  className="w-full p-2 rounded-xl border border-slate-200 text-xs font-semibold"
                />
              </div>
            ))}
          </div>

          {/* Summary */}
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
