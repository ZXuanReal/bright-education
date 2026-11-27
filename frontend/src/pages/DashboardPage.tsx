import {
  ArrowRight,
  BookOpen,
  Download,
  FileText,
  GraduationCap,
  RefreshCw,
  School,
  Star,
  Users,
  Zap,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlatformAnalytics } from '../components/dashboard/PlatformAnalytics';
import { QuickActions } from '../components/dashboard/QuickActions';
import { StatCard, type StatTone } from '../components/StatCard';
import { BrightyMascot } from '../components/ui/BrightyMascot';
import { ProgressBar } from '../components/ui/ProgressBar';
import { RecentUploadsTable } from '../components/uploads/RecentUploadsTable';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import { computePracticeSummary, loadPracticeHistory } from '../services/practiceStore';
import type { DashboardStats } from '../types';

function getErrorMessage(requestError: unknown) {
  const response = (requestError as { response?: { data?: { message?: string } } }).response;
  return response?.data?.message || 'Could not load dashboard statistics.';
}

export function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const isStudent = user?.role === 'STUDENT';
  const practiceAttempts = useMemo(() => loadPracticeHistory(user?.id), [user?.id]);
  const practiceSummary = useMemo(() => computePracticeSummary(practiceAttempts), [practiceAttempts]);

  const loadStats = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError('');
    try {
      const { data } = await api.get<DashboardStats>('/dashboard');
      setStats(data);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadStats(false);
  }, [loadStats]);

  const totalUsers = stats?.totalUsers ?? 0;
  const pctText = (count: number) =>
    totalUsers > 0 ? `${Math.round((count / totalUsers) * 100)}% of total accounts` : 'Registered accounts';

  const cards: {
    title: string;
    value: number | undefined;
    icon: React.ReactNode;
    tone: StatTone;
    badge: string;
    subtitle: string;
  }[] = [
    {
      title: 'Users',
      value: stats?.totalUsers,
      icon: <Users size={19} strokeWidth={1.9} />,
      tone: 'indigo',
      badge: 'Total',
      subtitle: 'All registered portal accounts',
    },
    {
      title: 'Teachers',
      value: stats?.totalTeachers,
      icon: <GraduationCap size={19} strokeWidth={1.9} />,
      tone: 'emerald',
      badge: 'Approved',
      subtitle: stats ? pctText(stats.totalTeachers) : 'Approved instructors',
    },
    {
      title: 'Students',
      value: stats?.totalStudents,
      icon: <BookOpen size={19} strokeWidth={1.9} />,
      tone: 'sky',
      badge: 'Learners',
      subtitle: stats ? pctText(stats.totalStudents) : 'Active student accounts',
    },
    {
      title: 'Documents',
      value: stats?.totalDocuments,
      icon: <FileText size={19} strokeWidth={1.9} />,
      tone: 'amber',
      badge: 'Library',
      subtitle: 'Active files & lesson videos',
    },
    {
      title: 'Classes',
      value: stats?.totalClasses,
      icon: <School size={19} strokeWidth={1.9} />,
      tone: 'violet',
      badge: 'Academic',
      subtitle: stats
        ? `Across ${stats.totalPrograms.toLocaleString()} active programs`
        : 'Configured portal classes',
    },
    {
      title: 'Downloads',
      value: stats?.totalDownloads,
      icon: <Download size={19} strokeWidth={1.9} />,
      tone: 'emerald',
      badge: 'Activity',
      subtitle: stats
        ? `${stats.totalViews.toLocaleString()} total document views`
        : 'Cumulative file downloads',
    },
  ];

  const dailyGoalTarget = 3;

  return (
    <div className="space-y-6">
      {/* Welcome Hero Banner with Brighty Mascot */}
      <section className="relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-gradient-to-br from-white via-[#faf8ff] to-[#eef6ff] p-6 shadow-[var(--shadow-card)] sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <BrightyMascot mood="happy" size="lg" />
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#f0efff] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#5146c8]">
                {isStudent ? 'Little Learner Adventure' : `${user?.role || 'Portal'} Command Center`}
              </div>
              <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-[28px]">
                {isStudent
                  ? `Hello, ${user?.fullName || 'Little Learner'}!`
                  : `Hello, ${user?.fullName || 'Admin Bright'}! Welcome to your learning universe.`}
              </h1>
              <p className="mt-1 max-w-2xl text-sm text-[var(--color-text-secondary)]">
                {isStudent
                  ? 'Ready for another exciting learning adventure today? Explore library stories, practice exercises, and collect stars!'
                  : 'Real-time overview of Grow Brighter accounts, learning materials, and student engagement.'}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            {isStudent ? (
              <div className="w-full rounded-2xl border border-indigo-100 bg-white/90 p-4 shadow-xs sm:w-72">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                  <span className="inline-flex items-center gap-1.5">
                    <Star size={14} className="fill-amber-400 text-amber-500" />
                    Today&apos;s Practice Goal
                  </span>
                  <span className="text-[#635bdb]">
                    {Math.min(practiceSummary.completedToday, dailyGoalTarget)} / {dailyGoalTarget}
                  </span>
                </div>
                <ProgressBar
                  value={practiceSummary.completedToday}
                  max={dailyGoalTarget}
                  tone="amber"
                  size="md"
                  className="mt-2.5"
                />
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-500">
                    {practiceSummary.totalXp} XP • Lv.{practiceSummary.level}
                  </span>
                  <Link
                    to="/exercises"
                    className="inline-flex items-center gap-1 font-bold text-[#635bdb] hover:text-[#5146c8]"
                  >
                    <Zap size={13} />
                    Play now
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => void loadStats(true)}
                disabled={refreshing}
                className="inline-flex w-fit items-center gap-2 rounded-2xl border border-[var(--color-border)] bg-white px-4 py-2.5 text-[13px] font-semibold text-[var(--color-text-primary)] shadow-xs transition hover:bg-slate-50 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#635bdb]"
              >
                <RefreshCw size={14} className={refreshing ? 'animate-spin text-[#635bdb]' : 'text-slate-400'} />
                {refreshing ? 'Refreshing...' : 'Refresh metrics'}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Error Banner */}
      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <span>{error}</span>
          <button
            type="button"
            onClick={() => void loadStats(false)}
            className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-red-700 ring-1 ring-red-200 hover:bg-red-50"
          >
            Try again
          </button>
        </div>
      )}

      {/* 6 Statistics Cards */}
      <section aria-label="Platform statistics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value ?? 0}
            icon={stat.icon}
            tone={stat.tone}
            badge={stat.badge}
            subtitle={stat.subtitle}
            loading={loading}
          />
        ))}
      </section>

      {/* Quick Actions */}
      <QuickActions />

      {/* Analytics Overview */}
      <PlatformAnalytics stats={stats} loading={loading} />

      {/* Recent Uploads Table */}
      <RecentUploadsTable />
    </div>
  );
}
