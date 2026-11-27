import { useEffect, useState, type ReactNode } from 'react';

export type StatTone = 'indigo' | 'violet' | 'emerald' | 'sky' | 'amber';

type StatCardProps = {
  title: string;
  value: string | number;
  icon: ReactNode;
  tone?: StatTone;
  badge?: string;
  subtitle?: string;
  loading?: boolean;
};

const toneStyles: Record<
  StatTone,
  { iconBg: string; iconText: string; badgeBg: string; topBar: string }
> = {
  indigo: {
    iconBg: 'bg-gradient-to-br from-[#f0efff] to-[#e4e1ff] ring-[#ddd6fe]/80',
    iconText: 'text-[#635bdb]',
    badgeBg: 'bg-[#f0efff] text-[#5146c8]',
    topBar: 'from-[#635bdb] to-[#818cf8]',
  },
  violet: {
    iconBg: 'bg-gradient-to-br from-violet-50 to-purple-100 ring-violet-200/80',
    iconText: 'text-violet-600',
    badgeBg: 'bg-violet-50 text-violet-700',
    topBar: 'from-violet-500 to-fuchsia-500',
  },
  emerald: {
    iconBg: 'bg-gradient-to-br from-emerald-50 to-teal-100 ring-emerald-200/80',
    iconText: 'text-[#16a477]',
    badgeBg: 'bg-emerald-50 text-emerald-700',
    topBar: 'from-[#16a477] to-teal-400',
  },
  sky: {
    iconBg: 'bg-gradient-to-br from-sky-50 to-blue-100 ring-sky-200/80',
    iconText: 'text-sky-600',
    badgeBg: 'bg-sky-50 text-sky-700',
    topBar: 'from-sky-500 to-blue-500',
  },
  amber: {
    iconBg: 'bg-gradient-to-br from-amber-50 to-orange-100 ring-amber-200/80',
    iconText: 'text-amber-600',
    badgeBg: 'bg-amber-50 text-amber-700',
    topBar: 'from-amber-400 to-orange-500',
  },
};

function AnimatedCounter({ target }: { target: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (target <= 0) {
      setDisplay(target);
      return;
    }
    let frameId = 0;
    const duration = 550;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target]);

  return <>{display.toLocaleString()}</>;
}

export function StatCard({
  title,
  value,
  icon,
  tone = 'indigo',
  badge = 'Live',
  subtitle,
  loading = false,
}: StatCardProps) {
  const styles = toneStyles[tone];
  const numericValue =
    typeof value === 'number'
      ? value
      : Number(String(value).replace(/,/g, ''));
  const isNumeric = Number.isFinite(numericValue) && String(value).trim() !== '';

  if (loading) {
    return (
      <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-card)]">
        <div className="flex items-center justify-between">
          <div className="skeleton-shimmer h-10 w-10 rounded-xl" />
          <div className="skeleton-shimmer h-5 w-14 rounded-full" />
        </div>
        <div className="skeleton-shimmer mt-5 h-8 w-24 rounded-lg" />
        <div className="skeleton-shimmer mt-2 h-4 w-36 rounded-md" />
      </div>
    );
  }

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:border-slate-300/80 hover:shadow-[var(--shadow-card-hover)]">
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-75 transition-opacity group-hover:opacity-100 ${styles.topBar}`} />

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 transition-transform duration-200 group-hover:scale-105 ${styles.iconBg} ${styles.iconText}`}
          >
            {icon}
          </div>
          <span className="text-[13.5px] font-semibold text-[var(--color-text-secondary)]">
            {title}
          </span>
        </div>
        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${styles.badgeBg}`}>
          {badge}
        </span>
      </div>

      <div className="mt-4">
        <div className="font-display text-[32px] font-bold leading-none tracking-tight text-[var(--color-text-primary)] tabular-nums">
          {isNumeric ? <AnimatedCounter target={numericValue} /> : value}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-[var(--color-text-secondary)]">
        <span className="truncate">{subtitle || 'Synced from portal database'}</span>
      </div>
    </article>
  );
}
