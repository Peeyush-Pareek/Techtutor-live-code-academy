import React from 'react';

interface GainstarsLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  variant?: 'light' | 'dark' | 'color';
  subtitle?: string;
}

export const GainstarsLogo: React.FC<GainstarsLogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  variant = 'color',
  subtitle,
}) => {
  const iconDimensions = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-13 h-13',
    xl: 'w-16 h-16',
  }[size];

  const textSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl sm:text-3xl',
    xl: 'text-3xl sm:text-4xl',
  }[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Modern Star & Orbital Core Emblem */}
      <div className={`relative ${iconDimensions} flex-shrink-0 flex items-center justify-center`}>
        {/* Soft Radial Ambient Glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 via-indigo-600 to-amber-400 rounded-2xl blur-xs opacity-75 scale-95 animate-pulse" />

        {/* High Definition SVG Badge Container */}
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full relative drop-shadow-md"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="gs_bg_gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="50%" stopColor="#172554" />
              <stop offset="100%" stopColor="#090d16" />
            </linearGradient>

            <linearGradient id="gs_star_gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="30%" stopColor="#f59e0b" />
              <stop offset="85%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>

            <linearGradient id="gs_orbital_cyan" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>

            <filter id="gs_glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Squircle Outer Shield Base */}
          <rect
            x="4"
            y="4"
            width="92"
            height="92"
            rx="26"
            fill="url(#gs_bg_gradient)"
            stroke="#3b82f6"
            strokeWidth="2.5"
            strokeOpacity="0.6"
          />

          {/* Dynamic Elliptical Orbit Track */}
          <ellipse
            cx="50"
            cy="50"
            rx="36"
            ry="15"
            transform="rotate(-28 50 50)"
            stroke="url(#gs_orbital_cyan)"
            strokeWidth="3.5"
            strokeDasharray="5 2.5"
            strokeOpacity="0.9"
          />

          {/* Orbit Satellite Planetoids */}
          <circle cx="82" cy="33" r="3" fill="#38bdf8" filter="url(#gs_glow)" />
          <circle cx="18" cy="67" r="2.2" fill="#fbbf24" filter="url(#gs_glow)" />

          {/* Central 5-Pointed Precision Star */}
          <path
            d="M50 16L59.2 36.8L82 38.6L64.5 53.8L69.8 76.5L50 64.5L30.2 76.5L35.5 53.8L18 38.6L40.8 36.8L50 16Z"
            fill="url(#gs_star_gold)"
            filter="drop-shadow(0px 3px 6px rgba(0,0,0,0.5))"
          />

          {/* Inner Light Core Flare */}
          <circle cx="50" cy="46" r="4" fill="#ffffff" opacity="0.9" />
          <circle cx="50" cy="46" r="2" fill="#38bdf8" />
        </svg>
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="flex flex-col text-left leading-tight">
          <div className={`font-black tracking-tight ${textSizes} ${variant === 'light' ? 'text-white' : 'text-slate-900'} flex items-center gap-1`}>
            <span>Gainstars</span>
            <span className="text-blue-600 font-extrabold">.in</span>
          </div>

          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="text-[9.5px] uppercase tracking-widest font-black text-amber-500 bg-amber-500/10 px-1.5 py-0.2 rounded border border-amber-500/20">
              TechStudio
            </span>
            <span className="w-1 h-1 rounded-full bg-slate-300"></span>
            <span className="text-[9.5px] uppercase tracking-wider font-semibold text-slate-500 truncate max-w-[130px] sm:max-w-none">
              {subtitle || 'Code & Mentorship'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
