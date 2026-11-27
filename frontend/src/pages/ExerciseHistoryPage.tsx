import { ArrowRight, CheckCircle2, ChevronDown, Clock, Flame, Sparkles, Star } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BrightyMascot } from '../components/ui/BrightyMascot';
import { EmptyState } from '../components/ui/EmptyState';
import { PageHeader } from '../components/ui/PageHeader';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useAuth } from '../contexts/AuthContext';
import {
  computePracticeSummary,
  loadPracticeHistory,
  PRACTICE_MODULES,
  type PracticeCategory,
} from '../services/practiceStore';

export function ExerciseHistoryPage() {
  const { user } = useAuth();
  const attempts = useMemo(() => loadPracticeHistory(user?.id), [user?.id]);
  const summary = useMemo(() => computePracticeSummary(attempts), [attempts]);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const topicStats = useMemo(() => {
    const categories: PracticeCategory[] = ['Vocabulary', 'Grammar', 'Phonics', 'Reading'];
    return categories.map((category) => {
      const items = attempts.filter((a) => a.category === category);
      const avg = items.length
        ? Math.round(items.reduce((sum, item) => sum + item.scorePercent, 0) / items.length)
        : 0;
      return { category, count: items.length, avg };
    });
  }, [attempts]);

  const totalMinutes = Math.max(1, Math.round(summary.totalSeconds / 60));

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Learning Journey"
        title="Lịch sử làm bài"
        description="Track your completed exercises, scores, time spent, and review your answers."
        actions={
          <Link
            to="/exercises"
            className="inline-flex items-center gap-2 rounded-2xl bg-[#635bdb] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#5146c8]"
          >
            <Sparkles size={15} />
            Practice More
          </Link>
        }
      />

      {attempts.length === 0 ? (
        <EmptyState
          mood="happy"
          title="Chưa có lịch sử làm bài"
          description="Brighty is excited to start your learning journey! Complete your first exercise to see your scores, stars, and progress timeline here."
          action={
            <Link
              to="/exercises"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#635bdb] to-[#7c3aed] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5"
            >
              Start First Exercise
              <ArrowRight size={16} />
            </Link>
          }
        />
      ) : (
        <>
          {/* Mascot Encouragement Banner based on actual data */}
          <section className="rounded-3xl border border-[var(--color-border)] bg-gradient-to-br from-white via-[#faf8ff] to-emerald-50/40 p-5 shadow-[var(--shadow-card)] sm:p-6">
            <BrightyMascot
              mood="excited"
              size="md"
              message={`Wow! You've completed ${summary.totalCompleted} exercise${summary.totalCompleted > 1 ? 's' : ''} with an average score of ${summary.avgScore}%!`}
              subMessage={`You've answered ${summary.totalCorrect} out of ${summary.totalQuestions} questions correctly and spent about ${totalMinutes} minute${totalMinutes > 1 ? 's' : ''} practicing.`}
            />
          </section>

          {/* Summary Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Completed Exercises</span>
                <CheckCircle2 size={16} className="text-emerald-600" />
              </div>
              <div className="mt-2 font-display text-2xl font-bold text-slate-900">
                {summary.totalCompleted}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Average Score</span>
                <Star size={16} className="fill-amber-400 text-amber-500" />
              </div>
              <div className="mt-2 font-display text-2xl font-bold text-[#635bdb]">
                {summary.avgScore}%
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Active Days</span>
                <Flame size={16} className="text-orange-500" />
              </div>
              <div className="mt-2 font-display text-2xl font-bold text-slate-900">
                {summary.activeDays}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Time Spent</span>
                <Clock size={16} className="text-sky-600" />
              </div>
              <div className="mt-2 font-display text-2xl font-bold text-slate-900">
                {totalMinutes} min
              </div>
            </div>
          </div>

          {/* Performance by Topic */}
          <section className="rounded-3xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-card)]">
            <h3 className="font-display text-base font-bold text-slate-800">Performance by Topic</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {topicStats.map((item) => (
                <div key={item.category} className="rounded-2xl border border-slate-100 bg-[#f7f8fc]/70 p-4">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                    <span>{item.category}</span>
                    <span className="text-slate-500">{item.count} runs</span>
                  </div>
                  <ProgressBar
                    value={item.avg}
                    max={100}
                    tone={item.avg >= 80 ? 'emerald' : 'violet'}
                    size="sm"
                    showPercent
                    className="mt-2.5"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Timeline */}
          <section className="space-y-3">
            <h3 className="font-display text-base font-bold text-slate-800">Recent Timeline</h3>
            {attempts.map((attempt) => {
              const isExpanded = expandedId === attempt.attemptId;
              const mod = PRACTICE_MODULES.find((m) => m.id === attempt.moduleId);
              const incorrect = attempt.totalQuestions - attempt.correctCount;

              return (
                <article
                  key={attempt.attemptId}
                  className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-[var(--shadow-card)]"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : attempt.attemptId)}
                    className="flex w-full flex-wrap items-center justify-between gap-4 p-5 text-left transition hover:bg-slate-50/70"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#f0efff] px-2.5 py-0.5 text-[11px] font-bold text-[#5146c8]">
                          {attempt.category}
                        </span>
                        <span className="text-xs text-slate-400">
                          {new Date(attempt.completedAt).toLocaleString()}
                        </span>
                      </div>
                      <h4 className="mt-1.5 font-display text-base font-bold text-slate-800">
                        {attempt.moduleTitle}
                      </h4>
                      <div className="mt-1 text-xs text-slate-500">
                        {attempt.correctCount} correct • {incorrect} missed • {attempt.durationSeconds}s
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1 rounded-xl bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700">
                        +{attempt.starsEarned} <Star size={13} className="fill-amber-400" />
                      </span>
                      <span
                        className={`rounded-xl px-3 py-1.5 font-display text-sm font-bold ${
                          attempt.scorePercent >= 80
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-indigo-50 text-[#5146c8]'
                        }`}
                      >
                        {attempt.scorePercent}%
                      </span>
                      <ChevronDown
                        size={16}
                        className={`text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                      />
                    </div>
                  </button>

                  {isExpanded && mod && (
                    <div className="border-t border-slate-100 bg-[#f7f8fc]/60 p-5 space-y-2.5">
                      {mod.questions.map((q, idx) => {
                        const ans = attempt.answers.find((a) => a.questionId === q.id);
                        const ok = ans?.isCorrect;
                        return (
                          <div
                            key={q.id}
                            className={`rounded-xl border p-3 text-xs ${
                              ok ? 'border-emerald-200 bg-white' : 'border-amber-200 bg-amber-50/40'
                            }`}
                          >
                            <div className="font-semibold text-slate-800">
                              {idx + 1}. {q.prompt}
                            </div>
                            <div className="mt-1 text-slate-600">
                              Your answer:{' '}
                              <span className="font-semibold">
                                {ans && ans.selectedIndex >= 0 ? q.options[ans.selectedIndex] : '—'}
                              </span>{' '}
                              • Correct:{' '}
                              <span className="font-semibold text-emerald-700">
                                {q.options[q.correctIndex]}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </article>
              );
            })}
          </section>
        </>
      )}
    </div>
  );
}
