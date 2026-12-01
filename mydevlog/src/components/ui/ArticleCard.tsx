import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';
import type { Article } from '../../data/articles';

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
  index?: number;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, featured = false, index = 0 }) => {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  // Get color themes based on gradient to keep it extremely cohesive and premium
  const getThemeColors = (gradient: string) => {
    if (gradient.includes('violet')) return { text: 'text-violet-600 dark:text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/20', dot: 'bg-violet-500', glow: 'group-hover:shadow-violet-500/10' };
    if (gradient.includes('emerald')) return { text: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', dot: 'bg-emerald-500', glow: 'group-hover:shadow-emerald-500/10' };
    if (gradient.includes('blue')) return { text: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', dot: 'bg-blue-500', glow: 'group-hover:shadow-blue-500/10' };
    if (gradient.includes('orange')) return { text: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', dot: 'bg-amber-500', glow: 'group-hover:shadow-amber-500/10' };
    return { text: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/20', dot: 'bg-rose-500', glow: 'group-hover:shadow-rose-500/10' };
  };

  const colors = getThemeColors(article.coverGradient);

  if (featured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="group relative"
      >
        <Link
          to={`/article/${article.slug}`}
          className="relative block h-full rounded-xl bg-white dark:bg-ink-900 neo-card hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-200 overflow-hidden"
        >
          {/* Crisp accent top bar */}
          <div className={`h-1.5 bg-gradient-to-r ${article.coverGradient}`} />

          <div className="p-6 sm:p-7 flex flex-col h-full justify-between">
            <div>
              {/* Category + Indicator */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${colors.dot} animate-pulse`} />
                  <span className={`text-[10px] font-bold tracking-widest uppercase ${colors.text}`}>
                    {article.category}
                  </span>
                </div>
                {article.trending && (
                  <span className="text-[9px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Trending
                  </span>
                )}
              </div>

              {/* Title */}
              <h3 className="font-display font-bold text-slate-900 dark:text-white text-xl sm:text-2xl tracking-tight leading-snug mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300">
                {article.title}
              </h3>

              {/* Excerpt */}
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans line-clamp-3 mb-6">
                {article.excerpt}
              </p>
            </div>

            <div>
              {/* Custom refined tags */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {article.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="text-[10px] font-mono font-medium px-2.5 py-1 rounded-md bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-400 border border-slate-900/20 dark:border-white/20 transition-colors">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Meta information bar */}
              <div className="flex items-center justify-between pt-5 border-t border-slate-900/15 dark:border-white/15">
                <div className="flex items-center gap-4 text-[11px] font-mono font-medium text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Clock size={12} />
                    <span>{article.readingTime} min read</span>
                  </div>
                  <span>·</span>
                  <span>{formattedDate}</span>
                </div>
                <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-white/10 flex items-center justify-center text-slate-700 dark:text-slate-200 group-hover:bg-indigo-600 group-hover:text-white neo-btn">
                  <ArrowRight size={14} />
                </div>
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    );
  }

  // Refined List Card (Compact)
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group"
    >
      <Link
        to={`/article/${article.slug}`}
        className="flex items-center gap-4 p-4 mb-3 rounded-xl bg-white dark:bg-ink-900 neo-card hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-200"
      >
        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-slate-50 dark:bg-white/5 border border-slate-900/20 dark:border-white/20 flex items-center justify-center text-xl">
          {article.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
            <span className={`text-[10px] font-mono font-bold tracking-wider uppercase ${colors.text}`}>{article.category}</span>
          </div>
          <h3 className="font-display font-semibold text-slate-900 dark:text-white text-base leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200 mb-1">
            {article.title}
          </h3>
          <p className="text-[11px] font-mono font-medium text-slate-500 dark:text-slate-400">
            {formattedDate} · {article.readingTime} min read
          </p>
        </div>
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-50 dark:bg-white/10 text-slate-700 dark:text-slate-200 group-hover:bg-indigo-600 group-hover:text-white neo-btn shrink-0">
          <ArrowRight size={14} />
        </div>
      </Link>
    </motion.div>
  );
};

export default ArticleCard;
