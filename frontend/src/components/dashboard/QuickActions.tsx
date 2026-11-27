import { ArrowRight, BookOpen, Pencil, Trophy, Upload, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export function QuickActions() {
  const { user } = useAuth();
  const canAuthor = user?.role === 'ADMIN' || user?.role === 'TEACHER';
  const isAdmin = user?.role === 'ADMIN';

  const actions = [
    ...(canAuthor
      ? [
          {
            to: '/documents?upload=1',
            title: 'Upload Learning Material',
            subtitle: 'Add PDFs, docs, or videos',
            icon: Upload,
            primary: true,
            iconTone: 'bg-white/15 text-white',
          },
        ]
      : []),
    ...(isAdmin
      ? [
          {
            to: '/users',
            title: 'Manage Users & Roles',
            subtitle: 'Approve teachers or lock accounts',
            icon: Users,
            primary: false,
            iconTone: 'bg-indigo-50 text-[#635bdb] ring-indigo-100',
          },
        ]
      : []),
    {
      to: '/documents',
      title: 'Browse Documents',
      subtitle: 'Explore folders & resources',
      icon: BookOpen,
      primary: false,
      iconTone: 'bg-sky-50 text-sky-600 ring-sky-100',
    },
    {
      to: '/exercises',
      title: 'Practice Exercises',
      subtitle: 'Fun quizzes & adventures',
      icon: Pencil,
      primary: !canAuthor,
      iconTone: !canAuthor ? 'bg-white/15 text-white' : 'bg-violet-50 text-violet-600 ring-violet-100',
    },
    {
      to: '/leaderboard',
      title: 'Leaderboard',
      subtitle: 'View learning champions',
      icon: Trophy,
      primary: false,
      iconTone: 'bg-amber-50 text-amber-600 ring-amber-100',
    },
  ];

  return (
    <section
      aria-label="Quick actions"
      className="rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-card)]"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-display text-base font-bold text-[var(--color-text-primary)]">
            Quick Actions
          </h3>
          <p className="mt-0.5 text-xs text-[var(--color-text-secondary)]">
            Jump right into your {user?.role ?? 'PORTAL'} activities
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {actions.slice(0, 4).map(({ to, title, subtitle, icon: Icon, primary, iconTone }) => (
          <Link
            key={to + title}
            to={to}
            className={`group flex items-center justify-between gap-3 rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#635bdb] ${
              primary
                ? 'border-[#635bdb]/20 bg-gradient-to-br from-[#635bdb] to-[#7c3aed] text-white shadow-sm shadow-indigo-500/20 hover:shadow-md'
                : 'border-[var(--color-border)] bg-[#f7f8fc]/75 text-[var(--color-text-primary)] hover:border-[#635bdb]/30 hover:bg-[#f0efff]/45'
            }`}
          >
            <div className="flex min-w-0 items-center gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset transition-transform duration-200 group-hover:scale-105 ${iconTone}`}
              >
                <Icon size={18} strokeWidth={2} />
              </div>
              <div className="min-w-0">
                <div className="truncate text-[13.5px] font-semibold">{title}</div>
                <div
                  className={`truncate text-[11.5px] ${
                    primary ? 'text-indigo-100' : 'text-[var(--color-text-secondary)]'
                  }`}
                >
                  {subtitle}
                </div>
              </div>
            </div>
            <ArrowRight
              size={15}
              className={`shrink-0 transition-transform duration-200 group-hover:translate-x-1 ${
                primary ? 'text-white/85' : 'text-slate-400 group-hover:text-[#635bdb]'
              }`}
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
