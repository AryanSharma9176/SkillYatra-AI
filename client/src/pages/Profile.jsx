import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { toast } from 'react-toastify';
import {
  Activity,
  Award,
  BadgeCheck,
  BookOpenCheck,
  CalendarDays,
  CheckCircle2,
  Flame,
  GitBranch,
  GraduationCap,
  Lightbulb,
  Loader2,
  LockKeyhole,
  Medal,
  Route,
  Settings2,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  UserCircle2,
  Zap,
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.38, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const formatDate = (date) => {
  if (!date) return 'Recently';
  return new Date(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
};

const Profile = () => {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [roadmap, setRoadmap] = useState(null);
  const [roadmapLoading, setRoadmapLoading] = useState(true);

  useEffect(() => {
    setName(user?.name || '');
  }, [user?.name]);

  useEffect(() => {
    const fetchRoadmap = async () => {
      try {
        const { data } = await API.get('/roadmap');
        setRoadmap(data);
      } catch (error) {
        setRoadmap(null);
      } finally {
        setRoadmapLoading(false);
      }
    };

    fetchRoadmap();
  }, []);

  const roadmapSteps = roadmap?.steps || [];
  const completedSteps = useMemo(() => roadmapSteps.filter((step) => step.completed), [roadmapSteps]);
  const progress = roadmap?.progress || 0;
  const streak = user?.streak || 0;
  const firstName = user?.name?.split(' ')[0] || 'Learner';

  const learningStats = useMemo(() => [
    { label: 'Completed Roadmaps', value: progress >= 100 ? '1' : '0', icon: Trophy, tone: 'text-amber-500 bg-amber-500/10 border-amber-500/20' },
    { label: 'Learning Streak', value: `${streak} day${streak === 1 ? '' : 's'}`, icon: Flame, tone: 'text-rose-500 bg-rose-500/10 border-rose-500/20' },
    { label: 'Skill Progress', value: `${Math.round(progress)}%`, icon: TrendingUp, tone: 'text-sky-500 bg-sky-500/10 border-sky-500/20' },
    { label: 'Milestones Done', value: `${completedSteps.length}/${roadmapSteps.length || 0}`, icon: CheckCircle2, tone: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' },
  ], [completedSteps.length, progress, roadmapSteps.length, streak]);

  const achievements = useMemo(() => [
    { label: 'First Roadmap', text: roadmap ? 'Learning path created' : 'Create a roadmap to unlock', icon: Award, active: Boolean(roadmap) },
    { label: 'Streak Builder', text: streak > 0 ? `${streak} active day${streak === 1 ? '' : 's'}` : 'Complete a step to start', icon: Flame, active: streak > 0 },
    { label: 'Milestone Finisher', text: completedSteps.length ? `${completedSteps.length} topics completed` : 'Finish your first topic', icon: Medal, active: completedSteps.length > 0 },
    { label: 'Roadmap Champion', text: progress >= 100 ? 'Roadmap completed' : 'Reach 100% progress', icon: Trophy, active: progress >= 100 },
  ], [completedSteps.length, progress, roadmap, streak]);

  const skillProgress = useMemo(() => {
    const defaultSkills = [
      { label: 'Learning Fundamentals', value: Math.max(18, progress) },
      { label: 'Project Readiness', value: Math.min(100, completedSteps.length * 16 + 20) },
      { label: 'Resource Fluency', value: Math.min(100, completedSteps.length * 12 + streak * 4 + 24) },
      { label: 'Consistency', value: Math.min(100, streak * 12) },
    ];

    if (!roadmap?.goal) return defaultSkills;
    return [
      { label: roadmap.goal, value: progress },
      ...defaultSkills.slice(1),
    ];
  }, [completedSteps.length, progress, roadmap?.goal, streak]);

  const timeline = useMemo(() => [
    {
      title: roadmap ? `${roadmap.goal} roadmap active` : 'Profile opened',
      meta: roadmap ? `${roadmapSteps.length} milestones planned` : 'Ready to start learning',
      icon: Route,
    },
    {
      title: completedSteps.length ? 'Latest milestone completed' : 'Next milestone waiting',
      meta: completedSteps[completedSteps.length - 1]?.title || roadmapSteps.find((step) => !step.completed)?.title || 'Generate a roadmap to begin',
      icon: CheckCircle2,
    },
    {
      title: streak > 0 ? 'Learning streak maintained' : 'Streak not started yet',
      meta: streak > 0 ? `${streak} day${streak === 1 ? '' : 's'} of momentum` : 'Complete a roadmap step to start a streak',
      icon: Flame,
    },
  ], [completedSteps, roadmap, roadmapSteps, streak]);

  const insights = useMemo(() => [
    {
      title: progress >= 70 ? 'You are close to finishing strong' : 'Focus on the next visible milestone',
      text: progress >= 70
        ? 'Your roadmap has enough momentum now. Use projects to convert learning into portfolio proof.'
        : 'Small, consistent completions will improve your progress score and unlock stronger recommendations.',
      icon: Lightbulb,
    },
    {
      title: streak > 2 ? 'Consistency is becoming a strength' : 'Build a lightweight study rhythm',
      text: streak > 2
        ? 'Your streak shows repeatable effort. Keep sessions short and clear to protect momentum.'
        : 'A single completed topic can restart your streak and make the dashboard more useful.',
      icon: Zap,
    },
  ], [progress, streak]);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.put('/users/profile', { name });
      setUser(data);
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    try {
      await API.put('/users/password', { oldPassword, newPassword });
      toast.success('Password changed successfully');
      setOldPassword('');
      setNewPassword('');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to change password');
    }
  };

  return (
    <div className="section-shell pt-28 pb-12 sm:pt-32 sm:pb-16">
      <motion.div initial="hidden" animate="show" variants={stagger} className="space-y-8">
        <motion.section variants={fadeUp} className="overflow-hidden rounded-[2rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.78)] shadow-2xl shadow-black/10 backdrop-blur-xl">
          <div className="grid gap-8 p-6 sm:p-8 xl:grid-cols-[1.1fr_0.9fr] xl:items-end">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[1.75rem] bg-[rgb(var(--text))] text-3xl font-semibold text-[rgb(var(--bg))] shadow-xl shadow-black/10">
                {(user?.name || 'U').slice(0, 1).toUpperCase()}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="badge-soft gap-2">
                    <Sparkles className="h-4 w-4 text-indigo-500" />
                    Learner Profile
                  </span>
                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-500">
                    {user?.role || 'Learner'}
                  </span>
                </div>
                <h1 className="mt-5 text-3xl font-semibold tracking-tight text-[rgb(var(--text))] sm:text-5xl">
                  {firstName}, your learning profile is taking shape.
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-8 text-[rgb(var(--muted))]">
                  Track your roadmap progress, streak, achievements, and study momentum from one polished workspace.
                </p>
                <p className="mt-3 text-sm text-[rgb(var(--muted))]">
                  Member since {formatDate(user?.createdAt)}
                </p>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.34)] p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-[rgb(var(--muted))]">Current learning path</p>
                  <h2 className="mt-2 text-2xl font-semibold text-[rgb(var(--text))]">{roadmap?.goal || 'No roadmap yet'}</h2>
                  <p className="mt-2 text-sm leading-6 text-[rgb(var(--muted))]">
                    {roadmap ? `${completedSteps.length} of ${roadmapSteps.length} milestones completed.` : 'Create a roadmap to unlock personalized progress tracking.'}
                  </p>
                </div>
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500">
                  {roadmapLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : <Target className="h-6 w-6" />}
                </div>
              </div>
              <div className="mt-5 h-3 overflow-hidden rounded-full bg-[rgba(var(--text),0.08)]">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-400"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-sm text-[rgb(var(--muted))]">
                <span>Progress</span>
                <span className="font-semibold text-[rgb(var(--text))]">{Math.round(progress)}%</span>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section variants={stagger} className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {learningStats.map((stat) => (
            <motion.div key={stat.label} variants={fadeUp} className="rounded-[1.5rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-5 shadow-xl shadow-black/5 backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-[rgb(var(--muted))]">{stat.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-[rgb(var(--text))]">{roadmapLoading ? '--' : stat.value}</p>
                </div>
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${stat.tone}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.section>

        <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <motion.section variants={fadeUp} className="rounded-[1.75rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-6 shadow-xl shadow-black/5 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <BookOpenCheck className="h-5 w-5 text-indigo-500" />
              <h2 className="text-xl font-semibold text-[rgb(var(--text))]">Completed Roadmaps</h2>
            </div>
            <div className="mt-5 rounded-3xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.32)] p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-[rgb(var(--muted))]">{roadmap?.goal || 'Personalized roadmap'}</p>
                  <h3 className="mt-2 text-2xl font-semibold text-[rgb(var(--text))]">
                    {progress >= 100 ? 'Completed' : roadmap ? 'In progress' : 'Not started'}
                  </h3>
                </div>
                <GitBranch className="h-5 w-5 text-indigo-500" />
              </div>
              <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-[rgba(var(--text),0.08)]">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${progress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.75, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-400"
                />
              </div>
              <p className="mt-3 text-sm text-[rgb(var(--muted))]">{Math.round(progress)}% complete</p>
            </div>
          </motion.section>

          <motion.section variants={fadeUp} className="rounded-[1.75rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-6 shadow-xl shadow-black/5 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <Activity className="h-5 w-5 text-indigo-500" />
              <h2 className="text-xl font-semibold text-[rgb(var(--text))]">Skill Progress</h2>
            </div>
            <div className="mt-5 space-y-5">
              {skillProgress.map((skill) => (
                <div key={skill.label}>
                  <div className="flex items-center justify-between gap-4 text-sm">
                    <span className="font-medium text-[rgb(var(--text))]">{skill.label}</span>
                    <span className="text-[rgb(var(--muted))]">{Math.round(skill.value)}%</span>
                  </div>
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[rgba(var(--text),0.08)]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.min(100, skill.value)}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.75, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-400"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <motion.section variants={fadeUp} className="rounded-[1.75rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-6 shadow-xl shadow-black/5 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-emerald-500" />
              <h2 className="text-xl font-semibold text-[rgb(var(--text))]">Achievement Badges</h2>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {achievements.map((achievement) => (
                <div key={achievement.label} className={`rounded-3xl border p-4 text-center transition-colors ${achievement.active ? 'border-amber-500/20 bg-amber-500/10' : 'border-[rgb(var(--border))] bg-[rgba(var(--bg),0.32)]'}`}>
                  <div className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl ${achievement.active ? 'bg-amber-500/15 text-amber-500' : 'bg-[rgba(var(--card),0.72)] text-[rgb(var(--muted))]'}`}>
                    <achievement.icon className="h-5 w-5" />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-[rgb(var(--text))]">{achievement.label}</p>
                  <p className="mt-1 text-xs leading-5 text-[rgb(var(--muted))]">{achievement.text}</p>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section variants={fadeUp} className="rounded-[1.75rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-6 shadow-xl shadow-black/5 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <Flame className="h-5 w-5 text-rose-500" />
              <h2 className="text-xl font-semibold text-[rgb(var(--text))]">Learning Streak</h2>
            </div>
            <div className="mt-5 rounded-3xl border border-rose-500/20 bg-rose-500/10 p-5">
              <p className="text-5xl font-semibold tracking-tight text-[rgb(var(--text))]">{streak}</p>
              <p className="mt-2 text-sm text-[rgb(var(--muted))]">day{streak === 1 ? '' : 's'} of current momentum</p>
              <div className="mt-5 grid grid-cols-7 gap-2">
                {Array.from({ length: 7 }).map((_, index) => (
                  <div key={index} className={`h-9 rounded-xl border ${index < Math.min(streak, 7) ? 'border-rose-500/20 bg-rose-500/30' : 'border-[rgb(var(--border))] bg-[rgba(var(--bg),0.34)]'}`} />
                ))}
              </div>
            </div>
          </motion.section>
        </div>

        <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
          <motion.section variants={fadeUp} className="rounded-[1.75rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-6 shadow-xl shadow-black/5 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <UserCircle2 className="h-5 w-5 text-indigo-500" />
              <h2 className="text-xl font-semibold text-[rgb(var(--text))]">Account Settings</h2>
            </div>
            <form onSubmit={handleProfileUpdate} className="mt-5 space-y-4">
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-premium" placeholder="Your name" />
              <input type="email" value={user?.email || ''} disabled className="input-premium cursor-not-allowed opacity-70" />
              <button type="submit" className="inline-flex w-full items-center justify-center rounded-2xl bg-[rgb(var(--text))] px-5 py-3 text-sm font-semibold text-[rgb(var(--bg))] transition-all hover:-translate-y-0.5">Save changes</button>
            </form>

            <div className="mt-6 border-t border-[rgb(var(--border))] pt-6">
              <div className="flex items-center gap-3">
                <Settings2 className="h-5 w-5 text-indigo-500" />
                <h3 className="text-lg font-semibold text-[rgb(var(--text))]">Security</h3>
              </div>
              <form onSubmit={handlePasswordChange} className="mt-5 space-y-4">
                <input type="password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} className="input-premium" placeholder="Old password" />
                <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="input-premium" placeholder="New password" />
                <button type="submit" className="premium-button w-full justify-center">
                  <LockKeyhole className="h-4 w-4" />
                  Update password
                </button>
              </form>
            </div>
          </motion.section>

          <div className="grid gap-6">
            <motion.section variants={fadeUp} className="rounded-[1.75rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-6 shadow-xl shadow-black/5 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <CalendarDays className="h-5 w-5 text-indigo-500" />
                <h2 className="text-xl font-semibold text-[rgb(var(--text))]">Activity Timeline</h2>
              </div>
              <div className="mt-5 space-y-4">
                {timeline.map((item, index) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500 ring-1 ring-indigo-500/20">
                        <item.icon className="h-4 w-4" />
                      </div>
                      {index < timeline.length - 1 ? <div className="mt-2 h-8 w-px bg-[rgb(var(--border))]" /> : null}
                    </div>
                    <div className="min-w-0 pb-2">
                      <p className="font-semibold text-[rgb(var(--text))]">{item.title}</p>
                      <p className="mt-1 text-sm leading-6 text-[rgb(var(--muted))]">{item.meta}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            <motion.section variants={fadeUp} className="rounded-[1.75rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-6 shadow-xl shadow-black/5 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <Lightbulb className="h-5 w-5 text-amber-500" />
                <h2 className="text-xl font-semibold text-[rgb(var(--text))]">Learning Insights</h2>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {insights.map((insight) => (
                  <div key={insight.title} className="rounded-3xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.32)] p-5">
                    <insight.icon className="h-5 w-5 text-indigo-500" />
                    <h3 className="mt-4 font-semibold text-[rgb(var(--text))]">{insight.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[rgb(var(--muted))]">{insight.text}</p>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
