import React, { useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import API from '../services/api';
import { toast } from 'react-toastify';
import {
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  Code2,
  Compass,
  Database,
  FolderKanban,
  Layers3,
  Loader2,
  MonitorSmartphone,
  Rocket,
  SearchX,
  ShieldCheck,
  Sparkles,
  Timer,
  WandSparkles,
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.38, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const categories = [
  { label: 'Web Development', icon: Code2 },
  { label: 'AI/ML', icon: BrainCircuit },
  { label: 'Data Science', icon: Database },
  { label: 'Mobile Development', icon: MonitorSmartphone },
  { label: 'Cyber Security', icon: ShieldCheck },
];

const filters = ['All', 'Beginner', 'Intermediate', 'Advanced'];

const difficultyStyles = {
  Beginner: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-500',
  Intermediate: 'border-sky-500/20 bg-sky-500/10 text-sky-500',
  Advanced: 'border-rose-500/20 bg-rose-500/10 text-rose-500',
};

const getDisplayLevel = (project, index) => project.level || filters[(index % 3) + 1];

const getProjectCategory = (project) => {
  const haystack = `${project.title || ''} ${project.description || ''} ${(project.technologies || []).join(' ')}`.toLowerCase();

  if (haystack.includes('mobile') || haystack.includes('android') || haystack.includes('ios') || haystack.includes('react native')) {
    return 'Mobile Development';
  }

  if (haystack.includes('security') || haystack.includes('cyber') || haystack.includes('auth') || haystack.includes('encryption')) {
    return 'Cyber Security';
  }

  if (haystack.includes('data') || haystack.includes('analytics') || haystack.includes('dashboard') || haystack.includes('sql')) {
    return 'Data Science';
  }

  if (haystack.includes('ai') || haystack.includes('ml') || haystack.includes('machine') || haystack.includes('model')) {
    return 'AI/ML';
  }

  return 'Web Development';
};

const ProjectCard = ({ project, index, featured = false }) => {
  const displayLevel = getDisplayLevel(project, index);
  const category = getProjectCategory(project);
  const techStack = project.technologies || [];

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -6 }}
      className={`group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.78)] shadow-xl shadow-black/5 backdrop-blur-xl transition-colors hover:border-indigo-500/45 ${
        featured ? 'xl:grid xl:grid-cols-[0.95fr_1.05fr]' : ''
      }`}
    >
      <div className={`relative overflow-hidden bg-[rgba(var(--bg),0.38)] p-5 ${featured ? 'min-h-72 xl:min-h-full' : 'min-h-52'}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(99,102,241,0.22),transparent_34%),radial-gradient(circle_at_85%_20%,rgba(14,165,233,0.15),transparent_30%),radial-gradient(circle_at_55%_92%,rgba(34,197,94,0.12),transparent_38%)]" />
        <div className="relative flex items-start justify-between gap-3">
          <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${difficultyStyles[displayLevel] || difficultyStyles.Beginner}`}>
            {displayLevel}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgb(var(--border))] bg-[rgba(var(--card),0.78)] px-3 py-1 text-xs font-semibold text-[rgb(var(--text))]">
            <Timer className="h-3.5 w-3.5 text-indigo-500" />
            {project.estimatedTime || 'Self-paced'}
          </span>
        </div>

        <div className="relative mt-12">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-[rgb(var(--border))] bg-[rgba(var(--card),0.84)] text-indigo-500 shadow-lg shadow-black/10 transition-transform group-hover:scale-105">
            <FolderKanban className="h-7 w-7" />
          </div>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-500">
            <Compass className="h-3.5 w-3.5" />
            {category}
          </p>
        </div>

        <div className="relative mt-8 h-1.5 overflow-hidden rounded-full bg-[rgba(var(--text),0.08)]">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: featured ? '92%' : `${66 + (index % 4) * 7}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-400"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex-1">
          <div className="flex flex-wrap gap-2">
            <span className="badge-soft">AI suggested</span>
            <span className="badge-soft">Portfolio-ready</span>
          </div>
          <h3 className={`${featured ? 'text-3xl' : 'text-2xl'} mt-4 font-semibold leading-tight text-[rgb(var(--text))]`}>
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-7 text-[rgb(var(--muted))]">
            {project.description}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {techStack.length ? techStack.map((tech) => (
            <span key={tech} className="rounded-full border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.34)] px-3 py-1 text-xs font-semibold text-[rgb(var(--muted))]">
              {tech}
            </span>
          )) : (
            <span className="rounded-full border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.34)] px-3 py-1 text-xs font-semibold text-[rgb(var(--muted))]">
              Tech stack flexible
            </span>
          )}
        </div>

        <button
          type="button"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[rgb(var(--text))] px-5 py-3 text-sm font-semibold text-[rgb(var(--bg))] shadow-lg shadow-black/10 transition-all hover:-translate-y-0.5"
        >
          Generate roadmap preview
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data } = await API.get('/projects');
        setProjects(data);
      } catch (error) {
        toast.error('Failed to fetch projects.');
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);
  
  const generateNewProjects = async () => {
      setLoading(true);
      try {
          const roadmapRes = await API.get('/roadmap');
          const {goal, level} = roadmapRes.data;
          const { data } = await API.post('/projects/generate', {goal, level});
          setProjects(data);
      } catch (error) {
          toast.error('Failed to generate new projects.');
      } finally {
          setLoading(false);
      }
  }

  const filteredProjects = projects.filter(p => filter === 'All' || p.level === filter);
  const featuredProject = filteredProjects[0];
  const remainingProjects = filteredProjects.slice(1);
  const categoryCount = useMemo(() => new Set(projects.map((project) => getProjectCategory(project))).size, [projects]);

  const stats = useMemo(() => [
    { label: 'AI-generated ideas', value: filteredProjects.length, icon: BrainCircuit },
    { label: 'Skill aligned', value: 'Yes', icon: BadgeCheck },
    { label: 'Project categories', value: categoryCount || 0, icon: Layers3 },
  ], [categoryCount, filteredProjects.length]);

  return (
    <div className="section-shell pt-28 pb-12 sm:pt-32 sm:pb-16">
      <motion.section
        initial="hidden"
        animate="show"
        variants={stagger}
        className="overflow-hidden rounded-[2rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.78)] shadow-2xl shadow-black/10 backdrop-blur-xl"
      >
        <div className="p-6 sm:p-8">
          <div className="grid gap-8 xl:grid-cols-[1.15fr_0.85fr] xl:items-end">
            <motion.div variants={fadeUp}>
              <div className="flex flex-wrap items-center gap-3">
                <span className="badge-soft gap-2">
                  <Sparkles className="h-4 w-4 text-indigo-500" />
                  Project Discovery Hub
                </span>
                <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-500">
                  AI-powered ideas
                </span>
              </div>
              <h1 className="mt-5 max-w-4xl text-3xl font-semibold tracking-tight text-[rgb(var(--text))] sm:text-5xl">
                Turn your roadmap into portfolio-ready projects
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[rgb(var(--muted))]">
                Discover challenge-appropriate projects, compare effort, scan tech stacks, and generate new ideas aligned with your current learning path.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="rounded-[1.75rem] border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.34)] p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-[rgb(var(--muted))]">Featured project</p>
                  <h2 className="mt-2 line-clamp-2 text-2xl font-semibold text-[rgb(var(--text))]">
                    {featuredProject?.title || 'Generate your next build'}
                  </h2>
                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-[rgb(var(--muted))]">
                    {featuredProject?.description || 'Use AI to create project ideas that match your roadmap, level, and current goals.'}
                  </p>
                </div>
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500">
                  <Rocket className="h-6 w-6" />
                </div>
              </div>
              <button
                type="button"
                onClick={generateNewProjects}
                disabled={loading}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[rgb(var(--text))] px-5 py-3 text-sm font-semibold text-[rgb(var(--bg))] shadow-lg shadow-black/10 transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <WandSparkles className="h-4 w-4" />}
                Generate New Ideas
              </button>
            </motion.div>
          </div>

          <motion.div variants={stagger} className="mt-8 grid gap-4 md:grid-cols-3">
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={fadeUp} className="rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.34)] p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-[rgb(var(--muted))]">{stat.label}</p>
                    <p className="mt-2 text-2xl font-semibold text-[rgb(var(--text))]">{loading ? '--' : stat.value}</p>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500">
                    <stat.icon className="h-5 w-5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        initial="hidden"
        animate="show"
        variants={stagger}
        className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
      >
        {categories.map(({ label, icon: Icon }) => (
          <motion.div
            key={label}
            variants={fadeUp}
            className="rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--card),0.64)] p-4 shadow-lg shadow-black/5 backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-indigo-500/45 hover:bg-indigo-500/10"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[rgba(var(--bg),0.42)] text-indigo-500 ring-1 ring-[rgb(var(--border))]">
              <Icon className="h-5 w-5" />
            </div>
            <p className="mt-3 text-sm font-semibold leading-6 text-[rgb(var(--text))]">{label}</p>
          </motion.div>
        ))}
      </motion.section>

      <section className="mt-8 rounded-[1.75rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.66)] p-4 shadow-xl shadow-black/5 backdrop-blur-xl sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="badge-soft">Filter projects</p>
            <h2 className="mt-3 text-2xl font-semibold text-[rgb(var(--text))]">Choose your challenge level</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-2.5 text-sm font-medium transition-all ${
                  filter === f
                    ? 'border-indigo-500/50 bg-indigo-500/15 text-indigo-500 shadow-lg shadow-indigo-500/10'
                    : 'border-[rgb(var(--border))] bg-[rgba(var(--bg),0.34)] text-[rgb(var(--muted))] hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-[rgb(var(--text))]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {loading ? (
        <div className="mt-8 rounded-[1.75rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-8 text-center text-[rgb(var(--muted))] shadow-xl shadow-black/5">
          <Loader2 className="mx-auto h-6 w-6 animate-spin text-indigo-500" />
          <p className="mt-3 font-medium">Loading project ideas...</p>
        </div>
      ) : filteredProjects.length ? (
        <>
          <section className="mt-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="badge-soft">Recommended build</p>
                <h2 className="mt-3 text-2xl font-semibold text-[rgb(var(--text))]">Start here</h2>
              </div>
              <p className="text-sm text-[rgb(var(--muted))]">{filteredProjects.length} projects available</p>
            </div>

            <motion.div initial="hidden" animate="show" variants={stagger} className="mt-5">
              <ProjectCard project={featuredProject} index={0} featured />
            </motion.div>
          </section>

          <section className="mt-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="badge-soft">Project library</p>
                <h2 className="mt-3 text-2xl font-semibold text-[rgb(var(--text))]">More ways to practice</h2>
              </div>
            </div>

            <motion.div
              initial="hidden"
              animate="show"
              variants={stagger}
              className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
            >
              {(remainingProjects.length ? remainingProjects : filteredProjects).map((proj, index) => (
                <ProjectCard key={proj._id || `${proj.title}-${index}`} project={proj} index={index + 1} />
              ))}
            </motion.div>
          </section>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 rounded-[2rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-8 text-center shadow-xl shadow-black/5 backdrop-blur-xl"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-indigo-500/10 text-indigo-500 ring-1 ring-indigo-500/20">
            <SearchX className="h-7 w-7" />
          </div>
          <h2 className="mt-5 text-2xl font-semibold text-[rgb(var(--text))]">No projects found</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[rgb(var(--muted))]">
            Try a different difficulty filter or generate fresh ideas from your current roadmap.
          </p>
          <button
            type="button"
            onClick={generateNewProjects}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-[rgb(var(--text))] px-5 py-3 text-sm font-semibold text-[rgb(var(--bg))] shadow-lg shadow-black/10 transition-all hover:-translate-y-0.5"
          >
            <WandSparkles className="h-4 w-4" />
            Generate New Ideas
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default Projects;
