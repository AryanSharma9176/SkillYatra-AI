import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  Clock3,
  Flame,
  FolderGit2,
  Lightbulb,
  Plus,
  Route,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const ActionLink = ({ to, children, primary = false }) => (
  <Link
    to={to}
    className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
      primary
        ? 'bg-[rgb(var(--text))] text-[rgb(var(--bg))] shadow-lg shadow-slate-950/10'
        : 'border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] text-[rgb(var(--text))] hover:border-indigo-500/50 hover:bg-indigo-500/10'
    }`}
  >
    {children}
  </Link>
);

const StatCard = ({ icon: Icon, label, value, subtext, tone }) => (
  <motion.div
    variants={fadeUp}
    whileHover={{ y: -4 }}
    className="rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--card),0.76)] p-5 shadow-xl shadow-slate-950/5 backdrop-blur-xl transition-colors duration-300 hover:border-indigo-500/40"
  >
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-[rgb(var(--muted))]">{label}</p>
        <p className="mt-3 text-3xl font-semibold tracking-tight text-[rgb(var(--text))]">{value}</p>
        <p className="mt-1 text-sm text-[rgb(var(--muted))]">{subtext}</p>
      </div>
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${tone}`}>
        <Icon className="h-5 w-5" />
      </div>
    </div>
  </motion.div>
);

const ProgressRing = ({ progress }) => {
  const radius = 58;
  const stroke = 10;
  const normalizedRadius = radius - stroke * 0.5;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative flex h-40 w-40 items-center justify-center">
      <svg height={radius * 2} width={radius * 2} className="-rotate-90">
        <circle stroke="rgb(var(--border))" fill="transparent" strokeWidth={stroke} r={normalizedRadius} cx={radius} cy={radius} />
        <circle
          stroke="url(#dashboardProgressGradient)"
          fill="transparent"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          style={{ strokeDashoffset }}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <defs>
          <linearGradient id="dashboardProgressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="55%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute text-center">
        <p className="text-4xl font-semibold tracking-tight text-[rgb(var(--text))]">{Math.round(progress)}%</p>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.22em] text-[rgb(var(--muted))]">Progress</p>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const { user } = useAuth();
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoadmap = async () => {
      try {
        const { data } = await API.get('/roadmap');
        setRoadmap(data);
      } catch (error) {
        console.error('Failed to fetch roadmap', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRoadmap();
  }, []);

  const roadmapSteps = roadmap?.steps || [];
  const completedSteps = roadmapSteps.filter((step) => step.completed);
  const activeSteps = roadmapSteps.filter((step) => !step.completed);
  const progress = roadmap?.progress || 0;
  const firstName = user?.name?.split(' ')[0] || 'Learner';

  const stats = useMemo(() => [
    {
      icon: Route,
      label: 'Roadmaps Generated',
      value: roadmap ? '1' : '0',
      subtext: roadmap ? 'Active personalized path' : 'Create your first path',
      tone: 'bg-indigo-500/15 text-indigo-500',
    },
    {
      icon: CheckCircle2,
      label: 'Completed Topics',
      value: `${completedSteps.length}/${roadmapSteps.length || 0}`,
      subtext: completedSteps.length ? 'Milestones completed' : 'Start with your first step',
      tone: 'bg-emerald-500/15 text-emerald-500',
    },
    {
      icon: Flame,
      label: 'Learning Streak',
      value: `${user?.streak || 0} days`,
      subtext: 'Consistency creates progress',
      tone: 'bg-amber-500/15 text-amber-500',
    },
    {
      icon: BarChart3,
      label: 'Progress Percentage',
      value: `${Math.round(progress)}%`,
      subtext: 'Across your roadmap',
      tone: 'bg-sky-500/15 text-sky-500',
    },
  ], [completedSteps.length, progress, roadmap, roadmapSteps.length, user?.streak]);

  const recommendations = useMemo(() => {
    const nextTopics = activeSteps.slice(0, 3).map((step, index) => ({
      title: step.title,
      text: step.description || `Focus on this milestone before moving to step ${index + 2}.`,
      icon: Target,
    }));

    if (nextTopics.length) return nextTopics;

    return [
      { title: 'Generate a focused roadmap', text: 'Choose a goal and level so SkillYatra AI can create your next learning path.', icon: Route },
      { title: 'Ask the AI mentor', text: 'Use mentor chat to turn broad goals into a concrete weekly study plan.', icon: BrainCircuit },
      { title: 'Build proof of learning', text: 'Pick one portfolio project that demonstrates your newest skill.', icon: FolderGit2 },
    ];
  }, [activeSteps]);

  const activityItems = useMemo(() => {
    const completedActivity = completedSteps.slice(-2).reverse().map((step) => ({
      title: `Completed ${step.title}`,
      meta: step.duration || 'Learning milestone',
      icon: CheckCircle2,
    }));

    return [
      ...completedActivity,
      {
        title: roadmap ? `${roadmap.goal} roadmap generated` : 'Dashboard opened',
        meta: roadmap ? `${roadmapSteps.length} topics planned` : 'Ready for your first roadmap',
        icon: Sparkles,
      },
      {
        title: 'Project momentum unlocked',
        meta: 'Use projects to turn lessons into portfolio proof',
        icon: Trophy,
      },
    ].slice(0, 4);
  }, [completedSteps, roadmap, roadmapSteps.length]);

  const achievements = [
    {
      label: 'Path Starter',
      value: roadmap ? 'Unlocked' : 'Pending',
      icon: Route,
      active: Boolean(roadmap),
    },
    {
      label: 'Topic Finisher',
      value: completedSteps.length > 0 ? `${completedSteps.length} done` : 'Pending',
      icon: CheckCircle2,
      active: completedSteps.length > 0,
    },
    {
      label: 'Momentum Builder',
      value: `${user?.streak || 0} day streak`,
      icon: Flame,
      active: (user?.streak || 0) > 0,
    },
  ];

  if (loading) {
    return (
      <div className="section-shell pt-28 pb-12 text-center text-[rgb(var(--muted))] sm:pt-32">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="section-shell pt-28 pb-12 sm:pt-32">
      <motion.section
        initial="hidden"
        animate="show"
        variants={stagger}
        className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]"
      >
        <motion.div variants={fadeUp} className="rounded-[2rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.78)] p-6 shadow-2xl shadow-slate-950/10 backdrop-blur-xl sm:p-8">
          <div className="flex flex-wrap items-center gap-3 text-sm text-[rgb(var(--muted))]">
            <span className="badge-soft gap-2">
              <Sparkles className="h-4 w-4 text-indigo-500" />
              Welcome back
            </span>
            <span>{user?.name || 'Learner'}</span>
            <span className="hidden sm:inline">/</span>
            <span className="hidden items-center gap-2 sm:inline-flex">
              <Clock3 className="h-4 w-4" />
              AI-guided learning summary
            </span>
          </div>

          <div className="mt-6 max-w-3xl">
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-[rgb(var(--text))] sm:text-5xl">
              {roadmap ? `${firstName}, your ${roadmap.goal} roadmap is moving.` : `${firstName}, create your first AI learning path.`}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[rgb(var(--muted))]">
              {roadmap
                ? `You have completed ${completedSteps.length} of ${roadmapSteps.length} topics. The next best move is to focus on ${activeSteps[0]?.title || 'a project milestone'}.`
                : 'Generate a roadmap to unlock progress tracking, next-step recommendations, resources, and project momentum in one workspace.'}
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-indigo-500/20 bg-indigo-500/10 p-4">
            <div className="flex gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-500">
                <Lightbulb className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-[rgb(var(--text))]">AI insight</p>
                <p className="mt-1 text-sm leading-6 text-[rgb(var(--muted))]">
                  {roadmap
                    ? progress >= 70
                      ? 'You are close to the finish line. Pair your remaining topics with one portfolio-ready build.'
                      : 'Stay focused on the next two topics before adding new resources. Depth beats tab-hopping.'
                    : 'Start with one clear goal and a realistic weekly pace. The dashboard gets smarter after your roadmap exists.'}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <ActionLink to="/onboarding" primary>
              <Plus className="h-4 w-4" />
              Generate New Roadmap
            </ActionLink>
            <ActionLink to="/chat">
              <BrainCircuit className="h-4 w-4" />
              Open AI Mentor
            </ActionLink>
            <ActionLink to="/resources">
              <BookOpen className="h-4 w-4" />
              Browse Resources
            </ActionLink>
            <ActionLink to="/projects">
              <FolderGit2 className="h-4 w-4" />
              View Projects
            </ActionLink>
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="rounded-[2rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.78)] p-6 shadow-2xl shadow-slate-950/10 backdrop-blur-xl sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[rgb(var(--muted))]">Current roadmap</p>
              <h2 className="mt-2 text-2xl font-semibold text-[rgb(var(--text))]">{roadmap?.goal || 'No roadmap yet'}</h2>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500">
              <Zap className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <ProgressRing progress={progress} />
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.38)] p-4">
              <p className="text-2xl font-semibold text-[rgb(var(--text))]">{completedSteps.length}</p>
              <p className="mt-1 text-sm text-[rgb(var(--muted))]">Completed</p>
            </div>
            <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.38)] p-4">
              <p className="text-2xl font-semibold text-[rgb(var(--text))]">{activeSteps.length}</p>
              <p className="mt-1 text-sm text-[rgb(var(--muted))]">Remaining</p>
            </div>
          </div>
        </motion.div>
      </motion.section>

      <motion.section
        initial="hidden"
        animate="show"
        variants={stagger}
        className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4"
      >
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </motion.section>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <motion.section
          initial="hidden"
          animate="show"
          variants={stagger}
          className="rounded-[2rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.76)] p-6 shadow-xl shadow-slate-950/5 backdrop-blur-xl sm:p-8"
        >
          <motion.div variants={fadeUp} className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="badge-soft">Learning progress</p>
              <h2 className="mt-4 text-2xl font-semibold text-[rgb(var(--text))]">Completion overview</h2>
              <p className="mt-2 text-sm leading-6 text-[rgb(var(--muted))]">
                Track the active roadmap and keep your next learning decision obvious.
              </p>
            </div>
            <ActionLink to="/roadmap">
              Open Roadmap <ArrowRight className="h-4 w-4" />
            </ActionLink>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-7">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-[rgb(var(--text))]">{roadmap?.goal || 'Roadmap progress'}</span>
              <span className="text-[rgb(var(--muted))]">{Math.round(progress)}%</span>
            </div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-[rgba(var(--text),0.08)]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-400"
              />
            </div>
          </motion.div>

          <div className="mt-7 space-y-3">
            <AnimatePresence mode="popLayout">
              {(roadmapSteps.length ? roadmapSteps.slice(0, 4) : [
                { _id: 'empty-1', title: 'Generate your first roadmap', duration: 'Start here', completed: false },
                { _id: 'empty-2', title: 'Ask the AI mentor for guidance', duration: 'Next step', completed: false },
              ]).map((step, index) => (
                <motion.div
                  key={step._id || step.title}
                  layout
                  variants={fadeUp}
                  className="rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.36)] p-4 transition-all duration-300 hover:border-indigo-500/40 hover:bg-indigo-500/10"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[rgb(var(--muted))]">Topic {index + 1}</p>
                      <p className="mt-1 truncate font-semibold text-[rgb(var(--text))]">{step.title}</p>
                      <p className="mt-1 text-sm text-[rgb(var(--muted))]">{step.duration || 'Self-paced'}</p>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${step.completed ? 'bg-emerald-500/15 text-emerald-500' : 'bg-indigo-500/15 text-indigo-500'}`}>
                      {step.completed ? 'Done' : 'Next'}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.section>

        <motion.section
          initial="hidden"
          animate="show"
          variants={stagger}
          className="rounded-[2rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.76)] p-6 shadow-xl shadow-slate-950/5 backdrop-blur-xl sm:p-8"
        >
          <motion.div variants={fadeUp} className="flex items-start justify-between gap-4">
            <div>
              <p className="badge-soft">AI recommendations</p>
              <h2 className="mt-4 text-2xl font-semibold text-[rgb(var(--text))]">Suggested next moves</h2>
            </div>
            <Sparkles className="h-5 w-5 text-indigo-500" />
          </motion.div>

          <div className="mt-7 space-y-3">
            {recommendations.map(({ title, text, icon: Icon }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                whileHover={{ x: 4 }}
                className="rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.36)] p-4 transition-colors duration-300 hover:border-indigo-500/40 hover:bg-indigo-500/10"
              >
                <div className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-500">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-[rgb(var(--text))]">{title}</p>
                    <p className="mt-1 text-sm leading-6 text-[rgb(var(--muted))]">{text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <motion.section
          initial="hidden"
          animate="show"
          variants={stagger}
          className="rounded-[2rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.76)] p-6 shadow-xl shadow-slate-950/5 backdrop-blur-xl sm:p-8"
        >
          <motion.div variants={fadeUp}>
            <p className="badge-soft">Recent activity</p>
            <h2 className="mt-4 text-2xl font-semibold text-[rgb(var(--text))]">Learning timeline</h2>
          </motion.div>

          <div className="mt-7 space-y-4">
            {activityItems.map(({ title, meta, icon: Icon }, index) => (
              <motion.div key={`${title}-${index}`} variants={fadeUp} className="relative flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgb(var(--text))] text-[rgb(var(--bg))]">
                    <Icon className="h-4 w-4" />
                  </div>
                  {index < activityItems.length - 1 ? <div className="mt-2 h-10 w-px bg-[rgb(var(--border))]" /> : null}
                </div>
                <div className="min-w-0 pb-3">
                  <p className="font-semibold text-[rgb(var(--text))]">{title}</p>
                  <p className="mt-1 text-sm text-[rgb(var(--muted))]">{meta}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial="hidden"
          animate="show"
          variants={stagger}
          className="rounded-[2rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.76)] p-6 shadow-xl shadow-slate-950/5 backdrop-blur-xl sm:p-8"
        >
          <motion.div variants={fadeUp} className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="badge-soft">Achievements</p>
              <h2 className="mt-4 text-2xl font-semibold text-[rgb(var(--text))]">Badges and XP</h2>
              <p className="mt-2 text-sm leading-6 text-[rgb(var(--muted))]">
                XP grows as you complete topics, keep streaks, and turn learning into projects.
              </p>
            </div>
            <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.36)] px-4 py-3 text-right">
              <p className="text-2xl font-semibold text-[rgb(var(--text))]">{completedSteps.length * 120 + (user?.streak || 0) * 25}</p>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[rgb(var(--muted))]">XP</p>
            </div>
          </motion.div>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {achievements.map(({ label, value, icon: Icon, active }) => (
              <motion.div
                key={label}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className={`rounded-2xl border p-4 text-center transition-all duration-300 ${
                  active
                    ? 'border-indigo-500/40 bg-indigo-500/10'
                    : 'border-[rgb(var(--border))] bg-[rgba(var(--bg),0.36)]'
                }`}
              >
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[rgb(var(--text))] text-[rgb(var(--bg))]">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-4 font-semibold text-[rgb(var(--text))]">{label}</p>
                <p className="mt-1 text-sm text-[rgb(var(--muted))]">{value}</p>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeUp} className="mt-7 rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.36)] p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-[rgb(var(--text))]">Milestone level</span>
              <span className="text-[rgb(var(--muted))]">{Math.min(100, completedSteps.length * 12 + progress / 2).toFixed(0)}%</span>
            </div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-[rgba(var(--text),0.08)]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 via-indigo-500 to-emerald-400"
                style={{ width: `${Math.min(100, completedSteps.length * 12 + progress / 2)}%` }}
              />
            </div>
          </motion.div>
        </motion.section>
      </div>
    </div>
  );
};

export default Dashboard;
