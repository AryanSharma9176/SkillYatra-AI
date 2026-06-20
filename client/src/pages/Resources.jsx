import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import API from '../services/api';
import { toast } from 'react-toastify';
import {
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Code2,
  Compass,
  Database,
  FileText,
  GraduationCap,
  Layers3,
  Library,
  Loader2,
  LockKeyhole,
  MonitorSmartphone,
  PlayCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Wrench,
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.38, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const typeIcons = {
  videos: PlayCircle,
  video: PlayCircle,
  courses: GraduationCap,
  course: GraduationCap,
  articles: FileText,
  article: FileText,
  docs: BookOpen,
  doc: BookOpen,
  tools: Wrench,
  tool: Wrench,
};

const categoryOptions = [
  { label: 'Web Development', icon: Code2 },
  { label: 'Data Science', icon: Database },
  { label: 'Machine Learning', icon: BrainCircuit },
  { label: 'AI', icon: Sparkles },
  { label: 'Cyber Security', icon: ShieldCheck },
  { label: 'Mobile Development', icon: MonitorSmartphone },
];

const filters = ['All', 'Videos', 'Courses', 'Articles', 'Docs', 'Tools'];

const getResourceType = (resource) => resource.type || 'Resource';

const getTopic = (resource) => resource.topic || resource.category || 'General learning';

const getDifficulty = (index) => ['Beginner', 'Intermediate', 'Advanced'][index % 3];

const getIcon = (type) => {
  const key = type.toLowerCase();
  return typeIcons[key] || Library;
};

const ResourceCard = ({ resource, index, featured = false }) => {
  const type = getResourceType(resource);
  const topic = getTopic(resource);
  const difficulty = resource.difficulty || getDifficulty(index);
  const Icon = getIcon(type);

  return (
    <motion.a
      variants={fadeUp}
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -6 }}
      className={`group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.78)] shadow-xl shadow-black/5 backdrop-blur-xl transition-colors hover:border-indigo-500/45 ${
        featured ? 'md:grid md:grid-cols-[0.9fr_1.1fr]' : ''
      }`}
    >
      <div className={`relative overflow-hidden bg-[rgba(var(--bg),0.38)] p-5 ${featured ? 'min-h-64 md:min-h-full' : 'min-h-44'}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.22),transparent_34%),radial-gradient(circle_at_85%_25%,rgba(14,165,233,0.14),transparent_30%),radial-gradient(circle_at_55%_90%,rgba(34,197,94,0.12),transparent_36%)]" />
        <div className="relative flex items-center justify-between gap-3">
          <span className="badge-soft capitalize">{type}</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-500">
            <Star className="h-3.5 w-3.5 fill-current" />
            {featured ? 'Featured' : 'Curated'}
          </span>
        </div>

        <div className="relative mt-10 flex items-end justify-between gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-[rgb(var(--border))] bg-[rgba(var(--card),0.84)] text-indigo-500 shadow-lg shadow-black/10 transition-transform group-hover:scale-105">
            <Icon className="h-7 w-7" />
          </div>
          <div className="min-w-0 text-right">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[rgb(var(--muted))]">Topic</p>
            <p className="mt-1 max-w-40 truncate text-sm font-semibold text-[rgb(var(--text))]">{topic}</p>
          </div>
        </div>

        <div className="relative mt-8 h-1.5 overflow-hidden rounded-full bg-[rgba(var(--text),0.08)]">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: featured ? '88%' : `${64 + (index % 4) * 8}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-400"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-500">{difficulty}</span>
          <span className="rounded-full border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.32)] px-3 py-1 text-xs font-semibold text-[rgb(var(--muted))]">{topic}</span>
        </div>

        <div className="mt-4 flex-1">
          <h3 className={`${featured ? 'text-2xl' : 'text-xl'} font-semibold leading-snug text-[rgb(var(--text))]`}>
            {resource.title}
          </h3>
          <p className="mt-3 line-clamp-3 text-sm leading-7 text-[rgb(var(--muted))]">
            {resource.description || `A curated ${type.toLowerCase()} selected to help you build confidence in ${topic}.`}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-[rgb(var(--border))] pt-4">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-[rgb(var(--muted))]">
            <Compass className="h-4 w-4 text-indigo-500" />
            Open resource
          </span>
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[rgb(var(--text))] text-[rgb(var(--bg))] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </motion.a>
  );
};

const Resources = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const { data } = await API.get(`/resources?type=${filter}`);
        setResources(data);
      } catch (error) {
        toast.error('Failed to fetch resources.');
      } finally {
        setLoading(false);
      }
    };
    fetchResources();
  }, [filter]);

  const filteredResources = useMemo(() => resources.filter((res) =>
    res.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (res.description || '').toLowerCase().includes(searchTerm.toLowerCase())
  ), [resources, searchTerm]);

  const featuredResources = useMemo(() => filteredResources.slice(0, 2), [filteredResources]);
  const libraryResources = useMemo(() => filteredResources.slice(2), [filteredResources]);
  const topicCount = useMemo(() => new Set(resources.map((resource) => getTopic(resource))).size, [resources]);

  const stats = [
    { label: 'Resources', value: resources.length || 0, icon: Library },
    { label: 'Topics', value: topicCount || 0, icon: Layers3 },
    { label: 'Formats', value: filters.length - 1, icon: BookOpen },
  ];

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
                  Resource Library
                </span>
                <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-500">
                  Personalized hub
                </span>
              </div>
              <h1 className="mt-5 max-w-4xl text-3xl font-semibold tracking-tight text-[rgb(var(--text))] sm:text-5xl">
                Discover curated resources for every learning milestone
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[rgb(var(--muted))]">
                Search courses, videos, articles, docs, and tools that support your roadmap with a clean library built for focused study.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
              {stats.map(({ label, value, icon: Icon }) => (
                <div key={label} className="rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.34)] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-2xl font-semibold text-[rgb(var(--text))]">{loading ? '--' : value}</p>
                      <p className="text-sm text-[rgb(var(--muted))]">{label}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div variants={fadeUp} className="mt-8 grid gap-4 xl:grid-cols-[minmax(0,1fr)_auto]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[rgb(var(--muted))]" />
              <input
                type="text"
                placeholder="Search resources, topics, descriptions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.42)] px-12 py-4 text-sm text-[rgb(var(--text))] shadow-lg shadow-black/5 outline-none transition-all placeholder:text-[rgb(var(--muted))] focus:border-indigo-500/60 focus:bg-[rgba(var(--bg),0.56)] focus:ring-4 focus:ring-indigo-500/10"
              />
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
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        initial="hidden"
        animate="show"
        variants={stagger}
        className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"
      >
        {categoryOptions.map(({ label, icon: Icon }) => (
          <motion.button
            key={label}
            variants={fadeUp}
            type="button"
            onClick={() => setSearchTerm(label)}
            className="group rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--card),0.64)] p-4 text-left shadow-lg shadow-black/5 backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-indigo-500/45 hover:bg-indigo-500/10"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[rgba(var(--bg),0.42)] text-indigo-500 ring-1 ring-[rgb(var(--border))] transition-colors group-hover:ring-indigo-500/40">
              <Icon className="h-5 w-5" />
            </div>
            <p className="mt-3 text-sm font-semibold leading-6 text-[rgb(var(--text))]">{label}</p>
          </motion.button>
        ))}
      </motion.section>

      {loading ? (
        <div className="mt-8 rounded-[1.75rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-8 text-center text-[rgb(var(--muted))] shadow-xl shadow-black/5">
          <Loader2 className="mx-auto h-6 w-6 animate-spin text-indigo-500" />
          <p className="mt-3 font-medium">Loading curated resources...</p>
        </div>
      ) : filteredResources.length ? (
        <>
          <section className="mt-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="badge-soft">Featured resources</p>
                <h2 className="mt-3 text-2xl font-semibold text-[rgb(var(--text))]">Start with these picks</h2>
              </div>
              <p className="text-sm text-[rgb(var(--muted))]">{filteredResources.length} results found</p>
            </div>

            <motion.div
              initial="hidden"
              animate="show"
              variants={stagger}
              className="mt-5 grid gap-5 lg:grid-cols-2"
            >
              {featuredResources.map((resource, index) => (
                <ResourceCard key={resource._id || `${resource.title}-${index}`} resource={resource} index={index} featured />
              ))}
            </motion.div>
          </section>

          <section className="mt-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="badge-soft">Learning library</p>
                <h2 className="mt-3 text-2xl font-semibold text-[rgb(var(--text))]">All curated resources</h2>
              </div>
            </div>

            <motion.div
              initial="hidden"
              animate="show"
              variants={stagger}
              className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
            >
              {(libraryResources.length ? libraryResources : featuredResources).map((resource, index) => (
                <ResourceCard key={resource._id || `${resource.title}-${index}`} resource={resource} index={index + 2} />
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
            <LockKeyhole className="h-7 w-7" />
          </div>
          <h2 className="mt-5 text-2xl font-semibold text-[rgb(var(--text))]">No resources found</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[rgb(var(--muted))]">
            Try a broader keyword, switch the format filter, or choose one of the learning categories above to restart discovery.
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default Resources;
