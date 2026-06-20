import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock3, Star } from 'lucide-react';

const ResourceCard = ({ resource }) => {
  return (
    <motion.a href={resource.url} target="_blank" rel="noopener noreferrer" whileHover={{ y: -4 }} className="glass-card block overflow-hidden p-0">
      <div className="h-40 bg-gradient-to-br from-indigo-500/25 via-sky-500/15 to-emerald-500/20 p-5">
        <div className="flex items-center justify-between">
          <span className="badge-soft capitalize">{resource.type}</span>
          <div className="flex items-center gap-1 rounded-full border border-[rgb(var(--border))] bg-[rgba(var(--card),0.82)] px-3 py-1 text-xs font-medium text-[rgb(var(--text))]">
            <Star className="h-3.5 w-3.5 text-amber-400" /> 4.8
          </div>
        </div>
        <div className="mt-14 h-1.5 rounded-full bg-white/10">
          <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400" />
        </div>
      </div>
      <div className="space-y-4 p-5">
        <div>
          <h3 className="text-xl font-semibold text-[rgb(var(--text))]">{resource.title}</h3>
          <p className="mt-2 text-sm leading-6 text-[rgb(var(--muted))]">{resource.description || `High quality ${resource.type.toLowerCase()} focused on ${resource.topic}.`}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-[rgb(var(--muted))]">
          <span className="badge-soft">{resource.topic}</span>
          <span className="badge-soft"><Clock3 className="mr-1 h-3.5 w-3.5" /> 12 min</span>
        </div>
        <div className="flex items-center justify-between pt-1">
          <span className="text-sm text-[rgb(var(--muted))]">Open resource</span>
          <ArrowUpRight className="h-5 w-5 text-indigo-500" />
        </div>
      </div>
    </motion.a>
  );
};

export default ResourceCard;
