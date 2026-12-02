import React from 'react';
import type { IllustrationPreset } from '../../types';

interface LessonIllustrationProps {
  preset: IllustrationPreset;
  customImageUrl?: string;
  title?: string;
}

export const LessonIllustration: React.FC<LessonIllustrationProps> = ({
  preset,
  customImageUrl,
  title,
}) => {
  if (customImageUrl && customImageUrl.trim()) {
    return (
      <div className="rounded-3xl overflow-hidden border-2 border-amber-200 bg-white p-3 text-center">
        <img
          src={customImageUrl}
          alt={title || 'Lesson illustration'}
          className="max-h-64 mx-auto rounded-2xl object-contain"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className="rounded-3xl border-2 border-amber-200 bg-gradient-to-br from-amber-50/80 via-white to-sky-50/70 p-4 sm:p-6 flex flex-col items-center justify-center">
      {preset === 'bangla_vowels' && (
        <svg viewBox="0 0 420 180" className="w-full max-w-md h-auto" role="img" aria-label="Bangla Vowels Diagram">
          <rect x="8" y="10" width="90" height="150" rx="18" fill="#ECFDF5" stroke="#10B981" strokeWidth="3" />
          <text x="53" y="75" textAnchor="middle" fontSize="42" fontWeight="900" fill="#065F46">অ</text>
          <text x="53" y="112" textAnchor="middle" fontSize="24">🐝</text>
          <text x="53" y="142" textAnchor="middle" fontSize="14" fontWeight="700" fill="#047857">অলি</text>

          <rect x="112" y="10" width="90" height="150" rx="18" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="3" />
          <text x="157" y="75" textAnchor="middle" fontSize="42" fontWeight="900" fill="#92400E">আ</text>
          <text x="157" y="112" textAnchor="middle" fontSize="24">🥭</text>
          <text x="157" y="142" textAnchor="middle" fontSize="14" fontWeight="700" fill="#B45309">আম</text>

          <rect x="216" y="10" width="90" height="150" rx="18" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="3" />
          <text x="261" y="75" textAnchor="middle" fontSize="42" fontWeight="900" fill="#1E40AF">ই</text>
          <text x="261" y="112" textAnchor="middle" fontSize="24">🐟</text>
          <text x="261" y="142" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1D4ED8">ইলিশ</text>

          <rect x="320" y="10" width="90" height="150" rx="18" fill="#FDF2F8" stroke="#EC4899" strokeWidth="3" />
          <text x="365" y="75" textAnchor="middle" fontSize="42" fontWeight="900" fill="#9D174D">ঈ</text>
          <text x="365" y="112" textAnchor="middle" fontSize="24">🦅</text>
          <text x="365" y="142" textAnchor="middle" fontSize="14" fontWeight="700" fill="#BE185D">ঈগল</text>
        </svg>
      )}

      {preset === 'english_phonics' && (
        <svg viewBox="0 0 420 180" className="w-full max-w-md h-auto" role="img" aria-label="English Phonics Diagram">
          <rect x="15" y="15" width="120" height="150" rx="20" fill="#FEF2F2" stroke="#EF4444" strokeWidth="3" />
          <text x="75" y="68" textAnchor="middle" fontSize="38" fontWeight="900" fill="#991B1B">A a</text>
          <text x="75" y="108" textAnchor="middle" fontSize="28">🍎</text>
          <text x="75" y="142" textAnchor="middle" fontSize="14" fontWeight="700" fill="#B91C1C">Apple /æ/</text>

          <rect x="150" y="15" width="120" height="150" rx="20" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="3" />
          <text x="210" y="68" textAnchor="middle" fontSize="38" fontWeight="900" fill="#1E40AF">B b</text>
          <text x="210" y="108" textAnchor="middle" fontSize="28">⚽</text>
          <text x="210" y="142" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1D4ED8">Ball /b/</text>

          <rect x="285" y="15" width="120" height="150" rx="20" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="3" />
          <text x="345" y="68" textAnchor="middle" fontSize="38" fontWeight="900" fill="#92400E">C c</text>
          <text x="345" y="108" textAnchor="middle" fontSize="28">🐱</text>
          <text x="345" y="142" textAnchor="middle" fontSize="14" fontWeight="700" fill="#B45309">Cat /k/</text>
        </svg>
      )}

      {preset === 'math_counting' && (
        <svg viewBox="0 0 420 170" className="w-full max-w-md h-auto" role="img" aria-label="Math Counting & Shapes Diagram">
          <rect x="10" y="15" width="140" height="135" rx="20" fill="#ECFDF5" stroke="#10B981" strokeWidth="3" />
          <text x="80" y="65" textAnchor="middle" fontSize="28">🍎🍎🍎</text>
          <text x="80" y="110" textAnchor="middle" fontSize="28" fontWeight="900" fill="#065F46">৩ (3)</text>

          <text x="172" y="92" textAnchor="middle" fontSize="36" fontWeight="900" fill="#D97706">+</text>

          <rect x="195" y="15" width="100" height="135" rx="20" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="3" />
          <text x="245" y="65" textAnchor="middle" fontSize="28">🍎🍎</text>
          <text x="245" y="110" textAnchor="middle" fontSize="28" fontWeight="900" fill="#92400E">২ (2)</text>

          <text x="315" y="92" textAnchor="middle" fontSize="36" fontWeight="900" fill="#D97706">=</text>

          <circle cx="372" cy="82" r="40" fill="#FDE68A" stroke="#F59E0B" strokeWidth="4" />
          <text x="372" y="94" textAnchor="middle" fontSize="34" fontWeight="900" fill="#78350F">৫</text>
        </svg>
      )}

      {preset === 'bangladesh_map' && (
        <svg viewBox="0 0 420 175" className="w-full max-w-md h-auto" role="img" aria-label="Bangladesh National Flag & Symbols">
          <rect x="25" y="25" width="180" height="110" rx="10" fill="#006A4E" stroke="#064E3B" strokeWidth="3" />
          <circle cx="105" cy="80" r="34" fill="#F42A41" />
          <text x="115" y="160" textAnchor="middle" fontSize="13" fontWeight="800" fill="#065F46">জাতীয় পতাকা (সবুজ ও লাল)</text>

          <rect x="225" y="25" width="175" height="110" rx="18" fill="#FFF1F2" stroke="#FB7185" strokeWidth="3" />
          <text x="270" y="75" textAnchor="middle" fontSize="34">🪷</text>
          <text x="270" y="110" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9F1239">শাপলা</text>
          <text x="350" y="75" textAnchor="middle" fontSize="34">🐦</text>
          <text x="350" y="110" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9F1239">দোয়েল</text>
          <text x="312" y="160" textAnchor="middle" fontSize="13" fontWeight="800" fill="#9F1239">জাতীয় ফুল ও পাখি</text>
        </svg>
      )}

      {preset === 'science_plant' && (
        <svg viewBox="0 0 420 180" className="w-full max-w-md h-auto" role="img" aria-label="Plant Growth Lifecycle">
          <circle cx="65" cy="40" r="24" fill="#FBBF24" />
          <text x="65" y="47" textAnchor="middle" fontSize="22">☀️</text>
          <text x="65" y="80" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B45309">সূর্যের আলো</text>

          <text x="150" y="55" textAnchor="middle" fontSize="26">💧</text>
          <text x="150" y="80" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0284C7">পানি</text>

          <rect x="200" y="125" width="190" height="34" rx="10" fill="#78350F" />
          <text x="295" y="147" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FDE68A">উর্বর মাটি (Soil)</text>

          <path d="M 295 125 L 295 65" stroke="#10B981" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="272" cy="85" rx="22" ry="12" fill="#34D399" transform="rotate(-25 272 85)" />
          <ellipse cx="318" cy="80" rx="22" ry="12" fill="#10B981" transform="rotate(25 318 80)" />
          <text x="295" y="50" textAnchor="middle" fontSize="26">🌺</text>
        </svg>
      )}

      {preset === 'islamic_dua' && (
        <svg viewBox="0 0 420 175" className="w-full max-w-md h-auto" role="img" aria-label="Islamic Learning Card">
          <rect x="20" y="15" width="380" height="145" rx="24" fill="#F0FDFA" stroke="#0D9488" strokeWidth="3" />
          <text x="210" y="65" textAnchor="middle" fontSize="30" fontWeight="700" fill="#115E59" fontFamily="Amiri, serif">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </text>
          <text x="210" y="104" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0F766E">
            বিসমিল্লা-হির রাহমা-নির রাহীম
          </text>
          <text x="210" y="135" textAnchor="middle" fontSize="13" fontWeight="700" fill="#134E4A">
            শুরুতে বিসমিল্লাহ • শেষে আলহামদুলিল্লাহ 🤲
          </text>
        </svg>
      )}

      {preset === 'world_globe' && (
        <svg viewBox="0 0 420 175" className="w-full max-w-md h-auto" role="img" aria-label="World Continents & Oceans">
          <circle cx="110" cy="88" r="64" fill="#38BDF8" stroke="#0284C7" strokeWidth="4" />
          <path d="M 85 55 Q 115 45 140 70 Q 150 95 120 115 Q 95 100 85 55 Z" fill="#4ADE80" />
          <circle cx="122" cy="84" r="6" fill="#EF4444" />
          <text x="110" y="166" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0369A1">এশিয়া (বাংলাদেশ) 🌏</text>

          <rect x="205" y="25" width="195" height="125" rx="20" fill="#EEF2FF" stroke="#6366F1" strokeWidth="3" />
          <text x="302" y="68" textAnchor="middle" fontSize="22" fontWeight="900" fill="#3730A3">৭টি মহাদেশ</text>
          <text x="302" y="102" textAnchor="middle" fontSize="20" fontWeight="900" fill="#0284C7">৫টি মহাসাগর 🌊</text>
          <text x="302" y="132" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4338CA">আমাদের নীল পৃথিবী</text>
        </svg>
      )}

      {preset === 'computer_parts' && (
        <svg viewBox="0 0 420 175" className="w-full max-w-md h-auto" role="img" aria-label="Computer Parts">
          <rect x="30" y="22" width="140" height="90" rx="12" fill="#ECFEFF" stroke="#06B6D4" strokeWidth="4" />
          <text x="100" y="72" textAnchor="middle" fontSize="30">🖥️</text>
          <text x="100" y="134" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0E7490">মনিটর</text>

          <rect x="195" y="22" width="75" height="90" rx="12" fill="#F0F9FF" stroke="#0284C7" strokeWidth="3" />
          <text x="232" y="72" textAnchor="middle" fontSize="28">🧠</text>
          <text x="232" y="134" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0369A1">CPU</text>

          <rect x="295" y="25" width="100" height="45" rx="10" fill="#F8FAFC" stroke="#64748B" strokeWidth="3" />
          <text x="345" y="53" textAnchor="middle" fontSize="12" fontWeight="800" fill="#334155">⌨️ কিবোর্ড</text>

          <rect x="315" y="82" width="60" height="38" rx="16" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
          <text x="345" y="106" textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400E">🖱️ মাউস</text>
        </svg>
      )}

      {preset === 'steam_gears' && (
        <svg viewBox="0 0 420 175" className="w-full max-w-md h-auto" role="img" aria-label="Algorithm Flow">
          <rect x="15" y="50" width="110" height="70" rx="16" fill="#F5F3FF" stroke="#8B5CF6" strokeWidth="3" />
          <text x="70" y="82" textAnchor="middle" fontSize="22">🤖</text>
          <text x="70" y="106" textAnchor="middle" fontSize="12" fontWeight="800" fill="#5B21B6">ধাপ ১: শুরু</text>

          <text x="142" y="92" textAnchor="middle" fontSize="24" fontWeight="900" fill="#7C3AED">➔</text>

          <rect x="160" y="50" width="110" height="70" rx="16" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
          <text x="215" y="82" textAnchor="middle" fontSize="22">⚙️</text>
          <text x="215" y="106" textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400E">ধাপ ২: কাজ</text>

          <text x="287" y="92" textAnchor="middle" fontSize="24" fontWeight="900" fill="#7C3AED">➔</text>

          <rect x="305" y="50" width="100" height="70" rx="16" fill="#ECFDF5" stroke="#10B981" strokeWidth="3" />
          <text x="355" y="82" textAnchor="middle" fontSize="22">🚀</text>
          <text x="355" y="106" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065F46">ধাপ ৩: সফল</text>
        </svg>
      )}

      {preset === 'life_saving' && (
        <svg viewBox="0 0 420 175" className="w-full max-w-md h-auto" role="img" aria-label="Needs vs Wants and Saving">
          <rect x="15" y="20" width="180" height="135" rx="20" fill="#ECFDF5" stroke="#10B981" strokeWidth="3" />
          <text x="105" y="55" textAnchor="middle" fontSize="16" fontWeight="900" fill="#065F46">প্রয়োজন (Needs)</text>
          <text x="105" y="96" textAnchor="middle" fontSize="30">💧 🥗 📚</text>
          <text x="105" y="132" textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857">পানি, খাবার ও বই</text>

          <rect x="225" y="20" width="180" height="135" rx="20" fill="#FFF7ED" stroke="#F97316" strokeWidth="3" />
          <text x="315" y="55" textAnchor="middle" fontSize="16" fontWeight="900" fill="#9A3412">সঞ্চয় (Saving)</text>
          <text x="315" y="96" textAnchor="middle" fontSize="30">🏺 🪙 ✨</text>
          <text x="315" y="132" textAnchor="middle" fontSize="12" fontWeight="700" fill="#C2410C">মাটির ব্যাংকে জমা</text>
        </svg>
      )}

      {preset === 'health_plate' && (
        <svg viewBox="0 0 420 175" className="w-full max-w-md h-auto" role="img" aria-label="Healthy Balanced Plate">
          <circle cx="110" cy="88" r="65" fill="#FFFFFF" stroke="#84CC16" strokeWidth="6" />
          <text x="85" y="75" textAnchor="middle" fontSize="26">🥦</text>
          <text x="135" y="75" textAnchor="middle" fontSize="26">🍎</text>
          <text x="85" y="115" textAnchor="middle" fontSize="26">🍚</text>
          <text x="135" y="115" textAnchor="middle" fontSize="26">🥚</text>

          <rect x="200" y="25" width="200" height="125" rx="20" fill="#F7FEE7" stroke="#65A30D" strokeWidth="3" />
          <text x="300" y="65" textAnchor="middle" fontSize="17" fontWeight="900" fill="#3F6212">সুষম খাবার ও পরিচ্ছন্নতা</text>
          <text x="300" y="96" textAnchor="middle" fontSize="13" fontWeight="700" fill="#4D7C0F">🧼 ২০ সেকেন্ড হাত ধোয়া</text>
          <text x="300" y="124" textAnchor="middle" fontSize="13" fontWeight="700" fill="#4D7C0F">🦷 দিনে ২ বার দাঁত মাজা</text>
        </svg>
      )}

      {preset === 'arts_colors' && (
        <svg viewBox="0 0 420 175" className="w-full max-w-md h-auto" role="img" aria-label="Color Mixing Magic">
          <circle cx="65" cy="85" r="35" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          <text x="65" y="90" textAnchor="middle" fontSize="14" fontWeight="900" fill="#713F12">হলুদ</text>

          <text x="120" y="92" textAnchor="middle" fontSize="28" fontWeight="900" fill="#334155">+</text>

          <circle cx="175" cy="85" r="35" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3" />
          <text x="175" y="90" textAnchor="middle" fontSize="14" fontWeight="900" fill="#FFFFFF">নীল</text>

          <text x="232" y="92" textAnchor="middle" fontSize="28" fontWeight="900" fill="#334155">=</text>

          <circle cx="315" cy="85" r="46" fill="#22C55E" stroke="#15803D" strokeWidth="4" />
          <text x="315" y="90" textAnchor="middle" fontSize="18" fontWeight="900" fill="#FFFFFF">সবুজ 🌿</text>
        </svg>
      )}
    </div>
  );
};
