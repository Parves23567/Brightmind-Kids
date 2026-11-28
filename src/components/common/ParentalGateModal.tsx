import React, { useState, useId } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Lock, X, Check, ShieldCheck } from 'lucide-react';
import { Button } from './Button';

interface ParentalGateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const ParentalGateModal: React.FC<ParentalGateModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { t, formatNumber } = useLanguage();
  const inputId = useId();

  // Simple parental math gate: generates randomized question like (7 + 5 = 12)
  const [num1] = useState(() => Math.floor(Math.random() * 8) + 6); // 6 to 13
  const [num2] = useState(() => Math.floor(Math.random() * 8) + 4); // 4 to 11
  const correctAnswer = num1 + num2;

  const [userAnswer, setUserAnswer] = useState('');
  const [error, setError] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (parseInt(userAnswer.trim(), 10) === correctAnswer) {
      setError(false);
      setUserAnswer('');
      onSuccess();
    } else {
      setError(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border-4 border-amber-300">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition"
          aria-label="Close"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-3xl flex items-center justify-center mx-auto mb-3 shadow-inner">
            <Lock className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-black text-slate-800">
            {t('parentGateTitle')}
          </h3>
          <p className="text-sm font-medium text-slate-500 mt-1">
            {t('parentGateSubtitle')}
          </p>
        </div>

        {/* Math Question */}
        <div className="bg-amber-50 rounded-2xl p-4 text-center mb-6 border-2 border-amber-200">
          <span className="text-2xl font-black text-amber-900 tracking-wider">
            {formatNumber(num1)} + {formatNumber(num2)} = ?
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor={inputId} className="sr-only">
              {t('answerPlaceholder')}
            </label>
            <input
              id={inputId}
              type="number"
              value={userAnswer}
              onChange={(e) => {
                setUserAnswer(e.target.value);
                if (error) setError(false);
              }}
              placeholder={t('answerPlaceholder')}
              className="w-full text-center text-2xl font-bold py-3 px-4 border-2 border-slate-200 focus:border-amber-400 rounded-2xl focus:outline-none focus:ring-4 focus:ring-amber-100 transition"
              autoFocus
            />
          </div>

          {error && (
            <p className="text-sm text-rose-500 font-bold text-center">
              {t('wrongAnswer')}
            </p>
          )}

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              fullWidth
              size="lg"
              onClick={onClose}
            >
              {t('cancelGate')}
            </Button>
            <Button
              type="submit"
              variant="primary"
              fullWidth
              size="lg"
              icon={<Check className="w-5 h-5" />}
            >
              {t('submitGate')}
            </Button>
          </div>
        </form>

        <div className="mt-6 flex items-center justify-center gap-1.5 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>নিরাপদ শিশু কর্নার এবং অভিভাবক নিয়ন্ত্রণ ব্যবস্থা</span>
        </div>
      </div>
    </div>
  );
};
