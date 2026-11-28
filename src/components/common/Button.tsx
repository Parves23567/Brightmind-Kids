import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'sky' | 'purple' | 'danger' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  fullWidth = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-bold rounded-2xl transition-all duration-200 focus:outline-none focus:ring-4 select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 shadow-sm';

  const sizeStyles = {
    sm: 'text-sm px-3.5 py-1.5 gap-1.5 min-h-[36px]',
    md: 'text-base px-5 py-2.5 gap-2 min-h-[44px]',
    lg: 'text-lg px-6 py-3.5 gap-2.5 min-h-[52px]',
    xl: 'text-xl px-8 py-4 gap-3 min-h-[60px] rounded-3xl shadow-md',
  };

  const variantStyles = {
    primary: 'bg-amber-400 hover:bg-amber-500 text-amber-950 shadow-amber-200 border-2 border-amber-300 focus:ring-amber-200',
    secondary: 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-2 border-slate-200 focus:ring-slate-200',
    success: 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-200 border-2 border-emerald-400 focus:ring-emerald-200',
    sky: 'bg-sky-500 hover:bg-sky-600 text-white shadow-sky-200 border-2 border-sky-400 focus:ring-sky-200',
    purple: 'bg-purple-500 hover:bg-purple-600 text-white shadow-purple-200 border-2 border-purple-400 focus:ring-purple-200',
    danger: 'bg-rose-500 hover:bg-rose-600 text-white shadow-rose-200 border-2 border-rose-400 focus:ring-rose-200',
    ghost: 'bg-transparent hover:bg-slate-100 text-slate-700 focus:ring-slate-100 shadow-none border-transparent',
    outline: 'bg-white hover:bg-amber-50 text-amber-900 border-2 border-amber-300 focus:ring-amber-200',
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled}
      {...props}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
    </button>
  );
};
