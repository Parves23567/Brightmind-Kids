import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Button } from '../common/Button';
import {
  Bot,
  X,
  Send,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';

interface AITutorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  sender: 'ai' | 'child';
  text: string;
}

export const AITutorModal: React.FC<AITutorModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();

  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: 'হ্যালো ছোট্ট বন্ধু! আমি তোমার এআই শিক্ষক বন্ধু। তোমার পড়াশোনার যেকোনো প্রশ্ন আমাকে সহজ ভাষায় জিজ্ঞেস করতে পারো! 🌟',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Suggested quick prompts for 7-year-olds
  const suggestions = [
    'বাংলা স্বরবর্ণ কয়টি?',
    'বৃত্ত এবং ত্রিভুজ কী?',
    'সূর্য কোন দিকে ওঠে?',
    'ইংরেজিতে Ball উচ্চারণ কেমন?',
  ];

  if (!isOpen) return null;

  const handleSend = (questionText: string) => {
    const q = questionText.trim();
    if (!q) return;

    // Add child question
    setMessages((prev) => [...prev, { sender: 'child', text: q }]);
    setInputText('');
    setIsTyping(true);

    // Friendly child-safe answers (Demo mode engine)
    setTimeout(() => {
      let reply = 'দারুণ প্রশ্ন! প্রতিদিন অনুশীলন করলে তুমি আরও অনেক কিছু শিখতে পারবে।';

      if (q.includes('স্বরবর্ণ') || q.includes('কয়টি')) {
        reply = 'বাংলা ভাষায় মোট ১১টি স্বরবর্ণ রয়েছে! যেমন: অ, আ, ই, ঈ, উ, ঊ, ঋ, এ, ঐ, ও, ঔ। 🍎';
      } else if (q.includes('বৃত্ত') || q.includes('ত্রিভুজ') || q.includes('আকৃতি')) {
        reply = 'বৃত্ত হলো গোল যেমন ফুটবল ⚽ বা থালা, আর ত্রিভুজের তিনটি কোণা থাকে যেমন সমোচা বা পিরামিড 🔺!';
      } else if (q.includes('সূর্য')) {
        reply = 'সূর্য প্রতিদিন খুব সুন্দরভাবে পূর্ব দিকে ওঠে 🌅 এবং পশ্চিম দিকে অস্ত যায়!';
      } else if (q.includes('Ball') || q.includes('বল') || q.includes('উচ্চারণ')) {
        reply = 'Ball শব্দের উচ্চারণ হলো "বল" (/bɔːl/)! B দিয়ে শুরু হয়: B is for Ball ⚽!';
      } else {
        reply = `তুমি খুব চমৎকার একটি বিষয় জানতে চেয়েছ! "${q}" সম্পর্কে আমাদের 'শিখি' সেকশনে দারুণ সব ছবি ও মজার পাঠ আছে, এসো একসাথে পড়ি! ✨`;
      }

      setMessages((prev) => [...prev, { sender: 'ai', text: reply }]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-3xl border-4 border-amber-300 shadow-2xl flex flex-col h-[600px] max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-amber-400 to-yellow-300 flex items-center justify-between border-b-2 border-amber-300">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-3xl">
              🤖
            </div>
            <div>
              <h3 className="text-lg font-black text-amber-950 flex items-center gap-1.5">
                <span>{t('aiTutorTitle')}</span>
                <Sparkles className="w-4 h-4 text-amber-600 inline" />
              </h3>
              <span className="text-xs font-bold text-amber-900/80">
                নিরাপদ ও শিশুতোষ সহকারী
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-amber-950 hover:bg-white/40 rounded-full transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Safety Banner */}
        <div className="bg-amber-50 px-4 py-2 border-b border-amber-200 text-[11px] font-bold text-amber-900 flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>{t('aiTutorDisclaimer')}</span>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/50">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-end gap-2 ${
                msg.sender === 'child' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.sender === 'ai' && (
                <div className="w-8 h-8 rounded-xl bg-amber-200 flex items-center justify-center text-lg flex-shrink-0">
                  🤖
                </div>
              )}

              <div
                className={`max-w-[80%] p-3.5 rounded-2xl text-sm font-semibold leading-relaxed shadow-xs ${
                  msg.sender === 'child'
                    ? 'bg-amber-400 text-amber-950 rounded-br-xs'
                    : 'bg-white text-slate-800 border border-slate-200 rounded-bl-xs'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
              <Bot className="w-4 h-4 text-amber-500 animate-spin" />
              <span>এআই শিক্ষক ভাবছেন...</span>
            </div>
          )}
        </div>

        {/* Quick Suggestions */}
        <div className="p-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto no-scrollbar">
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => handleSend(s)}
              className="px-3 py-1 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold rounded-full border border-amber-200 whitespace-nowrap transition cursor-pointer"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Input Field */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(inputText);
          }}
          className="p-3 bg-white border-t border-slate-200 flex gap-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={t('askAiPlaceholder')}
            className="flex-1 px-4 py-2.5 bg-slate-50 border-2 border-slate-200 rounded-2xl text-sm font-semibold focus:outline-none focus:border-amber-400 focus:bg-white transition"
          />
          <Button
            type="submit"
            variant="primary"
            size="md"
            icon={<Send className="w-4 h-4" />}
            disabled={!inputText.trim()}
          >
            পাঠাও
          </Button>
        </form>
      </div>
    </div>
  );
};
