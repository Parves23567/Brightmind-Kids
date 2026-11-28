import React from 'react';

interface ProgressBarProps {
  value: number; // 0 to 100
  color?: 'amber' | 'emerald' | 'sky' | 'purple';
  height?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  label?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  color = 'amber',
  height = 'md',
  showLabel = false,
  label,
}) => {
  const clampedValue = Math.min(100, Math.max(0, value));

  const heightStyles = {
    sm: 'h-2.5',
    md: 'h-4',
    lg: 'h-5',
  };

  const colorStyles = {
    amber: 'bg-gradient-to-r from-amber-400 to-orange-400',
    emerald: 'bg-gradient-to-r from-emerald-400 to-teal-400',
    sky: 'bg-gradient-to-r from-sky-400 to-blue-500',
    purple: 'bg-gradient-to-r from-purple-400 to-indigo-500',
  };

  return (
    <div className="w-full">
      {(showLabel || label) && (
        <div className="flex justify-between items-center mb-1 text-xs font-bold text-slate-600">
          <span>{label || 'অগ্রগতি'}</span>
          <span>{clampedValue}%</span>
        </div>
      )}
      <div className={`w-full bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200 ${heightStyles[height]}`}>
        <div
          className={`${heightStyles[height]} rounded-full transition-all duration-500 ${colorStyles[color]}`}
          style={{ width: `${clampedValue}%` }}
        />
      </div>
    </div>
  );
};
