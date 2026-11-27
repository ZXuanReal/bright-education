import type { ReactNode } from 'react';

export type MascotMood =
  | 'happy'
  | 'excited'
  | 'thinking'
  | 'encouraging'
  | 'celebrating'
  | 'resting';

type BrightyMascotProps = {
  mood?: MascotMood;
  size?: 'sm' | 'md' | 'lg';
  message?: string;
  subMessage?: string;
  action?: ReactNode;
  className?: string;
  animate?: boolean;
};

const sizeMap = {
  sm: 56,
  md: 84,
  lg: 116,
};

export function BrightyMascot({
  mood = 'happy',
  size = 'md',
  message,
  subMessage,
  action,
  className = '',
  animate = true,
}: BrightyMascotProps) {
  const px = sizeMap[size];

  const isCelebrating = mood === 'celebrating' || mood === 'excited';
  const isThinking = mood === 'thinking';
  const isResting = mood === 'resting';

  const svgElement = (
    <svg
      width={px}
      height={px}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={`Brighty mascot (${mood})`}
      className={`${animate ? 'animate-float-gentle' : ''} shrink-0 select-none drop-shadow-sm`}
    >
      <defs>
        <linearGradient id="brightyBody" x1="25" y1="20" x2="95" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8177F2" />
          <stop offset="55%" stopColor="#635BDB" />
          <stop offset="100%" stopColor="#4F43C6" />
        </linearGradient>
        <linearGradient id="brightyBelly" x1="60" y1="54" x2="60" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#EEF0FF" />
        </linearGradient>
        <linearGradient id="brightyGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id="brightyWing" x1="15" y1="50" x2="40" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#756CEB" />
          <stop offset="100%" stopColor="#4A3FBF" />
        </linearGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="60" cy="111" rx="28" ry="5" fill="#635BDB" fillOpacity="0.14" />

      {/* Sparkles for excited / celebrating */}
      {isCelebrating && (
        <g className="animate-star-pop">
          <path d="M18 24L20 18L22 24L28 26L22 28L20 34L18 28L12 26L18 24Z" fill="#FBBF24" />
          <path d="M98 20L100 15L102 20L107 22L102 24L100 29L98 24L93 22L98 20Z" fill="#34D399" />
          <circle cx="106" cy="44" r="3" fill="#F472B6" />
          <circle cx="14" cy="48" r="2.5" fill="#38BDF8" />
        </g>
      )}

      {/* Thinking bubble */}
      {isThinking && (
        <g>
          <circle cx="96" cy="30" r="2.5" fill="#A5B4FC" />
          <circle cx="102" cy="23" r="4" fill="#818CF8" />
          <rect x="92" y="6" width="22" height="16" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="103" y="18" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="700">?</text>
        </g>
      )}

      {/* Owl Ear Tufts */}
      <path d="M31 35C26 23 35 19 42 28Z" fill="#5146C8" />
      <path d="M89 35C94 23 85 19 78 28Z" fill="#5146C8" />

      {/* Left Wing */}
      <path
        d={
          isCelebrating
            ? 'M26 60C11 45 14 31 27 42C31 46 33 55 31 66Z'
            : 'M27 56C15 62 15 80 26 88C31 85 33 73 32 60Z'
        }
        fill="url(#brightyWing)"
      />

      {/* Right Wing (waves when happy/resting) */}
      <g className={mood === 'happy' || isResting ? 'animate-wave-hand' : ''}>
        <path
          d={
            isCelebrating || mood === 'happy'
              ? 'M94 60C109 45 106 31 93 42C89 46 87 55 89 66Z'
              : 'M93 56C105 62 105 80 94 88C89 85 87 73 88 60Z'
          }
          fill="url(#brightyWing)"
        />
      </g>

      {/* Main Round Body */}
      <rect x="26" y="25" width="68" height="78" rx="34" fill="url(#brightyBody)" />

      {/* Top highlight for 2.5D depth */}
      <ellipse cx="54" cy="33" rx="18" ry="6" fill="#FFFFFF" fillOpacity="0.16" />

      {/* Belly */}
      <path d="M37 64C37 54 83 54 83 64C85 84 76 99 60 99C44 99 35 84 37 64Z" fill="url(#brightyBelly)" />
      {/* Subtle belly feather arcs */}
      <path d="M51 76C54 79 58 79 60 76C62 79 66 79 69 76" stroke="#C7D2FE" strokeWidth="2" strokeLinecap="round" />
      <path d="M54 85C57 87 63 87 66 85" stroke="#C7D2FE" strokeWidth="2" strokeLinecap="round" />

      {/* Eye Mask / Face Discs */}
      <circle cx="46" cy="49" r="14" fill="#FFFFFF" />
      <circle cx="74" cy="49" r="14" fill="#FFFFFF" />

      {/* Cheeks */}
      <ellipse cx="35" cy="59" rx="5" ry="3" fill="#FDA4AF" fillOpacity="0.65" />
      <ellipse cx="85" cy="59" rx="5" ry="3" fill="#FDA4AF" fillOpacity="0.65" />

      {/* Eyes by Mood */}
      {isResting ? (
        <>
          <path d="M40 50C43 53 49 53 52 50" stroke="#1E1B4B" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M68 50C71 53 77 53 80 50" stroke="#1E1B4B" strokeWidth="2.6" strokeLinecap="round" />
        </>
      ) : isCelebrating ? (
        <>
          <path d="M40 50C43 45 49 45 52 50" stroke="#1E1B4B" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M68 50C71 45 77 45 80 50" stroke="#1E1B4B" strokeWidth="2.8" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={isThinking ? 48 : 46} cy={isThinking ? 48 : 49} r="6.5" fill="#1E1B4B" />
          <circle cx={isThinking ? 76 : 74} cy={isThinking ? 48 : 49} r="6.5" fill="#1E1B4B" />
          <circle cx={isThinking ? 50 : 48} cy={isThinking ? 46 : 47} r="2.3" fill="#FFFFFF" />
          <circle cx={isThinking ? 78 : 76} cy={isThinking ? 46 : 47} r="2.3" fill="#FFFFFF" />
          <circle cx="44" cy="52" r="1.1" fill="#FFFFFF" fillOpacity="0.7" />
          <circle cx="72" cy="52" r="1.1" fill="#FFFFFF" fillOpacity="0.7" />
        </>
      )}

      {/* Encouraging / Thinking eyebrows */}
      {isThinking && (
        <>
          <path d="M39 36L52 38" stroke="#312E81" strokeWidth="2" strokeLinecap="round" />
          <path d="M68 35L81 34" stroke="#312E81" strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {/* Beak */}
      <path d="M55 54L65 54L60 62Z" fill="url(#brightyGold)" stroke="#D97706" strokeWidth="1" strokeLinejoin="round" />

      {/* Cute Smile under beak for happy/encouraging */}
      {(mood === 'happy' || mood === 'encouraging' || isCelebrating) && (
        <path d="M54 64C57 67 63 67 66 64" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
      )}

      {/* Little Graduation / Explorer Badge Cap */}
      <path d="M44 25L60 18L76 25L60 31Z" fill="#312E81" />
      <rect x="52" y="26" width="16" height="4" rx="2" fill="#4338CA" />
      <path d="M74 25V33" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
      <circle cx="74" cy="34" r="2.2" fill="#FBBF24" />

      {/* Feet */}
      <path d="M44 101C42 106 47 108 51 104" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M76 101C78 106 73 108 69 104" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );

  if (!message && !subMessage && !action) {
    return <div className={`inline-flex items-center justify-center ${className}`}>{svgElement}</div>;
  }

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {svgElement}
      <div className="min-w-0 flex-1">
        {message && (
          <div className="font-display text-sm font-bold text-[var(--color-text-primary)] sm:text-base">
            {message}
          </div>
        )}
        {subMessage && (
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--color-text-secondary)] sm:text-sm">
            {subMessage}
          </p>
        )}
        {action && <div className="mt-2.5">{action}</div>}
      </div>
    </div>
  );
}
