import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../services/api';
import { BrainCircuit, Clock3, Code2, Lock, Shield, Smartphone, Sparkles, Workflow } from 'lucide-react';

const goals = [
  { label: 'Web Development', icon: Code2 },
  { label: 'Mobile Development', icon: Smartphone },
  { label: 'Machine Learning', icon: BrainCircuit },
  { label: 'Data Science', icon: Sparkles },
  { label: 'Cybersecurity', icon: Shield },
  { label: 'DevOps & Cloud', icon: Workflow },
];

const levels = [
  { label: 'Beginner', hint: 'Start from fundamentals' },
  { label: 'Intermediate', hint: 'Build deeper systems' },
  { label: 'Advanced', hint: 'Ship production-ready work' },
];

const times = [
  { label: '2 hrs/week', value: '2 hrs/week' },
  { label: '5 hrs/week', value: '5 hrs/week' },
  { label: '10+ hrs/week', value: '10+ hrs/week' },
];

const optionClass = (selected = false) => (
  `group rounded-2xl border p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/50 hover:bg-indigo-500/10 ${
    selected
      ? 'border-indigo-500/60 bg-indigo-500/10 shadow-lg shadow-indigo-500/10'
      : 'border-[rgb(var(--border))] bg-[rgba(var(--bg),0.34)]'
  }`
);

const Onboarding = () => {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState('');
  const [level, setLevel] = useState('');
  const [hoursPerWeek, setHoursPerWeek] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGenerateRoadmap = async () => {
    if (!goal || !level || !hoursPerWeek) {
      toast.error('Please complete all steps.');
      return;
    }
    setLoading(true);
    try {
      await API.post('/roadmap/generate', { goal, level, hoursPerWeek });
      toast.success('Roadmap generated successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to generate roadmap.');
    } finally {
      setLoading(false);
    }
  };

  const progressLabel = useMemo(() => `${step} / 3`, [step]);

  return (
    <div className="section-shell pt-28 pb-12 sm:pt-32 sm:pb-16">
      <div className="mx-auto max-w-5xl">
        <div className="glass-card overflow-hidden p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow">Onboarding</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[rgb(var(--text))] sm:text-4xl">
                Let&apos;s build your AI learning path
              </h1>
              <p className="mt-3 max-w-2xl leading-7 text-[rgb(var(--muted))]">
                Choose a goal, a level, and your study cadence. SkillYatra AI will generate a roadmap tailored to your time and ambition.
              </p>
            </div>
            <div className="hidden rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.34)] px-4 py-3 text-right sm:block">
              <p className="eyebrow">Progress</p>
              <p className="mt-1 text-2xl font-semibold text-[rgb(var(--text))]">{progressLabel}</p>
            </div>
          </div>

          <div className="mt-8 grid gap-2 sm:grid-cols-3">
            {['Goal', 'Level', 'Time'].map((label, index) => {
              const active = step >= index + 1;
              return (
                <div key={label} className={`rounded-2xl border px-4 py-3 text-sm font-medium transition-all ${active ? 'border-indigo-500/40 bg-indigo-500/10 text-[rgb(var(--text))]' : 'border-[rgb(var(--border))] bg-[rgba(var(--bg),0.34)] text-[rgb(var(--muted))]'}`}>
                  Step {index + 1}: {label}
                </div>
              );
            })}
          </div>

          {step === 1 ? (
            <motion.div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {goals.map(({ label, icon: Icon }) => (
                <button key={label} type="button" onClick={() => { setGoal(label); setStep(2); }} className={optionClass(goal === label)}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-500 transition-all duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-lg font-semibold text-[rgb(var(--text))]">{label}</p>
                  <p className="mt-1 text-sm leading-6 text-[rgb(var(--muted))]">Custom roadmap generation for {label.toLowerCase()}.</p>
                </button>
              ))}
            </motion.div>
          ) : null}

          {step === 2 ? (
            <motion.div className="mt-8 grid gap-4 md:grid-cols-3" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              {levels.map(({ label, hint }) => (
                <button key={label} type="button" onClick={() => { setLevel(label); setStep(3); }} className={optionClass(level === label)}>
                  <p className="text-lg font-semibold text-[rgb(var(--text))]">{label}</p>
                  <p className="mt-1 text-sm leading-6 text-[rgb(var(--muted))]">{hint}</p>
                </button>
              ))}
              <button type="button" onClick={() => setStep(1)} className={optionClass()}>
                <p className="flex items-center gap-2 text-lg font-semibold text-[rgb(var(--text))]"><Lock className="h-4 w-4" /> Back</p>
                <p className="mt-1 text-sm leading-6 text-[rgb(var(--muted))]">Change your learning goal.</p>
              </button>
            </motion.div>
          ) : null}

          {step === 3 ? (
            <motion.div className="mt-8 grid gap-4 md:grid-cols-3" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              {times.map(({ label, value }) => (
                <button key={label} type="button" onClick={() => setHoursPerWeek(value)} className={optionClass(hoursPerWeek === value)}>
                  <div className="flex items-center gap-3">
                    <Clock3 className="h-5 w-5 text-indigo-500" />
                    <p className="text-lg font-semibold text-[rgb(var(--text))]">{label}</p>
                  </div>
                </button>
              ))}
            </motion.div>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <button type="button" onClick={() => setStep((current) => Math.max(1, current - 1))} className="premium-button">
              Previous
            </button>
            <div className="flex flex-wrap items-center justify-end gap-3">
              <span className="badge-soft">{goal || 'Goal'}</span>
              <span className="badge-soft">{level || 'Level'}</span>
              <span className="badge-soft">{hoursPerWeek || 'Hours'}</span>
            </div>
          </div>

          {goal && level && hoursPerWeek ? (
            <div className="mt-8 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="eyebrow text-emerald-500">Ready to generate</p>
                  <p className="mt-1 text-lg font-medium text-[rgb(var(--text))]">
                    A personalized roadmap will be created for {goal} at {level} pace.
                  </p>
                </div>
                <button type="button" onClick={handleGenerateRoadmap} disabled={loading} className="premium-button-primary min-w-[180px]">
                  {loading ? 'Generating...' : 'Generate My Roadmap'}
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
