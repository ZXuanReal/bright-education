type LoadingStateProps = {
  rows?: number;
  variant?: 'cards' | 'table';
};

export function LoadingState({ rows = 6, variant = 'cards' }: LoadingStateProps) {
  if (variant === 'table') {
    return (
      <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-card)]">
        <div className="space-y-3">
          {Array.from({ length: rows }).map((_, index) => (
            <div key={index} className="skeleton-shimmer h-12 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-[var(--shadow-card)]"
        >
          <div className="skeleton-shimmer h-36 rounded-xl" />
          <div className="skeleton-shimmer mt-4 h-5 w-3/4 rounded-lg" />
          <div className="skeleton-shimmer mt-2 h-3.5 w-1/2 rounded-lg" />
        </div>
      ))}
    </div>
  );
}
