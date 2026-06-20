import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  BrainCircuit,
  ChevronRight,
  Clock3,
  Compass,
  FolderGit2,
  GraduationCap,
  MessageCircle,
  PlayCircle,
  Route,
  ShieldCheck,
  Sparkles,
  Target,
  UsersRound,
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const stats = [
  { value: '8-step', label: 'AI roadmap structure' },
  { value: '24/7', label: 'mentor-style guidance' },
  { value: 'SDG 4', label: 'quality education focus' },
  { value: '1 place', label: 'paths, projects, resources' },
];

const features = [
  {
    icon: Route,
    title: 'Adaptive roadmaps',
    text: 'Turn a career goal into sequenced milestones with practice, resources, and progress checkpoints.',
  },
  {
    icon: BrainCircuit,
    title: 'AI mentor chat',
    text: 'Ask for explanations, debugging help, interview prep, or project direction without leaving your workspace.',
  },
  {
    icon: FolderGit2,
    title: 'Portfolio projects',
    text: 'Move beyond passive learning with project ideas that match your level and current roadmap.',
  },
  {
    icon: BookOpenCheck,
    title: 'Curated resources',
    text: 'Find videos, docs, courses, and tools that support each learning step instead of hunting across tabs.',
  },
];

const steps = [
  ['Choose your goal', 'Pick the skill, role, or technology you want to learn.'],
  ['Generate a path', 'SkillYatra AI builds a focused roadmap with realistic milestones.'],
  ['Learn with support', 'Use the mentor, resources, and projects to keep momentum.'],
  ['Track growth', 'Complete steps and watch progress become visible.'],
];

const learningPaths = [
  { title: 'Full Stack Developer', meta: 'React, Node, MongoDB', accent: 'from-indigo-500/20 to-sky-500/20' },
  { title: 'AI App Builder', meta: 'Prompts, APIs, UX flows', accent: 'from-emerald-500/20 to-teal-500/20' },
  { title: 'Frontend Specialist', meta: 'Design systems, state, testing', accent: 'from-amber-500/20 to-rose-500/20' },
];

const testimonials = [
  {
    quote: 'The roadmap made my learning feel structured instead of random. I always knew the next useful step.',
    name: 'Aarav',
    role: 'Computer science student',
  },
  {
    quote: 'The mentor chat helped me connect theory with small projects I could actually finish.',
    name: 'Mira',
    role: 'Frontend learner',
  },
  {
    quote: 'It feels like a personal learning dashboard built around progress, not just content.',
    name: 'Kabir',
    role: 'Career switcher',
  },
];

const faqs = [
  ['Is SkillYatra AI beginner friendly?', 'Yes. Roadmaps can start from fundamentals and grow toward practical projects.'],
  ['Does it replace courses?', 'No. It organizes your path and points you toward the right resources, practice, and mentor help.'],
  ['What makes it SDG 4 aligned?', 'The product focuses on accessible, personalized education and clearer learning pathways.'],
  ['Can I use it for project planning?', 'Yes. Projects are designed to support your roadmap and build portfolio evidence.'],
];

const Home = () => {
  return (
    <div className="overflow-hidden">
      <section className="section-shell pt-28 pb-16 sm:pt-32 lg:pb-20">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div initial="hidden" animate="show" variants={stagger} className="max-w-3xl">
            <motion.div variants={fadeUp} className="badge-soft gap-2 text-sm">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              SkillYatra AI for SDG 4 quality education
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-6 text-balance text-4xl font-semibold tracking-tight text-[rgb(var(--text))] sm:text-5xl lg:text-6xl"
            >
              Build a smarter learning path with AI.
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-base leading-8 text-[rgb(var(--muted))] sm:text-lg">
              Generate personalized roadmaps, chat with an AI mentor, discover projects, and keep every learning decision inside one polished workspace.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[rgb(var(--text))] px-5 py-3 text-sm font-semibold text-[rgb(var(--bg))] shadow-lg shadow-slate-900/10 transition-all duration-300 hover:-translate-y-0.5"
              >
                Start free <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/about" className="premium-button">
                <PlayCircle className="h-4 w-4" />
                See how it works
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10 grid gap-3 sm:grid-cols-3">
              {[
                ['Personalized', Target],
                ['Mentored', MessageCircle],
                ['Project-led', FolderGit2],
              ].map(([label, Icon]) => (
                <div key={label} className="rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-4">
                  <Icon className="h-5 w-5 text-indigo-400" />
                  <p className="mt-3 text-sm font-medium text-[rgb(var(--text))]">{label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="relative rounded-[2rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.78)] p-5 shadow-2xl shadow-slate-950/10 backdrop-blur-xl sm:p-6"
          >
            <div className="flex items-center justify-between border-b border-[rgb(var(--border))] pb-4">
              <div>
                <p className="text-sm font-medium text-[rgb(var(--muted))]">Roadmap preview</p>
                <p className="mt-1 text-xl font-semibold text-[rgb(var(--text))]">AI App Builder</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-400">
                <BrainCircuit className="h-6 w-6" />
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {[
                ['01', 'Master foundations', 'HTML, CSS, JS, and React basics', 'Complete'],
                ['02', 'Build with APIs', 'Auth, data fetching, and UI states', 'Active'],
                ['03', 'Ship portfolio proof', 'Deploy an AI-powered learning tool', 'Next'],
              ].map(([number, title, text, status], index) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.35 }}
                  className="flex gap-4 rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.42)] p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[rgb(var(--text))] text-sm font-semibold text-[rgb(var(--bg))]">
                    {number}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold text-[rgb(var(--text))]">{title}</p>
                      <span className="rounded-full border border-[rgb(var(--border))] px-3 py-1 text-xs text-[rgb(var(--muted))]">{status}</span>
                    </div>
                    <p className="mt-1 text-sm leading-6 text-[rgb(var(--muted))]">{text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-indigo-500/15 p-4">
                <BarChart3 className="h-5 w-5 text-indigo-400" />
                <p className="mt-3 text-2xl font-semibold text-[rgb(var(--text))]">68%</p>
                <p className="text-sm text-[rgb(var(--muted))]">Path progress</p>
              </div>
              <div className="rounded-2xl bg-emerald-500/15 p-4">
                <Clock3 className="h-5 w-5 text-emerald-500" />
                <p className="mt-3 text-2xl font-semibold text-[rgb(var(--text))]">6 wk</p>
                <p className="text-sm text-[rgb(var(--muted))]">Focused plan</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <motion.section initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} variants={stagger} className="section-shell pb-14">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={fadeUp} className="rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-5">
              <p className="text-3xl font-semibold text-[rgb(var(--text))]">{stat.value}</p>
              <p className="mt-2 text-sm text-[rgb(var(--muted))]">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="section-shell py-14">
        <motion.div variants={fadeUp} className="max-w-2xl">
          <p className="badge-soft">Platform features</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[rgb(var(--text))] sm:text-4xl">Everything learners need to keep moving.</h2>
          <p className="mt-4 leading-7 text-[rgb(var(--muted))]">A focused SaaS-style workspace for planning, asking, building, and improving.</p>
        </motion.div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <motion.div key={title} variants={fadeUp} className="glass-card p-6">
              <Icon className="h-6 w-6 text-indigo-400" />
              <h3 className="mt-5 text-lg font-semibold text-[rgb(var(--text))]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-[rgb(var(--muted))]">{text}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="section-shell py-14">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <motion.div variants={fadeUp}>
            <p className="badge-soft">How it works</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[rgb(var(--text))] sm:text-4xl">From goal to guided progress.</h2>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2">
            {steps.map(([title, text], index) => (
              <motion.div key={title} variants={fadeUp} className="rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgb(var(--text))] text-sm font-semibold text-[rgb(var(--bg))]">
                  {index + 1}
                </div>
                <h3 className="mt-5 font-semibold text-[rgb(var(--text))]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[rgb(var(--muted))]">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="section-shell py-14">
        <motion.div variants={fadeUp} className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="badge-soft">Learning paths</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[rgb(var(--text))] sm:text-4xl">Start with a path that matches your ambition.</h2>
          </div>
          <Link to="/register" className="premium-button">
            Explore paths <ChevronRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {learningPaths.map((path) => (
            <motion.div key={path.title} variants={fadeUp} className={`rounded-2xl border border-[rgb(var(--border))] bg-gradient-to-br ${path.accent} p-6`}>
              <GraduationCap className="h-6 w-6 text-[rgb(var(--text))]" />
              <h3 className="mt-8 text-xl font-semibold text-[rgb(var(--text))]">{path.title}</h3>
              <p className="mt-2 text-sm text-[rgb(var(--muted))]">{path.meta}</p>
              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-indigo-500">
                Generate roadmap <ArrowRight className="h-4 w-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="section-shell py-14">
        <motion.div variants={fadeUp} className="max-w-2xl">
          <p className="badge-soft">Learner stories</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[rgb(var(--text))] sm:text-4xl">Built for clarity, confidence, and consistency.</h2>
        </motion.div>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {testimonials.map((item) => (
            <motion.figure key={item.name} variants={fadeUp} className="glass-card p-6">
              <blockquote className="leading-7 text-[rgb(var(--text))]">&ldquo;{item.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
                  <UsersRound className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-[rgb(var(--text))]">{item.name}</p>
                  <p className="text-sm text-[rgb(var(--muted))]">{item.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </motion.section>

      <motion.section initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="section-shell py-14">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div variants={fadeUp}>
            <p className="badge-soft">FAQ</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[rgb(var(--text))] sm:text-4xl">Questions learners ask first.</h2>
          </motion.div>
          <div className="space-y-3">
            {faqs.map(([question, answer]) => (
              <motion.div key={question} variants={fadeUp} className="rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-5">
                <h3 className="font-semibold text-[rgb(var(--text))]">{question}</h3>
                <p className="mt-2 text-sm leading-6 text-[rgb(var(--muted))]">{answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <section className="section-shell py-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="rounded-[2rem] border border-[rgb(var(--border))] bg-[rgb(var(--text))] p-8 text-[rgb(var(--bg))] sm:p-10 lg:p-12"
        >
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[rgba(var(--bg),0.12)] px-3 py-1 text-sm font-medium">
                <ShieldCheck className="h-4 w-4" />
                Accessible learning, premium workflow
              </div>
              <h2 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">Create your roadmap and start learning with direction today.</h2>
              <p className="mt-4 max-w-2xl leading-7 opacity-80">SkillYatra AI brings roadmaps, mentor support, resources, and projects together so progress feels visible from day one.</p>
            </div>
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[rgb(var(--bg))] px-5 py-3 text-sm font-semibold text-[rgb(var(--text))] transition-all duration-300 hover:-translate-y-0.5"
            >
              Get started <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </section>

      <footer className="section-shell pb-10 pt-4">
        <div className="flex flex-col gap-4 border-t border-[rgb(var(--border))] py-8 text-sm text-[rgb(var(--muted))] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-[rgb(var(--text))]">SkillYatra AI</p>
              <p>AI learning OS for quality education.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/about" className="transition-colors hover:text-[rgb(var(--text))]">About</Link>
            <Link to="/login" className="transition-colors hover:text-[rgb(var(--text))]">Login</Link>
            <Link to="/register" className="transition-colors hover:text-[rgb(var(--text))]">Start free</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
