import type { ReactNode } from 'react';

type AchievementTone = 'amber' | 'violet' | 'emerald' | 'sky' | 'pink';

const toneMap: Record<AchievementTone, { bg: string; iconBg: string; border: string; text: string }> = {
  amber: {
    bg: 'bg-amber-50/70',
    iconBg: 'bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-amber-500/25',
    border: 'border-amber-200/80',
    text: 'text-amber-800',
  },
  violet: {
    bg: 'bg-[#f0efff]/70',
    iconBg: 'bg-gradient-to-br from-[#635bdb] to-[#7c3aed] text-white shadow-indigo-500/25',
    border: 'border-indigo-200/80',
    text: 'text-[#5146c8]',
  },
  emerald: {
    bg: 'bg-emerald-50/70',
    iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-emerald-500/25',
    border: 'border-emerald-200/80',
    text: 'text-emerald-800',
  },
  sky: {
    bg: 'bg-sky-50/70',
    iconBg: 'bg-gradient-to-br from-sky-400 to-blue-500 text-white shadow-sky-500/25',
    border: 'border-sky-200/80',
    text: 'text-sky-800',
  },
  pink: {
    bg: 'bg-pink-50/70',
    iconBg: 'bg-gradient-to-br from-pink-500 to-rose-500 text-white shadow-pink-500/25',
    border: 'border-pink-200/80',
    text: 'text-pink-800',
  },
};

type AchievementBadgeProps = {
  title: string;
  description: string;
  icon: ReactNode;
  unlocked: boolean;
  tone?: AchievementTone;
  progressText?: string;
};

export function AchievementBadge({
  title,
  description,
  icon,
  unlocked,
  tone = 'violet',
  progressText,
}: AchievementBadgeProps) {
  const styles = toneMap[tone];

  return (
    <div
      className={`flex items-start gap-3.5 rounded-2xl border p-4 transition duration-200 ${
        unlocked
          ? `${styles.bg} ${styles.border} shadow-sm hover:-translate-y-0.5`
          : 'border-slate-200/80 bg-slate-50/60 opacity-75'
      }`}
    >
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl shadow-sm ${
          unlocked ? styles.iconBg : 'bg-slate-200 text-slate-400'
        }`}
      >
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className={`font-display text-sm font-bold ${unlocked ? 'text-slate-900' : 'text-slate-600'}`}>
            {title}
          </h4>
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
              unlocked
                ? `${styles.bg} ${styles.text} ring-1 ring-inset ring-black/5`
                : 'bg-slate-200/70 text-slate-500'
            }`}
          >
            {unlocked ? 'Unlocked' : 'Locked'}
          </span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">{description}</p>
        {progressText && (
          <div className="mt-2 text-[11px] font-semibold text-slate-500">{progressText}</div>
        )}
      </div>
    </div>
  );
}
