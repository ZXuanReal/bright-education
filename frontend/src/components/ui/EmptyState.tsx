import type { ReactNode } from 'react';
import { BrightyMascot, type MascotMood } from './BrightyMascot';

type EmptyStateProps = {
  title: string;
  description: string;
  mood?: MascotMood;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({
  title,
  description,
  mood = 'happy',
  action,
  className = '',
}: EmptyStateProps) {
  return (
    <section
      className={`flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--color-border)] bg-white/90 px-6 py-10 text-center shadow-[var(--shadow-card)] ${className}`}
    >
      <BrightyMascot mood={mood} size="lg" />
      <h3 className="mt-4 font-display text-lg font-bold text-[var(--color-text-primary)]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[var(--color-text-secondary)]">
        {description}
      </p>
      {action && <div className="mt-5 flex flex-wrap justify-center gap-2.5">{action}</div>}
    </section>
  );
}
