type ProgressTone = 'violet' | 'emerald' | 'sky' | 'amber' | 'pink';

const toneClasses: Record<ProgressTone, string> = {
  violet: 'from-[#635bdb] to-[#8b5cf6]',
  emerald: 'from-[#16a477] to-[#34d399]',
  sky: 'from-[#0ea5e9] to-[#38bdf8]',
  amber: 'from-[#f59e0b] to-[#fbbf24]',
  pink: 'from-[#ec4899] to-[#f472b6]',
};

type ProgressBarProps = {
  value: number;
  max?: number;
  tone?: ProgressTone;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  showPercent?: boolean;
  className?: string;
};

export function ProgressBar({
  value,
  max = 100,
  tone = 'violet',
  size = 'md',
  label,
  showPercent = false,
  className = '',
}: ProgressBarProps) {
  const safeMax = max > 0 ? max : 100;
  const pct = Math.min(100, Math.max(0, Math.round((value / safeMax) * 100)));
  const heightClass = size === 'sm' ? 'h-2' : size === 'lg' ? 'h-3.5' : 'h-2.5';

  return (
    <div className={className}>
      {(label || showPercent) && (
        <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[var(--color-text-secondary)]">
          <span>{label}</span>
          {showPercent && <span className="tabular-nums text-[var(--color-text-primary)]">{pct}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        className={`w-full overflow-hidden rounded-full bg-slate-100 ${heightClass}`}
      >
        <div
          className={`${heightClass} rounded-full bg-gradient-to-r ${toneClasses[tone]} transition-all duration-500 ease-out`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
