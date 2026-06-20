import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  BookOpenCheck,
  BrainCircuit,
  CalendarClock,
  Compass,
  GraduationCap,
  Layers3,
  Lightbulb,
  LineChart,
  Route,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  UsersRound,
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.38, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const pillars = [
  {
    title: 'Mission',
    text: 'Make quality technology education more accessible, structured, and confidence-building for every learner.',
    icon: Target,
  },
  {
    title: 'Vision',
    text: 'A world where students can move from curiosity to career-ready skills with guidance that adapts to their goals.',
    icon: Compass,
  },
  {
    title: 'SDG 4 Alignment',
    text: 'SkillYatra AI supports inclusive, equitable learning by turning broad goals into clear paths, practice, and progress.',
    icon: GraduationCap,
  },
];

const features = [
  { title: 'AI roadmaps', text: 'Personalized milestone sequences based on goal, level, and weekly availability.', icon: Route },
  { title: 'Mentor chat', text: 'A focused AI learning companion for concepts, resources, projects, and next steps.', icon: BrainCircuit },
  { title: 'Project hub', text: 'Portfolio-oriented ideas that connect learning with visible proof of skill.', icon: Trophy },
  { title: 'Resource library', text: 'Curated courses, docs, videos, tools, and articles aligned with the active path.', icon: BookOpenCheck },
];

const methodology = [
  'Start with a clear learner goal and skill level.',
  'Generate a sequenced roadmap with realistic milestones.',
  'Study each topic with concise AI-supported lessons.',
  'Validate understanding through quizzes and completion signals.',
  'Convert learning into projects, resources, and portfolio momentum.',
];

const reasons = [
  { title: 'Guided structure', text: 'Learners know what to study next instead of bouncing between disconnected resources.', icon: Layers3 },
  { title: 'Progress visibility', text: 'Roadmap completion, streaks, and milestones make effort measurable.', icon: LineChart },
  { title: 'Practice first', text: 'Projects and quizzes help turn passive reading into durable skills.', icon: BadgeCheck },
];

const stats = [
  { value: '8-step', label: 'AI roadmap structure', icon: Route },
  { value: '3+', label: 'project ideas per generation', icon: Sparkles },
  { value: '24/7', label: 'mentor availability', icon: CalendarClock },
  { value: 'SDG 4', label: 'quality education focus', icon: ShieldCheck },
];

const roadmap = [
  { title: 'Adaptive recommendations', text: 'More personalized resource and project suggestions based on learner progress.' },
  { title: 'Portfolio workspace', text: 'A dedicated place to collect completed projects, notes, and skill evidence.' },
  { title: 'Peer learning signals', text: 'Community-style progress insights and collaborative learning pathways.' },
  { title: 'Deeper analytics', text: 'Sharper dashboards for consistency, weak areas, and long-term learning outcomes.' },
];

const About = () => {
  return (
    <div className="section-shell pt-28 pb-12 sm:pt-32 sm:pb-16">
      <motion.div initial="hidden" animate="show" variants={stagger} className="space-y-8">
        <motion.section variants={fadeUp} className="overflow-hidden rounded-[2rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.78)] shadow-2xl shadow-black/10 backdrop-blur-xl">
          <div className="grid gap-8 p-6 sm:p-8 xl:grid-cols-[1.15fr_0.85fr] xl:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="badge-soft gap-2">
                  <Sparkles className="h-4 w-4 text-indigo-500" />
                  About SkillYatra AI
                </span>
                <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-500">
                  Built for SDG 4
                </span>
              </div>
              <h1 className="mt-5 max-w-4xl text-3xl font-semibold tracking-tight text-[rgb(var(--text))] sm:text-5xl">
                A premium AI learning platform for structured, measurable growth.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[rgb(var(--muted))]">
                SkillYatra AI brings roadmaps, mentor support, curated resources, projects, and progress tracking into one student-friendly workspace.
              </p>
            </div>

            <div className="rounded-[1.75rem] border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.34)] p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-[rgb(var(--muted))]">Platform focus</p>
                  <h2 className="mt-2 text-2xl font-semibold text-[rgb(var(--text))]">Quality education, personalized</h2>
                  <p className="mt-3 text-sm leading-7 text-[rgb(var(--muted))]">
                    Designed to help learners move from uncertainty to action with clear milestones and AI-guided practice.
                  </p>
                </div>
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500">
                  <UsersRound className="h-6 w-6" />
                </div>
              </div>
              <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-[rgba(var(--text),0.08)]">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '86%' }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-400"
                />
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section variants={stagger} className="grid gap-5 md:grid-cols-3">
          {pillars.map(({ title, text, icon: Icon }) => (
            <motion.div key={title} variants={fadeUp} className="rounded-[1.75rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-6 shadow-xl shadow-black/5 backdrop-blur-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-5 text-xl font-semibold text-[rgb(var(--text))]">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-[rgb(var(--muted))]">{text}</p>
            </motion.div>
          ))}
        </motion.section>

        <div className="grid gap-8 xl:grid-cols-[1fr_1fr]">
          <motion.section variants={fadeUp} className="rounded-[2rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-6 shadow-xl shadow-black/5 backdrop-blur-xl sm:p-8">
            <p className="badge-soft">Platform Features</p>
            <h2 className="mt-4 text-2xl font-semibold text-[rgb(var(--text))]">Everything learners need to keep moving</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {features.map(({ title, text, icon: Icon }) => (
                <div key={title} className="rounded-3xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.32)] p-5">
                  <Icon className="h-5 w-5 text-indigo-500" />
                  <h3 className="mt-4 font-semibold text-[rgb(var(--text))]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[rgb(var(--muted))]">{text}</p>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section variants={fadeUp} className="rounded-[2rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-6 shadow-xl shadow-black/5 backdrop-blur-xl sm:p-8">
            <p className="badge-soft">Learning Methodology</p>
            <h2 className="mt-4 text-2xl font-semibold text-[rgb(var(--text))]">A path from goal to evidence</h2>
            <div className="mt-6 space-y-4">
              {methodology.map((item, index) => (
                <div key={item} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-500/10 text-sm font-semibold text-indigo-500 ring-1 ring-indigo-500/20">
                      {index + 1}
                    </div>
                    {index < methodology.length - 1 ? <div className="mt-2 h-8 w-px bg-[rgb(var(--border))]" /> : null}
                  </div>
                  <p className="pt-2 text-sm leading-7 text-[rgb(var(--muted))]">{item}</p>
                </div>
              ))}
            </div>
          </motion.section>
        </div>

        <motion.section variants={fadeUp} className="rounded-[2rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-6 shadow-xl shadow-black/5 backdrop-blur-xl sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="badge-soft">Why SkillYatra AI</p>
              <h2 className="mt-4 text-2xl font-semibold text-[rgb(var(--text))]">Built for learners who want direction and proof</h2>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-500">
              Learn, practice, prove <ArrowRight className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {reasons.map(({ title, text, icon: Icon }) => (
              <div key={title} className="rounded-3xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.32)] p-5">
                <Icon className="h-5 w-5 text-indigo-500" />
                <h3 className="mt-4 font-semibold text-[rgb(var(--text))]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[rgb(var(--muted))]">{text}</p>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section variants={stagger} className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map(({ value, label, icon: Icon }) => (
            <motion.div key={label} variants={fadeUp} className="rounded-[1.5rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-5 shadow-xl shadow-black/5 backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-3xl font-semibold text-[rgb(var(--text))]">{value}</p>
                  <p className="mt-2 text-sm text-[rgb(var(--muted))]">{label}</p>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-500">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.section>

        <motion.section variants={fadeUp} className="rounded-[2rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-6 shadow-xl shadow-black/5 backdrop-blur-xl sm:p-8">
          <p className="badge-soft">Future Roadmap</p>
          <h2 className="mt-4 text-2xl font-semibold text-[rgb(var(--text))]">Where the platform goes next</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {roadmap.map(({ title, text }) => (
              <div key={title} className="rounded-3xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.32)] p-5">
                <Lightbulb className="h-5 w-5 text-amber-500" />
                <h3 className="mt-4 font-semibold text-[rgb(var(--text))]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[rgb(var(--muted))]">{text}</p>
              </div>
            ))}
          </div>
        </motion.section>
      </motion.div>
    </div>
  );
};

export default About;
