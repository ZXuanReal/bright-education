import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  Zap,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BrightyMascot, type MascotMood } from '../components/ui/BrightyMascot';
import { PageHeader } from '../components/ui/PageHeader';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useAuth } from '../contexts/AuthContext';
import {
  computePracticeSummary,
  loadPracticeHistory,
  PRACTICE_MODULES,
  savePracticeAttempt,
  type PracticeAnswerRecord,
  type PracticeAttempt,
  type PracticeCategory,
  type PracticeDifficulty,
  type PracticeModule,
} from '../services/practiceStore';

const categoryStyles: Record<PracticeCategory, { badge: string; accent: string; iconBg: string }> = {
  Vocabulary: {
    badge: 'bg-sky-50 text-sky-700 ring-sky-200',
    accent: 'from-sky-400 to-blue-500',
    iconBg: 'bg-sky-100 text-sky-600',
  },
  Grammar: {
    badge: 'bg-[#f0efff] text-[#5146c8] ring-indigo-200',
    accent: 'from-[#635bdb] to-[#8b5cf6]',
    iconBg: 'bg-indigo-100 text-[#635bdb]',
  },
  Phonics: {
    badge: 'bg-pink-50 text-pink-700 ring-pink-200',
    accent: 'from-pink-400 to-rose-500',
    iconBg: 'bg-pink-100 text-pink-600',
  },
  Reading: {
    badge: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    accent: 'from-emerald-400 to-teal-500',
    iconBg: 'bg-emerald-100 text-emerald-600',
  },
};

const difficultyLabels: Record<PracticeDifficulty, { label: string; style: string }> = {
  Beginner: { label: 'Beginner – Easy', style: 'bg-emerald-50 text-emerald-700' },
  Explorer: { label: 'Explorer – Medium', style: 'bg-amber-50 text-amber-700' },
  Champion: { label: 'Champion – Advanced', style: 'bg-violet-50 text-violet-700' },
};

const encouragingCorrect = [
  "Great job! You're getting smarter every day!",
  "Excellent! You're a little learning champion!",
  'Awesome! Brighty is cheering for you!',
];

const encouragingGentle = [
  "Almost there! Let's read the helpful tip below!",
  'Nice try! Every mistake helps your brain grow stronger!',
];

export function ExercisesPage() {
  const { user } = useAuth();
  const [attempts, setAttempts] = useState<PracticeAttempt[]>(() => loadPracticeHistory(user?.id));
  const [selectedCategory, setSelectedCategory] = useState<'All' | PracticeCategory>('All');

  // Active workspace state
  const [activeModule, setActiveModule] = useState<PracticeModule | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState(false);
  const [startedAt, setStartedAt] = useState<number>(Date.now());
  const [completedAttempt, setCompletedAttempt] = useState<PracticeAttempt | null>(null);
  const [reviewMode, setReviewMode] = useState(false);

  const summary = useMemo(() => computePracticeSummary(attempts), [attempts]);

  const filteredModules = useMemo(() => {
    if (selectedCategory === 'All') return PRACTICE_MODULES;
    return PRACTICE_MODULES.filter((mod) => mod.category === selectedCategory);
  }, [selectedCategory]);

  const bestScoreByModule = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of attempts) {
      map[item.moduleId] = Math.max(map[item.moduleId] ?? 0, item.scorePercent);
    }
    return map;
  }, [attempts]);

  const startModule = (mod: PracticeModule) => {
    setActiveModule(mod);
    setCurrentIndex(0);
    setSelectedAnswers({});
    setCheckedQuestions({});
    setShowHint(false);
    setStartedAt(Date.now());
    setCompletedAttempt(null);
    setReviewMode(false);
  };

  const exitWorkspace = () => {
    setActiveModule(null);
    setCompletedAttempt(null);
    setReviewMode(false);
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (checkedQuestions[questionId]) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
    setCheckedQuestions((prev) => ({ ...prev, [questionId]: true }));
  };

  const handleFinishModule = () => {
    if (!activeModule) return;
    const durationSeconds = Math.max(5, Math.round((Date.now() - startedAt) / 1000));
    const answerRecords: PracticeAnswerRecord[] = activeModule.questions.map((q) => {
      const selected = selectedAnswers[q.id] ?? -1;
      return {
        questionId: q.id,
        selectedIndex: selected,
        isCorrect: selected === q.correctIndex,
      };
    });
    const correctCount = answerRecords.filter((a) => a.isCorrect).length;
    const totalQuestions = activeModule.questions.length;
    const scorePercent = Math.round((correctCount / totalQuestions) * 100);
    const starsEarned =
      scorePercent >= 90
        ? activeModule.rewardStars
        : scorePercent >= 60
          ? Math.max(1, activeModule.rewardStars - 1)
          : 1;
    const xpEarned = Math.max(15, Math.round((activeModule.rewardXp * scorePercent) / 100));

    const attempt: PracticeAttempt = {
      attemptId: `${activeModule.id}-${Date.now()}`,
      moduleId: activeModule.id,
      moduleTitle: activeModule.title,
      category: activeModule.category,
      difficulty: activeModule.difficulty,
      completedAt: new Date().toISOString(),
      durationSeconds,
      totalQuestions,
      correctCount,
      scorePercent,
      starsEarned,
      xpEarned,
      answers: answerRecords,
    };

    const nextHistory = savePracticeAttempt(user?.id, attempt);
    setAttempts(nextHistory);
    setCompletedAttempt(attempt);
  };

  // --- 1. COMPLETION SCREEN ---
  if (activeModule && completedAttempt) {
    const incorrectCount = completedAttempt.totalQuestions - completedAttempt.correctCount;
    const minutes = Math.floor(completedAttempt.durationSeconds / 60);
    const seconds = completedAttempt.durationSeconds % 60;
    const timeLabel = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;

    return (
      <div className="mx-auto max-w-3xl space-y-6 animate-pop-in">
        <section className="relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-gradient-to-br from-white via-[#faf8ff] to-amber-50/40 p-6 text-center shadow-[var(--shadow-card)] sm:p-10">
          <div className="mx-auto flex justify-center">
            <BrightyMascot mood="celebrating" size="lg" />
          </div>

          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold text-amber-800">
            <Trophy size={14} />
            Adventure Completed!
          </div>

          <h2 className="mt-3 font-display text-2xl font-bold text-[var(--color-text-primary)] sm:text-3xl">
            {completedAttempt.scorePercent >= 80
              ? 'Fantastic Work, Little Champion!'
              : 'Great Effort! Keep Shining!'}
          </h2>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            You finished <span className="font-semibold text-slate-800">{activeModule.title}</span>
          </p>

          {/* Earned Rewards */}
          <div className="mt-6 grid gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-indigo-100 bg-white p-4 shadow-xs">
              <div className="text-xs font-semibold text-slate-500">Final Score</div>
              <div className="mt-1 font-display text-2xl font-bold text-[#635bdb]">
                {completedAttempt.scorePercent}%
              </div>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-xs">
              <div className="text-xs font-semibold text-slate-500">Correct / Missed</div>
              <div className="mt-1 font-display text-2xl font-bold text-emerald-600">
                {completedAttempt.correctCount}{' '}
                <span className="text-base font-semibold text-slate-400">/ {incorrectCount}</span>
              </div>
            </div>
            <div className="rounded-2xl border border-amber-100 bg-white p-4 shadow-xs">
              <div className="text-xs font-semibold text-slate-500">Stars Earned</div>
              <div className="mt-1 inline-flex items-center justify-center gap-1 font-display text-2xl font-bold text-amber-500">
                +{completedAttempt.starsEarned}
                <Star size={18} className="fill-amber-400" />
              </div>
            </div>
            <div className="rounded-2xl border border-sky-100 bg-white p-4 shadow-xs">
              <div className="text-xs font-semibold text-slate-500">Time &amp; XP</div>
              <div className="mt-1 font-display text-lg font-bold text-sky-600">
                +{completedAttempt.xpEarned} XP
              </div>
              <div className="text-[11px] text-slate-400">{timeLabel}</div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setReviewMode((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-2xl border border-[var(--color-border)] bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50"
            >
              <BookOpen size={16} />
              {reviewMode ? 'Hide Review' : 'Review Answers'}
            </button>
            <button
              type="button"
              onClick={() => startModule(activeModule)}
              className="inline-flex items-center gap-2 rounded-2xl border border-indigo-200 bg-[#f0efff] px-5 py-3 text-sm font-semibold text-[#5146c8] transition hover:bg-indigo-100"
            >
              <RotateCcw size={16} />
              Play Again
            </button>
            <button
              type="button"
              onClick={exitWorkspace}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#635bdb] to-[#7c3aed] px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-indigo-500/25 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              Return to Learning
              <ArrowRight size={16} />
            </button>
          </div>
        </section>

        {reviewMode && (
          <section className="space-y-3 rounded-3xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-card)]">
            <h3 className="font-display text-lg font-bold text-slate-800">Answer Review</h3>
            {activeModule.questions.map((q, idx) => {
              const chosen = selectedAnswers[q.id];
              const isCorrect = chosen === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className={`rounded-2xl border p-4 ${
                    isCorrect ? 'border-emerald-200 bg-emerald-50/40' : 'border-amber-200 bg-amber-50/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-sm font-semibold text-slate-800">
                      {idx + 1}. {q.prompt}
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        isCorrect ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {isCorrect ? 'Correct' : 'Needs Review'}
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-slate-600">
                    Your answer: <span className="font-semibold">{q.options[chosen] ?? '—'}</span> • Correct answer:{' '}
                    <span className="font-semibold text-emerald-700">{q.options[q.correctIndex]}</span>
                  </div>
                  <div className="mt-1 text-xs text-slate-500">{q.explanation}</div>
                </div>
              );
            })}
          </section>
        )}
      </div>
    );
  }

  // --- 2. ACTIVE EXERCISE WORKSPACE ---
  if (activeModule) {
    const question = activeModule.questions[currentIndex];
    const total = activeModule.questions.length;
    const isChecked = Boolean(checkedQuestions[question.id]);
    const chosenIndex = selectedAnswers[question.id];
    const isCorrect = isChecked && chosenIndex === question.correctIndex;
    const allAnswered = activeModule.questions.every((q) => checkedQuestions[q.id]);

    const mascotMood: MascotMood = !isChecked
      ? 'thinking'
      : isCorrect
        ? 'excited'
        : 'encouraging';

    const mascotText = !isChecked
      ? 'Take your time! Pick the best answer below.'
      : isCorrect
        ? encouragingCorrect[currentIndex % encouragingCorrect.length]
        : encouragingGentle[currentIndex % encouragingGentle.length];

    return (
      <div className="mx-auto max-w-3xl space-y-5 animate-pop-in">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={exitWorkspace}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            <ArrowLeft size={14} />
            Back to Exercises
          </button>

          <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
            <span className={`rounded-full px-3 py-1 ring-1 ring-inset ${categoryStyles[activeModule.category].badge}`}>
              {activeModule.category}
            </span>
            <span className="rounded-full bg-amber-50 px-3 py-1 text-amber-700">
              +{activeModule.rewardStars} ★
            </span>
          </div>
        </div>

        {/* Progress */}
        <div className="rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-xs">
          <ProgressBar
            value={Object.keys(checkedQuestions).length}
            max={total}
            tone="violet"
            size="md"
            label={`${activeModule.title} • Question ${currentIndex + 1} of ${total}`}
            showPercent
          />
        </div>

        {/* Question Card */}
        <section className="rounded-3xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#f0efff] px-3 py-1 text-xs font-bold text-[#5146c8]">
              Question {currentIndex + 1}
            </span>
            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 transition hover:bg-amber-100"
            >
              <Lightbulb size={14} />
              {showHint ? 'Hide Hint' : 'Need a Hint?'}
            </button>
          </div>

          <h2 className="mt-4 font-display text-xl font-bold leading-snug text-[var(--color-text-primary)] sm:text-2xl">
            {question.prompt}
          </h2>

          {showHint && (
            <div className="mt-3 flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-2.5 text-xs font-medium text-amber-800">
              <HelpCircle size={15} className="shrink-0" />
              <span>{question.hint}</span>
            </div>
          )}

          {/* Answer Buttons */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {question.options.map((option, idx) => {
              const isSelected = chosenIndex === idx;
              const isRightOption = idx === question.correctIndex;

              let buttonStyle =
                'border-[var(--color-border)] bg-[#f7f8fc]/70 text-slate-800 hover:border-[#635bdb]/50 hover:bg-[#f0efff]/60';
              if (isChecked) {
                if (isRightOption) {
                  buttonStyle = 'border-emerald-400 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-200';
                } else if (isSelected) {
                  buttonStyle = 'border-amber-300 bg-amber-50 text-amber-900';
                } else {
                  buttonStyle = 'border-slate-200 bg-slate-50/50 text-slate-400';
                }
              }

              return (
                <button
                  key={option}
                  type="button"
                  disabled={isChecked}
                  onClick={() => handleSelectOption(question.id, idx)}
                  className={`flex min-h-[60px] items-center gap-3.5 rounded-2xl border-2 px-4 py-3.5 text-left text-base font-semibold transition-all duration-150 ${buttonStyle} ${
                    !isChecked ? 'active:scale-[0.98]' : ''
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                      isChecked && isRightOption
                        ? 'bg-emerald-500 text-white'
                        : isChecked && isSelected
                          ? 'bg-amber-400 text-slate-900'
                          : 'bg-white text-[#635bdb] shadow-xs'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="flex-1">{option}</span>
                  {isChecked && isRightOption && (
                    <CheckCircle2 size={20} className="shrink-0 text-emerald-600 animate-star-pop" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Mascot Live Feedback */}
          <div
            className={`mt-6 rounded-2xl border p-4 transition-colors ${
              !isChecked
                ? 'border-indigo-100 bg-[#f7f7fc]'
                : isCorrect
                  ? 'border-emerald-200 bg-emerald-50/70'
                  : 'border-amber-200 bg-amber-50/70'
            }`}
          >
            <BrightyMascot
              mood={mascotMood}
              size="sm"
              message={mascotText}
              subMessage={isChecked ? question.explanation : undefined}
            />
          </div>

          {/* Navigation Controls */}
          <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => {
                setCurrentIndex((i) => Math.max(0, i - 1));
                setShowHint(false);
              }}
              className="inline-flex items-center gap-2 rounded-2xl border border-[var(--color-border)] bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
            >
              <ArrowLeft size={16} />
              Previous
            </button>

            {currentIndex < total - 1 ? (
              <button
                type="button"
                disabled={!isChecked}
                onClick={() => {
                  setCurrentIndex((i) => Math.min(total - 1, i + 1));
                  setShowHint(false);
                }}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#635bdb] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#5146c8] disabled:opacity-40"
              >
                Next Question
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleFinishModule}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#16a477] to-emerald-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-105 disabled:opacity-40"
              >
                <Sparkles size={16} />
                Finish &amp; Collect Stars
              </button>
            )}
          </div>
        </section>
      </div>
    );
  }

  // --- 3. EXERCISE SELECTION INTERFACE ---
  const starsNeededForBadge = Math.max(0, 10 - summary.totalStars);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Interactive Practice Lab"
        title="Bài tập & Thử thách"
        description="Choose a fun English adventure, answer questions with Brighty, and earn stars & XP!"
        actions={
          <Link
            to="/exercise-history"
            className="inline-flex items-center gap-2 rounded-2xl border border-[var(--color-border)] bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50"
          >
            <Clock size={15} />
            View History ({summary.totalCompleted})
          </Link>
        }
      />

      {/* Gamification & Mascot Banner */}
      <section className="rounded-3xl border border-[var(--color-border)] bg-gradient-to-br from-white via-[#faf8ff] to-[#fef9eb] p-5 shadow-[var(--shadow-card)] sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <BrightyMascot
            mood="happy"
            size="md"
            message={
              starsNeededForBadge > 0
                ? `Collect ${starsNeededForBadge} more stars to unlock your Star Collector badge!`
                : 'Woohoo! You unlocked the Star Collector badge! Keep exploring!'
            }
            subMessage="Progress is saved locally in your browser while backend exercise sync is prepared."
          />

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50/80 px-4 py-2.5">
              <Star size={18} className="fill-amber-400 text-amber-500" />
              <div>
                <div className="text-[11px] font-semibold text-amber-700">Stars</div>
                <div className="font-display text-base font-bold text-amber-900">{summary.totalStars}</div>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-2xl border border-indigo-200 bg-[#f0efff] px-4 py-2.5">
              <Zap size={18} className="text-[#635bdb]" />
              <div>
                <div className="text-[11px] font-semibold text-[#5146c8]">Total XP</div>
                <div className="font-display text-base font-bold text-slate-900">
                  {summary.totalXp} (Lv.{summary.level})
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Topic Filters */}
      <div className="flex flex-wrap gap-2">
        {(['All', 'Vocabulary', 'Grammar', 'Phonics', 'Reading'] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-2xl px-4 py-2 text-xs font-bold transition ${
              selectedCategory === cat
                ? 'bg-[#635bdb] text-white shadow-sm'
                : 'border border-[var(--color-border)] bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Learning Journey Cards */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredModules.map((mod) => {
          const catStyle = categoryStyles[mod.category];
          const diff = difficultyLabels[mod.difficulty];
          const bestScore = bestScoreByModule[mod.id];

          return (
            <article
              key={mod.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
            >
              <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${catStyle.accent}`} />

              <div>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className={`rounded-full px-3 py-1 text-[11px] font-bold ring-1 ring-inset ${catStyle.badge}`}>
                    {mod.category}
                  </span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${diff.style}`}>
                    {diff.label}
                  </span>
                </div>

                <h3 className="mt-3.5 font-display text-lg font-bold text-[var(--color-text-primary)]">
                  {mod.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {mod.description}
                </p>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Clock size={13} /> ~{mod.estimatedMinutes} min
                  </span>
                  <span>• {mod.questions.length} questions</span>
                  <span className="inline-flex items-center gap-1 text-amber-600">
                    • {mod.rewardStars} <Star size={12} className="fill-amber-400" /> (+{mod.rewardXp} XP)
                  </span>
                </div>

                {bestScore !== undefined && (
                  <ProgressBar
                    value={bestScore}
                    max={100}
                    tone="emerald"
                    size="sm"
                    label="Best Score"
                    showPercent
                  />
                )}

                <button
                  type="button"
                  onClick={() => startModule(mod)}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#635bdb] to-[#7c3aed] px-4 py-3 text-sm font-semibold text-white shadow-sm transition group-hover:brightness-105"
                >
                  <Sparkles size={15} />
                  {bestScore !== undefined ? 'Practice Again' : 'Start Adventure'}
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
