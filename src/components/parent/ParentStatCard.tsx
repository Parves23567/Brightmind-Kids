import React from 'react';

interface ParentStatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: string;
  accentColor?: 'amber' | 'emerald' | 'sky' | 'purple';
}

export const ParentStatCard: React.FC<ParentStatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  trend,
  accentColor = 'amber',
}) => {
  const colorMap = {
    amber: 'bg-amber-50 text-amber-600 border-amber-200',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    sky: 'bg-sky-50 text-sky-600 border-sky-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200',
  };

  return (
    <div className="bg-white rounded-3xl p-5 border-2 border-slate-100 shadow-sm flex items-start gap-4">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 border ${colorMap[accentColor]}`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wide truncate">
          {title}
        </p>
        <h4 className="text-2xl font-black text-slate-800 mt-0.5">
          {value}
        </h4>
        {(subtitle || trend) && (
          <div className="flex items-center gap-2 mt-1">
            {trend && (
              <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                {trend}
              </span>
            )}
            {subtitle && (
              <span className="text-xs font-medium text-slate-400 truncate">
                {subtitle}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
