import React from 'react';
import { usePrompts } from '../context/PromptContext';
import { Layers, Star, FolderKanban, Clock, Sparkles } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { stats } = usePrompts();

  const cards = [
    {
      title: 'Total Prompts',
      value: stats.totalPrompts,
      subtitle: 'Reusable templates',
      icon: <Layers className="w-5 h-5 text-indigo-500" />,
      gradient: 'from-indigo-500/10 via-purple-500/5 to-transparent',
      borderColor: 'border-indigo-200/80 dark:border-indigo-800/50',
      iconBg: 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-200/60 dark:border-indigo-800/60',
      badgeText: 'All Time',
    },
    {
      title: 'Favorite Prompts',
      value: stats.favoritePrompts,
      subtitle: 'Starred for quick access',
      icon: <Star className="w-5 h-5 text-amber-500 fill-amber-500" />,
      gradient: 'from-amber-500/10 via-orange-500/5 to-transparent',
      borderColor: 'border-amber-200/80 dark:border-amber-800/50',
      iconBg: 'bg-amber-50 dark:bg-amber-950/80 border-amber-200/60 dark:border-amber-800/60',
      badgeText: '⭐ Starred',
    },
    {
      title: 'Active Categories',
      value: stats.categoriesCount,
      subtitle: 'Out of 10 categories',
      icon: <FolderKanban className="w-5 h-5 text-emerald-500" />,
      gradient: 'from-emerald-500/10 via-teal-500/5 to-transparent',
      borderColor: 'border-emerald-200/80 dark:border-emerald-800/50',
      iconBg: 'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-200/60 dark:border-emerald-800/60',
      badgeText: 'Organized',
    },
    {
      title: 'Recently Added',
      value: stats.recentlyAdded,
      subtitle: 'Created in last 7 days',
      icon: <Clock className="w-5 h-5 text-purple-500" />,
      gradient: 'from-purple-500/10 via-pink-500/5 to-transparent',
      borderColor: 'border-purple-200/80 dark:border-purple-800/50',
      iconBg: 'bg-purple-50 dark:bg-purple-950/80 border-purple-200/60 dark:border-purple-800/60',
      badgeText: 'Recent',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className={`relative overflow-hidden rounded-2xl border p-5 bg-gradient-to-br ${card.gradient} ${card.borderColor} bg-white dark:bg-slate-900 shadow-sm hover:shadow-lg transition-all duration-300 group`}
        >
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                {card.title}
              </span>
              <div className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                {card.value}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {card.subtitle}
              </p>
            </div>
            <div className={`p-3 rounded-2xl border ${card.iconBg} shadow-sm group-hover:scale-110 transition-transform duration-300`}>
              {card.icon}
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {card.badgeText}
            </span>
            <Sparkles className="w-3 h-3 text-slate-300 dark:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
      ))}
    </div>
  );
};
