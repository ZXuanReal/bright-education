import { Award, Flame, Sparkles, Star, Trophy, Zap } from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { BrightyMascot } from '../components/ui/BrightyMascot';
import { PageHeader } from '../components/ui/PageHeader';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useAuth } from '../contexts/AuthContext';
import { computePracticeSummary, loadPracticeHistory } from '../services/practiceStore';

const recognitionCategories = [
  {
    title: 'Most Consistent Learner',
    description: 'Awarded to students who return regularly to practice.',
    icon: Flame,
    tone: 'bg-orange-50 text-orange-600 border-orange-200',
  },
  {
    title: 'Weekly Star',
    description: 'Earned by collecting stars across Vocabulary, Grammar & Reading.',
    icon: Star,
    tone: 'bg-amber-50 text-amber-600 border-amber-200',
  },
  {
    title: 'Biggest Improvement',
    description: 'Celebrates learners who review mistakes and boost their scores.',
    icon: Sparkles,
    tone: 'bg-[#f0efff] text-[#635bdb] border-indigo-200',
  },
  {
    title: 'Excellent Practice',
    description: 'Recognizes thoughtful effort and completed practice adventures.',
    icon: Award,
    tone: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  },
];

export function LeaderboardPage() {
  const { user } = useAuth();
  const attempts = useMemo(() => loadPracticeHistory(user?.id), [user?.id]);
  const summary = useMemo(() => computePracticeSummary(attempts), [attempts]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Positive Recognition"
        title="Learning Champions!"
        description="Celebrate your personal progress, stars, and positive learning milestones."
        actions={
          <Link
            to="/exercises"
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#635bdb] to-[#7c3aed] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5"
          >
            <Zap size={15} />
            Earn More Stars
          </Link>
        }
      />

      {/* Personal Champion Card */}
      <section className="rounded-3xl border border-[var(--color-border)] bg-gradient-to-br from-white via-[#faf8ff] to-amber-50/40 p-6 shadow-[var(--shadow-card)]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <BrightyMascot
            mood={summary.totalStars > 0 ? 'celebrating' : 'happy'}
            size="lg"
            message={`${user?.fullName || 'Little Champion'} — Level ${summary.level}`}
            subMessage={
              summary.totalCompleted > 0
                ? `You have earned ${summary.totalStars} stars and ${summary.totalXp} XP across ${summary.totalCompleted} completed exercise${summary.totalCompleted > 1 ? 's' : ''}!`
                : 'Complete your first exercise to appear on your personal champion podium!'
            }
          />

          <div className="w-full rounded-2xl border border-indigo-100 bg-white/90 p-4 shadow-xs lg:w-80">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span>Next Level Progress</span>
              <span className="text-[#635bdb]">{summary.xpIntoLevel} / 100 XP</span>
            </div>
            <ProgressBar value={summary.xpIntoLevel} max={100} tone="amber" size="md" className="mt-2.5" />
            <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
              <span>Total Stars: {summary.totalStars} ★</span>
              <span>Avg Score: {summary.avgScore}%</span>
            </div>
          </div>
        </div>
      </section>

      {/* Class Podium Notice (Honest: no fabricated backend rows) */}
      <section className="rounded-3xl border border-dashed border-[var(--color-border)] bg-white p-6 text-center shadow-[var(--shadow-card)] sm:p-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
          <Trophy size={28} />
        </div>
        <h3 className="mt-4 font-display text-lg font-bold text-slate-800">
          Class &amp; Weekly Podium Sync
        </h3>
        <p className="mx-auto mt-1.5 max-w-lg text-sm text-[var(--color-text-secondary)]">
          Shared class rankings will appear here automatically once the backend Leaderboard API is connected.
          Meanwhile, your personal stars, XP, and achievements are tracked live from your practice sessions!
        </p>
      </section>

      {/* Positive Achievement Categories */}
      <section className="space-y-3">
        <h3 className="font-display text-base font-bold text-slate-800">Champion Categories</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {recognitionCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                className="rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5"
              >
                <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${cat.tone}`}>
                  <Icon size={18} />
                </div>
                <h4 className="mt-3 font-display text-sm font-bold text-slate-800">{cat.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{cat.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
