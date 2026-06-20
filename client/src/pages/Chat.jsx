import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import API from '../services/api';
import {
  ArrowUpRight,
  Bot,
  BookOpen,
  BrainCircuit,
  Code2,
  Compass,
  Lightbulb,
  Loader2,
  MessageSquareText,
  Send,
  Sparkles,
  User2,
} from 'lucide-react';

const messageVariants = {
  initial: { opacity: 0, y: 14, scale: 0.99 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.28, ease: 'easeOut' },
};

const renderInlineMarkdown = (text) => {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={`${part}-${index}`}
          className="rounded-md border border-[rgb(var(--border))] bg-[rgba(var(--text),0.07)] px-1.5 py-0.5 font-mono text-[0.92em] text-[rgb(var(--text))]"
        >
          {part.slice(1, -1)}
        </code>
      );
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
    <p key={`paragraph-${keyRef.current++}`} className="leading-8">
      {renderInlineMarkdown(paragraphLines.join(' '))}
    </p>
  );
  paragraphLines.length = 0;
};

const flushList = (nodes, listState, keyRef) => {
  if (!listState.items.length) return;

  const Tag = listState.type === 'ol' ? 'ol' : 'ul';
  const listClass = listState.type === 'ol'
    ? 'list-decimal space-y-2 pl-5 leading-8'
    : 'list-disc space-y-2 pl-5 leading-8';

  nodes.push(
    <Tag key={`list-${keyRef.current++}`} className={listClass}>
      {listState.items.map((item, index) => (
        <li key={`${item}-${index}`} className="pl-1">
          {renderInlineMarkdown(item)}
        </li>
      ))}
    </Tag>
  );
  listState.items = [];
  listState.type = null;
};

const MarkdownMessage = ({ text, compact = false }) => {
  const nodes = [];
  const lines = (text || '').replace(/\r\n/g, '\n').split('\n');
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
        <pre
          key={`code-${keyRef.current++}`}
          className="max-w-full overflow-x-auto rounded-2xl border border-[rgb(var(--border))] bg-slate-950 p-4 text-slate-100 shadow-inner"
        >
          {language ? (
            <span className="mb-3 inline-flex rounded-full bg-indigo-500/15 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-indigo-200">
              {language}
            </span>
          ) : null}
          <code className="block min-w-max whitespace-pre font-mono text-sm leading-7">
            {codeLines.join('\n')}
          </code>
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
      const headingClass = heading[1].length === 1
        ? 'text-2xl font-semibold leading-tight'
        : heading[1].length === 2
          ? 'text-xl font-semibold leading-snug'
          : 'text-lg font-semibold leading-snug';

      nodes.push(
        <Tag key={`heading-${keyRef.current++}`} className={headingClass}>
          {renderInlineMarkdown(heading[2])}
        </Tag>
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

  return (
    <div className={`min-w-0 max-w-full break-words text-sm text-[rgb(var(--text))] ${compact ? 'space-y-2' : 'space-y-4'}`}>
      {nodes}
    </div>
  );
};

const TypingIndicator = () => (
  <motion.div {...messageVariants} className="flex justify-start">
    <div className="flex max-w-[88%] items-start gap-3 sm:max-w-[760px]">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--card),0.88)] text-indigo-500 shadow-sm">
        <Loader2 className="h-4 w-4 animate-spin" />
      </div>
      <div className="rounded-3xl border border-[rgb(var(--border))] bg-[rgba(var(--card),0.88)] px-5 py-4 shadow-lg shadow-black/5">
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((dot) => (
            <motion.span
              key={dot}
              animate={{ opacity: [0.35, 1, 0.35], y: [0, -3, 0] }}
              transition={{ duration: 1.1, repeat: Infinity, delay: dot * 0.15 }}
              className="h-2 w-2 rounded-full bg-[rgb(var(--muted))]"
            />
          ))}
        </div>
      </div>
    </div>
  </motion.div>
);

const ChatBubble = ({ message }) => {
  const isUser = message.sender === 'user';

  return (
    <motion.div
      {...messageVariants}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div className={`flex max-w-[92%] items-start gap-3 sm:max-w-[760px] ${isUser ? 'flex-row-reverse' : ''}`}>
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border shadow-sm ${
            isUser
              ? 'border-indigo-500/30 bg-indigo-500/10 text-indigo-500'
              : 'border-[rgb(var(--border))] bg-[rgba(var(--card),0.9)] text-indigo-500'
          }`}
        >
          {isUser ? <User2 className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
        </div>

        <div
          className={`min-w-0 rounded-3xl border px-5 py-4 shadow-lg shadow-black/5 ${
            isUser
              ? 'border-indigo-500/20 bg-indigo-500/10'
              : 'border-[rgb(var(--border))] bg-[rgba(var(--card),0.9)]'
          }`}
        >
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[rgb(var(--muted))]">
            {isUser ? 'You' : 'SkillPath Mentor'}
          </div>
          <MarkdownMessage text={message.text} compact={isUser} />
        </div>
      </div>
    </motion.div>
  );
};

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages, loading]);

  useEffect(() => {
    const fetchHistory = async () => {
      const { data } = await API.get('/chat/history');
      if (data.messages) {
        setMessages(data.messages);
      }
    };
    fetchHistory();
  }, []);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = '0px';
    textarea.style.height = `${Math.min(textarea.scrollHeight, 180)}px`;
  }, [input]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const { data } = await API.post('/chat', { message: input });
      const aiMessage = { sender: 'ai', text: data.answer };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Failed to send message', error);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = useMemo(() => [
    { label: 'Create a roadmap for React', icon: Compass },
    { label: 'Suggest ML projects', icon: BrainCircuit },
    { label: 'Explain DSA concepts', icon: Code2 },
    { label: 'Recommend learning resources', icon: BookOpen },
  ], []);

  return (
    <div className="section-shell pt-28 pb-10 sm:pt-32 sm:pb-14">
      <section className="mx-auto flex min-h-[calc(100vh-7rem)] max-w-6xl flex-col overflow-hidden rounded-[2rem] border border-[rgb(var(--border))] bg-[rgba(var(--card),0.76)] shadow-2xl shadow-black/10 backdrop-blur-xl">
        <header className="border-b border-[rgb(var(--border))] bg-[rgba(var(--card),0.88)] px-5 py-5 backdrop-blur-xl sm:px-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge-soft gap-2">
                  <Sparkles className="h-4 w-4 text-indigo-500" />
                  AI Mentor
                </span>
                <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-500">
                  Learning support
                </span>
              </div>
              <h1 className="mt-4 text-2xl font-semibold tracking-tight text-[rgb(var(--text))] sm:text-3xl">
                Ask anything about learning, careers, or projects
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-[rgb(var(--muted))]">
                Your SkillPath mentor can explain concepts, shape study plans, suggest projects, and recommend resources while keeping the conversation focused.
              </p>
            </div>

            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.34)] px-4 py-3 text-sm font-semibold text-[rgb(var(--text))] transition-all hover:border-indigo-500/50 hover:bg-indigo-500/10"
            >
              <ArrowUpRight className="h-4 w-4" />
              Conversation
            </button>
          </div>
        </header>

        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-7">
            <div className="mx-auto flex max-w-4xl flex-col gap-5">
              {messages.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="py-6 sm:py-10"
                >
                  <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-500 shadow-lg shadow-indigo-500/10">
                      <MessageSquareText className="h-7 w-7" />
                    </div>
                    <h2 className="mt-6 text-3xl font-semibold tracking-tight text-[rgb(var(--text))]">
                      Meet your AI learning mentor
                    </h2>
                    <p className="mt-3 max-w-xl text-base leading-8 text-[rgb(var(--muted))]">
                      Start with a goal, a confusing topic, a project idea, or a resource request. The mentor will help turn it into clear next steps.
                    </p>
                  </div>

                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    {suggestions.map(({ label, icon: Icon }) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => setInput(label)}
                        className="group flex min-h-24 items-start gap-4 rounded-3xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.28)] p-4 text-left transition-all hover:-translate-y-0.5 hover:border-indigo-500/50 hover:bg-indigo-500/10"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[rgba(var(--card),0.9)] text-indigo-500 ring-1 ring-[rgb(var(--border))] transition-colors group-hover:ring-indigo-500/40">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block font-semibold text-[rgb(var(--text))]">{label}</span>
                          <span className="mt-1 block text-sm leading-6 text-[rgb(var(--muted))]">Use this as a starting prompt.</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : null}

              <AnimatePresence initial={false}>
                {messages.map((msg, index) => (
                  <ChatBubble key={`${msg.sender}-${index}`} message={msg} />
                ))}
                {loading ? <TypingIndicator key="typing-indicator" /> : null}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>
          </div>

          <div className="border-t border-[rgb(var(--border))] bg-[rgba(var(--card),0.9)] p-4 backdrop-blur-xl sm:p-6">
            <div className="mx-auto max-w-4xl">
              {messages.length > 0 ? (
                <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
                  {suggestions.map(({ label }) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setInput(label)}
                      className="shrink-0 rounded-full border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.32)] px-3.5 py-2 text-sm text-[rgb(var(--muted))] transition-colors hover:border-indigo-500/50 hover:bg-indigo-500/10 hover:text-[rgb(var(--text))]"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              ) : null}

              <form
                onSubmit={handleSend}
                className="flex items-end gap-3 rounded-[1.5rem] border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.42)] p-2.5 shadow-xl shadow-black/10 transition-colors focus-within:border-indigo-500/50 focus-within:bg-[rgba(var(--bg),0.55)]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500">
                  <Lightbulb className="h-5 w-5" />
                </div>
                <textarea
                  ref={textareaRef}
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything about technology..."
                  className="max-h-44 min-h-[44px] flex-1 resize-none overflow-y-auto bg-transparent py-3 text-sm leading-6 text-[rgb(var(--text))] outline-none placeholder:text-[rgb(var(--muted))]"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[rgb(var(--text))] text-[rgb(var(--bg))] shadow-lg shadow-black/10 transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0"
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
              <p className="mt-3 text-center text-xs text-[rgb(var(--muted))]">
                AI mentor responses can need review. Use them as guidance, then verify details for important decisions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Chat;
