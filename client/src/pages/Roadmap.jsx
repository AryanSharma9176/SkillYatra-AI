import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import API from '../services/api';
import RoadmapCard from '../components/RoadmapCard';
import { toast } from 'react-toastify';
import { BarChart3, CheckCircle2, Clock3, Flag, Route, Sparkles, Target, Trophy } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const StatPill = ({ icon: Icon, label, value, tone }) => (
  <motion.div
    variants={fadeUp}
    whileHover={{ y: -3 }}
    className="rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-4 shadow-lg shadow-black/5 backdrop-blur-xl"
  >
    <div className="flex items-center gap-3">
      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tone}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm text-[rgb(var(--muted))]">{label}</p>
        <p className="mt-1 truncate text-xl font-semibold text-[rgb(var(--text))]">{value}</p>
      </div>
    </div>
  </motion.div>
);

const Roadmap = () => {
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchRoadmap = async () => {
    try {
      const { data } = await API.get('/roadmap');
      setRoadmap(data);
    } catch (error) {
      console.error(error);
      toast.error('Failed to fetch roadmap');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoadmap();
  }, []);

  const handleStepCompletion = () => {
    fetchRoadmap();
  };

  const steps = roadmap?.steps || [];
  const completed = useMemo(() => steps.filter((step) => step.completed).length, [steps]);
  const totalSteps = steps.length;
  const progress = roadmap?.progress || 0;
  const activeIndex = Math.max(0, steps.findIndex((step) => !step.completed));
  const resolvedActiveIndex = activeIndex === -1 ? totalSteps - 1 : activeIndex;
  const remaining = Math.max(totalSteps - completed, 0);

  if (loading) {
    return (
      <div className="section-shell pt-28 pb-12 text-center text-[rgb(var(--muted))] sm:pt-32">
        Loading roadmap...
      </div>
    );
  }

  if (!roadmap) {
    return (
      <div className="section-shell pt-28 pb-12 text-center text-rose-500 sm:pt-32">
        Roadmap not found
      </div>
    );
  }

  const stats = [
    { icon: Route, label: 'Total milestones', value: totalSteps, tone: 'bg-indigo-500/15 text-indigo-500' },
    { icon: CheckCircle2, label: 'Completed', value: completed, tone: 'bg-emerald-500/15 text-emerald-500' },
    { icon: Clock3, label: 'Remaining', value: remaining, tone: 'bg-amber-500/15 text-amber-500' },
    { icon: BarChart3, label: 'Completion', value: `${Math.round(progress)}%`, tone: 'bg-sky-500/15 text-sky-500' },
  ];

  return (
    <div className="section-shell pt-28 pb-14 sm:pt-32">
      <motion.section
        initial="hidden"
        animate="show"
        variants={stagger}
        className="overflow-hidden rounded-[2rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.78)] p-6 shadow-2xl shadow-black/10 backdrop-blur-xl sm:p-8"
      >
        <div className="grid gap-8 xl:grid-cols-[1.25fr_0.75fr] xl:items-end">
          <motion.div variants={fadeUp}>
            <div className="flex flex-wrap items-center gap-3">
              <span className="badge-soft gap-2">
                <Sparkles className="h-4 w-4 text-indigo-500" />
                Learning Path
              </span>
              <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-500">
                {completed === totalSteps ? 'Completed' : 'In progress'}
              </span>
            </div>

            <h1 className="mt-6 text-balance text-3xl font-semibold tracking-tight text-[rgb(var(--text))] sm:text-5xl">
              {roadmap.goal} Roadmap
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-8 text-[rgb(var(--muted))]">
              Follow your AI-generated learning sequence, unlock milestones with quizzes, and keep every topic connected to practice, resources, and progress.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="rounded-3xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.36)] p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-[rgb(var(--muted))]">Roadmap progress</p>
                <p className="mt-2 text-4xl font-semibold tracking-tight text-[rgb(var(--text))]">{Math.round(progress)}%</p>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[rgb(var(--text))] text-[rgb(var(--bg))]">
                <Trophy className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-5 h-3 overflow-hidden rounded-full bg-[rgba(var(--text),0.08)]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.85, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-400"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-sm text-[rgb(var(--muted))]">
              <span>{completed} done</span>
              <span>{remaining} remaining</span>
            </div>
          </motion.div>
        </div>

        <motion.div variants={stagger} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatPill key={stat.label} {...stat} />
          ))}
        </motion.div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12, duration: 0.45 }}
        className="mt-8 rounded-[2rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.58)] p-5 shadow-xl shadow-black/5 backdrop-blur-xl sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="badge-soft gap-2">
              <Flag className="h-4 w-4 text-indigo-500" />
              Milestone timeline
            </p>
            <h2 className="mt-4 text-2xl font-semibold text-[rgb(var(--text))]">Your guided sequence</h2>
          </div>
          <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.36)] px-4 py-3 text-sm text-[rgb(var(--muted))]">
            Active milestone: <span className="font-semibold text-[rgb(var(--text))]">{Math.min(resolvedActiveIndex + 1, totalSteps)}</span>
          </div>
        </div>

        <div className="relative mt-8">
          <div className="absolute bottom-8 left-6 top-8 w-px bg-[rgb(var(--border))] lg:left-1/2 lg:-translate-x-1/2" />
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: `${totalSteps ? Math.max(progress, 8) : 0}%` }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="absolute left-6 top-8 w-px bg-gradient-to-b from-indigo-500 to-emerald-400 lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-7">
            {steps.map((step, index) => {
              const status = step.completed ? 'completed' : index === resolvedActiveIndex ? 'active' : 'locked';

              return (
                <RoadmapCard
                  key={step._id || index}
                  step={step}
                  index={index}
                  totalSteps={totalSteps}
                  status={status}
                  onStepComplete={handleStepCompletion}
                />
              );
            })}
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Roadmap;
