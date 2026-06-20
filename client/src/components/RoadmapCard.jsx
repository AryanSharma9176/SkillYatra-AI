import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookMarked,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Layers3,
  Loader2,
  Lock,
  PlayCircle,
  Sparkles,
  Target,
  Timer,
  X,
} from 'lucide-react';
import API from '../services/api';
import { toast } from 'react-toastify';

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.42, ease: 'easeOut' } },
};

const modalMotion = {
  initial: { opacity: 0, scale: 0.97, y: 18 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.97, y: 18 },
  transition: { duration: 0.25, ease: 'easeOut' },
};

const StatusBadge = ({ status }) => {
  if (status === 'completed') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-500">
        <CheckCircle2 className="h-3.5 w-3.5" />
        Completed
      </span>
    );
  }

  if (status === 'active') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-500">
        <Sparkles className="h-3.5 w-3.5" />
        Active
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.38)] px-3 py-1 text-xs font-semibold text-[rgb(var(--muted))]">
      <Lock className="h-3.5 w-3.5" />
      Upcoming
    </span>
  );
};

const ResourceLink = ({ resource }) => {
  const isUrl = /^https?:\/\//i.test(resource);
  const label = isUrl ? resource.replace(/^https?:\/\//, '').split('/')[0] : resource;

  if (!isUrl) {
    return (
      <span className="badge-soft max-w-full truncate">
        {label}
      </span>
    );
  }

  return (
    <a
      href={resource}
      target="_blank"
      rel="noreferrer"
      className="inline-flex max-w-full items-center gap-1.5 truncate rounded-full border border-[rgb(var(--border))] bg-[rgba(var(--card),0.8)] px-3 py-1 text-xs font-medium text-[rgb(var(--text))] transition-colors hover:border-indigo-500/50 hover:bg-indigo-500/10"
    >
      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
      <span className="truncate">{label}</span>
    </a>
  );
};

const renderInlineMarkdown = (text) => {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={`${part}-${index}`}>{part.slice(1, -1)}</code>;
    }

    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={`${part}-${index}`}>{part.slice(2, -2)}</strong>;
    }

    return part;
  });
};

const flushParagraph = (nodes, paragraphLines, keyRef) => {
  if (!paragraphLines.length) return;

  nodes.push(
    <p key={`paragraph-${keyRef.current++}`}>
      {renderInlineMarkdown(paragraphLines.join(' '))}
    </p>
  );
  paragraphLines.length = 0;
};

const flushList = (nodes, listState, keyRef) => {
  if (!listState.items.length) return;

  const Tag = listState.type === 'ol' ? 'ol' : 'ul';
  nodes.push(
    <Tag key={`list-${keyRef.current++}`}>
      {listState.items.map((item, index) => (
        <li key={`${item}-${index}`}>{renderInlineMarkdown(item)}</li>
      ))}
    </Tag>
  );
  listState.items = [];
  listState.type = null;
};

const LessonMarkdown = ({ content }) => {
  const nodes = [];
  const lines = (content || '').replace(/\r\n/g, '\n').split('\n');
  const paragraphLines = [];
  const listState = { type: null, items: [] };
  const keyRef = { current: 0 };

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const trimmed = line.trim();

    if (trimmed.startsWith('```')) {
      flushParagraph(nodes, paragraphLines, keyRef);
      flushList(nodes, listState, keyRef);

      const language = trimmed.slice(3).trim();
      const codeLines = [];
      index += 1;

      while (index < lines.length && !lines[index].trim().startsWith('```')) {
        codeLines.push(lines[index]);
        index += 1;
      }

      nodes.push(
        <pre key={`code-${keyRef.current++}`}>
          {language ? <span className="lesson-code-label">{language}</span> : null}
          <code>{codeLines.join('\n')}</code>
        </pre>
      );
      continue;
    }

    if (!trimmed) {
      flushParagraph(nodes, paragraphLines, keyRef);
      flushList(nodes, listState, keyRef);
      continue;
    }

    const heading = trimmed.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      flushParagraph(nodes, paragraphLines, keyRef);
      flushList(nodes, listState, keyRef);
      const Tag = `h${heading[1].length}`;
      nodes.push(
        <Tag key={`heading-${keyRef.current++}`}>
          {renderInlineMarkdown(heading[2])}
        </Tag>
      );
      continue;
    }

    if (trimmed.startsWith('>')) {
      flushParagraph(nodes, paragraphLines, keyRef);
      flushList(nodes, listState, keyRef);
      nodes.push(
        <blockquote key={`quote-${keyRef.current++}`}>
          {renderInlineMarkdown(trimmed.replace(/^>\s?/, ''))}
        </blockquote>
      );
      continue;
    }

    const unordered = trimmed.match(/^[-*]\s+(.+)$/);
    const ordered = trimmed.match(/^\d+\.\s+(.+)$/);
    if (unordered || ordered) {
      flushParagraph(nodes, paragraphLines, keyRef);
      const nextType = ordered ? 'ol' : 'ul';
      if (listState.type && listState.type !== nextType) {
        flushList(nodes, listState, keyRef);
      }
      listState.type = nextType;
      listState.items.push((ordered || unordered)[1]);
      continue;
    }

    flushList(nodes, listState, keyRef);
    paragraphLines.push(trimmed);
  }

  flushParagraph(nodes, paragraphLines, keyRef);
  flushList(nodes, listState, keyRef);

  return <div className="lesson-markdown">{nodes}</div>;
};

const RoadmapCard = ({ step, index, totalSteps = 0, status = 'locked', onStepComplete }) => {
  const [showLearnModal, setShowLearnModal] = useState(false);
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [learningContent, setLearningContent] = useState('');
  const [quiz, setQuiz] = useState(null);
  const [userAnswers, setUserAnswers] = useState({});
  const [quizResult, setQuizResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const leftAligned = index % 2 === 0;
  const difficulty = useMemo(() => ['Foundation', 'Practice', 'Mastery'][index % 3], [index]);
  const markerStyles = {
    completed: 'border-emerald-500/40 bg-[rgb(var(--text))] text-[rgb(var(--bg))]',
    active: 'border-indigo-500/40 bg-[rgb(var(--text))] text-[rgb(var(--bg))]',
    locked: 'border-[rgb(var(--border))] bg-[rgb(var(--card))] text-[rgb(var(--muted))]',
  };

  useEffect(() => {
    if (!showLearnModal) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showLearnModal]);

  const handleLearnNow = async () => {
    setLoading(true);
    setLearningContent('');
    setShowLearnModal(true);
    try {
      const { data } = await API.post('/roadmap/learn', { topic: step.title });
      setLearningContent(data.content);
    } catch (error) {
      toast.error('Failed to load learning content.');
    } finally {
      setLoading(false);
    }
  };

  const handleTestKnowledge = async () => {
    setLoading(true);
    setQuiz(null);
    setQuizResult(null);
    setUserAnswers({});
    setShowQuizModal(true);
    try {
      const { data } = await API.post('/roadmap/quiz', { topic: step.quizTopic });
      setQuiz(data);
    } catch (error) {
      toast.error('Failed to load quiz.');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (qIndex, option) => {
    setUserAnswers((current) => ({ ...current, [qIndex]: option }));
  };

  const submitQuiz = async () => {
    if (!quiz?.length) return;

    let score = 0;
    quiz.forEach((q, qIndex) => {
      if (userAnswers[qIndex] === q.correctAnswer) {
        score++;
      }
    });

    const percentage = Math.round((score / quiz.length) * 100);
    setQuizResult({ score, percentage });

    if (percentage >= 70) {
      toast.success(`Quiz passed with ${percentage}%!`);
      await API.put('/roadmap/complete', { stepId: step._id });
      onStepComplete();
      setShowQuizModal(false);
    } else {
      toast.error(`Quiz failed with ${percentage}%. Please try again.`);
    }
  };

  return (
    <>
      <motion.article
        variants={cardVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.24 }}
        className="relative lg:grid lg:grid-cols-[minmax(0,1fr)_72px_minmax(0,1fr)]"
      >
        <div className="absolute left-0 top-8 z-10 lg:static lg:col-start-2 lg:row-start-1 lg:flex lg:justify-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className={`relative flex h-12 w-12 items-center justify-center rounded-2xl border text-sm font-semibold shadow-lg shadow-black/10 ${markerStyles[status]}`}
          >
            {status === 'completed' ? <CheckCircle2 className="h-5 w-5" /> : index + 1}
            {status === 'active' ? <span className="absolute inset-0 rounded-2xl bg-indigo-500/30 blur-xl" /> : null}
          </motion.div>
        </div>

        <motion.div
          whileHover={{ y: -4 }}
          className={`ml-16 lg:ml-0 ${leftAligned ? 'lg:col-start-1 lg:row-start-1 lg:pr-6' : 'lg:col-start-3 lg:row-start-1 lg:pl-6'}`}
        >
          <div className="overflow-hidden rounded-[1.75rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.82)] shadow-xl shadow-black/5 backdrop-blur-xl transition-colors duration-300 hover:border-indigo-500/40">
            <div className={`h-1.5 ${status === 'completed' ? 'bg-emerald-500' : status === 'active' ? 'bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-400' : 'bg-[rgb(var(--border))]'}`} />

            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge-soft">Milestone {index + 1} of {totalSteps}</span>
                <span className="badge-soft">{difficulty}</span>
                <StatusBadge status={status} />
              </div>

              <div className="mt-5 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="text-2xl font-semibold tracking-tight text-[rgb(var(--text))]">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[rgb(var(--muted))]">{step.description}</p>
                </div>
                <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500 sm:flex">
                  <Layers3 className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.36)] p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-[rgb(var(--text))]">
                    <Timer className="h-4 w-4 text-indigo-500" />
                    Duration
                  </div>
                  <p className="mt-2 text-sm text-[rgb(var(--muted))]">{step.duration || 'Self-paced'}</p>
                </div>
                <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.36)] p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-[rgb(var(--text))]">
                    <Target className="h-4 w-4 text-emerald-500" />
                    Quiz focus
                  </div>
                  <p className="mt-2 truncate text-sm text-[rgb(var(--muted))]">{step.quizTopic || step.title}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {(step.resources || []).slice(0, 3).map((resource) => (
                  <ResourceLink key={resource} resource={resource} />
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleLearnNow}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[rgb(var(--text))] px-4 py-3 text-sm font-semibold text-[rgb(var(--bg))] transition-all duration-300 hover:-translate-y-0.5"
                >
                  <PlayCircle className="h-4 w-4" />
                  Learn Now
                </button>
                <button
                  type="button"
                  onClick={handleTestKnowledge}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] px-4 py-3 text-sm font-semibold text-[rgb(var(--text))] transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-500/50 hover:bg-indigo-500/10"
                >
                  <BookMarked className="h-4 w-4" />
                  Test Knowledge
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.article>

      <AnimatePresence>
        {showLearnModal ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[rgba(var(--bg),0.72)] p-3 backdrop-blur-xl sm:p-5"
          >
            <motion.div
              {...modalMotion}
              className="lesson-modal flex max-h-[92vh] w-full flex-col overflow-hidden rounded-[1.75rem] border border-[rgb(var(--border))] bg-[rgb(var(--card))] shadow-2xl shadow-black/20"
            >
              <div className="lesson-modal-header sticky top-0 z-20 border-b border-[rgb(var(--border))] bg-[rgba(var(--card),0.96)] px-5 py-4 backdrop-blur-xl sm:px-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="badge-soft">Learn Now</p>
                    <h2 className="mt-3 text-xl font-semibold leading-7 text-[rgb(var(--text))] sm:text-2xl">{step.title}</h2>
                    <p className="mt-2 break-words text-sm text-[rgb(var(--muted))]">{step.quizTopic}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowLearnModal(false)}
                    className="sticky top-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.58)] text-[rgb(var(--text))] transition-colors hover:border-indigo-500/50 hover:bg-indigo-500/10"
                    aria-label="Close learning content"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="lesson-scroll min-h-0 overflow-y-auto px-4 py-5 sm:px-6 sm:py-7">
                <div className="lesson-container">
                  <div className="lesson-content rounded-3xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.32)] p-5 sm:p-7">
                    {loading ? (
                      <div className="flex min-h-64 items-center justify-center gap-3 text-[rgb(var(--muted))]">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Loading content...
                      </div>
                    ) : (
                      <LessonMarkdown content={learningContent} />
                    )}
                  </div>

                  <aside className="mt-5 grid gap-4 md:grid-cols-2">
                    <div className="rounded-3xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.32)] p-5">
                      <p className="text-sm font-semibold text-[rgb(var(--text))]">Resources</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {(step.resources || []).length ? (
                          (step.resources || []).map((resource) => <ResourceLink key={resource} resource={resource} />)
                        ) : (
                          <p className="text-sm text-[rgb(var(--muted))]">No external resources attached to this milestone.</p>
                        )}
                      </div>
                    </div>

                    <div className="rounded-3xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.32)] p-5">
                      <p className="text-sm font-semibold text-[rgb(var(--text))]">Recommended practice</p>
                      <div className="mt-4 space-y-3 text-sm text-[rgb(var(--muted))]">
                        {['Read the concept once, then summarize it.', 'Build a small example before moving on.', 'Use the quiz to confirm retention.'].map((item) => (
                          <p key={item} className="flex items-start gap-2">
                            <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                            {item}
                          </p>
                        ))}
                      </div>
                    </div>
                  </aside>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {showQuizModal ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(var(--bg),0.72)] p-3 backdrop-blur-xl sm:p-5"
          >
            <motion.div
              {...modalMotion}
              className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[1.75rem] border border-[rgb(var(--border))] bg-[rgb(var(--card))] shadow-2xl shadow-black/20"
            >
              <div className="sticky top-0 z-10 border-b border-[rgb(var(--border))] bg-[rgba(var(--card),0.96)] px-5 py-4 backdrop-blur-xl sm:px-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="badge-soft">Knowledge Check</p>
                    <h2 className="mt-3 truncate text-2xl font-semibold text-[rgb(var(--text))]">{step.quizTopic}</h2>
                    <p className="mt-2 text-sm text-[rgb(var(--muted))]">Score 70% or higher to complete this milestone.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowQuizModal(false)}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.36)] text-[rgb(var(--text))] transition-colors hover:border-indigo-500/50 hover:bg-indigo-500/10"
                    aria-label="Close quiz"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="min-h-0 overflow-y-auto p-5 sm:p-6">
                {loading ? (
                  <div className="flex min-h-64 items-center justify-center gap-3 text-[rgb(var(--muted))]">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Loading quiz...
                  </div>
                ) : (
                  <div className="space-y-4">
                    {quiz?.map((q, qIndex) => (
                      <div key={qIndex} className="rounded-3xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.32)] p-5">
                        <div className="flex items-start gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[rgb(var(--text))] text-sm font-semibold text-[rgb(var(--bg))]">
                            {qIndex + 1}
                          </div>
                          <p className="pt-1 text-lg font-semibold leading-7 text-[rgb(var(--text))]">{q.question}</p>
                        </div>

                        <div className="mt-5 grid gap-3 sm:grid-cols-2">
                          {q.options.map((option, oIndex) => {
                            const selected = userAnswers[qIndex] === option;
                            return (
                              <label
                                key={oIndex}
                                className={`flex cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3 text-sm transition-all duration-300 ${
                                  selected
                                    ? 'border-indigo-500/60 bg-indigo-500/10 text-[rgb(var(--text))]'
                                    : 'border-[rgb(var(--border))] bg-[rgba(var(--card),0.58)] text-[rgb(var(--muted))] hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-[rgb(var(--text))]'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={`q${qIndex}`}
                                  value={option}
                                  onChange={() => handleAnswerChange(qIndex, option)}
                                  className="sr-only"
                                />
                                <span className={`mt-1 h-3 w-3 shrink-0 rounded-full border ${selected ? 'border-indigo-500 bg-indigo-500' : 'border-[rgb(var(--muted))]'}`} />
                                <span className="leading-6">{option}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t border-[rgb(var(--border))] bg-[rgba(var(--card),0.96)] px-5 py-4 backdrop-blur-xl sm:px-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-medium text-[rgb(var(--text))]">Completion requirement</p>
                    <p className="mt-1 text-sm text-[rgb(var(--muted))]">Pass the quiz to mark this step completed.</p>
                    {quizResult ? (
                      <p className={`mt-2 text-sm font-semibold ${quizResult.percentage >= 70 ? 'text-emerald-500' : 'text-rose-500'}`}>
                        Score: {quizResult.score}/{quiz?.length || 0} ({quizResult.percentage}%)
                      </p>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={submitQuiz}
                    disabled={loading || !quiz?.length}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[rgb(var(--text))] px-5 py-3 text-sm font-semibold text-[rgb(var(--bg))] transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    Submit Quiz
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
};

export default RoadmapCard;
