import { Award, CheckCircle2, Flame, Sparkles, Star, Target, Trophy, Zap } from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AchievementBadge } from '../components/ui/AchievementBadge';
import { BrightyMascot } from '../components/ui/BrightyMascot';
import { PageHeader } from '../components/ui/PageHeader';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useAuth } from '../contexts/AuthContext';
import { computePracticeSummary, loadPracticeHistory } from '../services/practiceStore';

export function ProfilePage() {
  const { user } = useAuth();
  const attempts = useMemo(() => loadPracticeHistory(user?.id), [user?.id]);
  const summary = useMemo(() => computePracticeSummary(attempts), [attempts]);

  const initials =
    user?.fullName
      ?.trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'GB';

  const vocabCount = attempts.filter((a) => a.category === 'Vocabulary').length;
  const grammarCount = attempts.filter((a) => a.category === 'Grammar').length;
  const hasPerfectScore = attempts.some((a) => a.scorePercent === 100);

  const achievements = [
    {
      id: 'first-step',
      title: 'First Exercise Completed',
      description: 'Finish your very first interactive practice module.',
      icon: <Sparkles size={20} />,
      unlocked: summary.totalCompleted >= 1,
      tone: 'violet' as const,
      progressText: `${Math.min(1, summary.totalCompleted)} / 1 completed`,
    },
    {
      id: 'five-exercises',
      title: '5 Exercises Completed',
      description: 'Complete 5 practice sessions to build strong English habits.',
      icon: <CheckCircle2 size={20} />,
      unlocked: summary.totalCompleted >= 5,
      tone: 'emerald' as const,
      progressText: `${Math.min(5, summary.totalCompleted)} / 5 completed`,
    },
    {
      id: 'star-collector',
      title: 'Star Collector',
      description: 'Earn 10 or more stars from your learning adventures.',
      icon: <Star size={20} />,
      unlocked: summary.totalStars >= 10,
      tone: 'amber' as const,
      progressText: `${Math.min(10, summary.totalStars)} / 10 stars`,
    },
    {
      id: 'vocab-explorer',
      title: 'Vocabulary Explorer',
      description: 'Complete a Vocabulary practice challenge.',
      icon: <Target size={20} />,
      unlocked: vocabCount >= 1,
      tone: 'sky' as const,
      progressText: `${Math.min(1, vocabCount)} / 1 vocabulary module`,
    },
    {
      id: 'grammar-champion',
      title: 'Grammar Champion',
      description: 'Complete at least 2 Grammar practice challenges.',
      icon: <Award size={20} />,
      unlocked: grammarCount >= 2,
      tone: 'pink' as const,
      progressText: `${Math.min(2, grammarCount)} / 2 grammar modules`,
    },
    {
      id: 'perfect-score',
      title: 'Perfect Score',
      description: 'Score 100% on any practice exercise without a single mistake!',
      icon: <Trophy size={20} />,
      unlocked: hasPerfectScore,
      tone: 'amber' as const,
      progressText: hasPerfectScore ? 'Achieved 100%!' : 'Best score: ' + (attempts.length ? Math.max(...attempts.map((a) => a.scorePercent)) + '%' : '0%'),
    },
  ];

  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Learning Identity"
        title="Profile & Achievements"
        description="Your personal learning level, XP progress, and unlocked badges."
        actions={
          <Link
            to="/exercises"
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#635bdb] to-[#7c3aed] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-500/25 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <Zap size={16} />
            Start Practice
          </Link>
        }
      />

      {/* Hero Profile Card */}
      <section className="relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-gradient-to-br from-white via-[#faf9ff] to-[#f0f7ff] p-6 shadow-[var(--shadow-card)] sm:p-7">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-[#635bdb] to-[#8b5cf6] font-display text-2xl font-bold text-white shadow-md shadow-indigo-500/25">
              {initials}
              <span className="absolute -bottom-1.5 -right-1.5 inline-flex items-center gap-1 rounded-full border-2 border-white bg-amber-400 px-2 py-0.5 text-[11px] font-bold text-slate-900 shadow-xs">
                Lv.{summary.level}
              </span>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-xl font-bold text-[var(--color-text-primary)] sm:text-2xl">
                  {user?.fullName || 'Bright Learner'}
                </h2>
                <span className="rounded-full bg-[#f0efff] px-2.5 py-0.5 text-xs font-bold text-[#5146c8]">
                  {user?.role || 'STUDENT'}
                </span>
              </div>
              <p className="mt-0.5 text-sm text-[var(--color-text-secondary)]">{user?.email}</p>

              <div className="mt-3 max-w-sm">
                <ProgressBar
                  value={summary.xpIntoLevel}
                  max={100}
                  tone="violet"
                  size="md"
                  label={`Level ${summary.level} Progress (${summary.xpIntoLevel} / 100 XP)`}
                  showPercent
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-indigo-100 bg-white/85 p-4 shadow-xs lg:max-w-sm">
            <BrightyMascot
              mood={unlockedCount > 0 ? 'celebrating' : 'happy'}
              size="sm"
              message={
                unlockedCount > 0
                  ? `Awesome! You unlocked ${unlockedCount} of ${achievements.length} badges!`
                  : 'Ready to collect your first badge?'
              }
              subMessage="Complete exercises in the Practice Lab to earn stars, XP, and trophies."
            />
          </div>
        </div>
      </section>

      {/* Personal Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Total XP</span>
            <Zap size={16} className="text-[#635bdb]" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold tabular-nums text-slate-900">
            {summary.totalXp.toLocaleString()} XP
          </div>
          <div className="mt-1 text-xs text-slate-500">Level {summary.level} Explorer</div>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Stars Earned</span>
            <Star size={16} className="fill-amber-400 text-amber-500" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold tabular-nums text-slate-900">
            {summary.totalStars}
          </div>
          <div className="mt-1 text-xs text-slate-500">From completed exercises</div>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Completed Exercises</span>
            <CheckCircle2 size={16} className="text-emerald-600" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold tabular-nums text-slate-900">
            {summary.totalCompleted}
          </div>
          <div className="mt-1 text-xs text-slate-500">Average score: {summary.avgScore}%</div>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Active Learning Days</span>
            <Flame size={16} className="text-orange-500" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold tabular-nums text-slate-900">
            {summary.activeDays}
          </div>
          <div className="mt-1 text-xs text-slate-500">{summary.completedToday} completed today</div>
        </div>
      </div>

      {/* Achievement Collection */}
      <section className="rounded-3xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-card)]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-bold text-[var(--color-text-primary)]">
              Achievement Collection
            </h3>
            <p className="text-xs text-[var(--color-text-secondary)]">
              Badges unlock automatically from your real completed practice sessions.
            </p>
          </div>
          <span className="rounded-full bg-[#f0efff] px-3 py-1 text-xs font-bold text-[#5146c8]">
            {unlockedCount} / {achievements.length} Unlocked
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {achievements.map((badge) => (
            <AchievementBadge
              key={badge.id}
              title={badge.title}
              description={badge.description}
              icon={badge.icon}
              unlocked={badge.unlocked}
              tone={badge.tone}
              progressText={badge.progressText}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
