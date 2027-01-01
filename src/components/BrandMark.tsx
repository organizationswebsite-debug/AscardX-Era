import React from 'react';

interface BrandMarkProps {
  variant?: 'default' | 'light';
  showParent?: boolean;
  size?: 'sm' | 'md';
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'default',
  showParent = false,
  size = 'md',
}) => {
  const isLight = variant === 'light';
  const boxSize = size === 'sm' ? 'h-9 w-9' : 'h-10 w-10';
  const titleSize = size === 'sm' ? 'text-base' : 'text-[1.08rem]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`relative flex ${boxSize} items-center justify-center rounded-xl bg-ink shadow-sm ring-1 ${
          isLight ? 'ring-white/20' : 'ring-ink/10'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none">
          <path
            d="M18 6L7.5 29h4.6l2-4.8h7.8l2 4.8h4.6L18 6zm-2.3 14.3L18 14.6l2.3 5.7h-4.6z"
            fill="#FFFFFF"
          />
          <circle cx="27.5" cy="9" r="2.6" fill="#FACC15" />
          <path d="M13 29h10" stroke="#087BFF" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display ${titleSize} font-bold tracking-tight ${
            isLight ? 'text-white' : 'text-ink'
          }`}
        >
          AscardX <span className={isLight ? 'text-gold' : 'text-brand'}>Era</span>
        </span>
        {showParent && (
          <span
            className={`mt-1 text-[10px] font-medium uppercase tracking-[0.14em] ${
              isLight ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            Moaz Group of Companies
          </span>
        )}
      </span>
    </span>
  );
};
