import React from 'react';
import { usePrompts } from '../context/PromptContext';
import { CATEGORIES, type Category } from '../types/prompt';
import {
  Star,
  Code,
  Megaphone,
  PenTool,
  Mail,
  FileText,
  Database,
  Palette,
  Share2,
  Zap,
  MoreHorizontal,
  Layers,
  FilterX,
} from 'lucide-react';

const categoryIconMap: Record<Category, React.ReactNode> = {
  Coding: <Code className="w-4 h-4 text-sky-500" />,
  Marketing: <Megaphone className="w-4 h-4 text-emerald-500" />,
  'Content Writing': <PenTool className="w-4 h-4 text-purple-500" />,
  Email: <Mail className="w-4 h-4 text-amber-500" />,
  Resume: <FileText className="w-4 h-4 text-indigo-500" />,
  SQL: <Database className="w-4 h-4 text-cyan-500" />,
  Design: <Palette className="w-4 h-4 text-pink-500" />,
  'Social Media': <Share2 className="w-4 h-4 text-rose-500" />,
  Productivity: <Zap className="w-4 h-4 text-yellow-500" />,
  Others: <MoreHorizontal className="w-4 h-4 text-gray-500" />,
};

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const {
    prompts,
    selectedCategory,
    setSelectedCategory,
    favoritesOnly,
    setFavoritesOnly,
    searchQuery,
    setSearchQuery,
  } = usePrompts();

  // Category prompt counts
  const categoryCounts = React.useMemo(() => {
    const counts: Record<string, number> = {};
    CATEGORIES.forEach((c) => (counts[c] = 0));
    prompts.forEach((p) => {
      if (counts[p.category] !== undefined) {
        counts[p.category]++;
      }
    });
    return counts;
  }, [prompts]);

  const favoritesCount = React.useMemo(
    () => prompts.filter((p) => p.isFavorite).length,
    [prompts]
  );

  const isFilterActive =
    selectedCategory !== 'All' || favoritesOnly || searchQuery.trim() !== '';

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setFavoritesOnly(false);
    setSearchQuery('');
  };

  const content = (
    <div className="flex flex-col h-full py-4 px-3">
      {/* Overview Section */}
      <div className="mb-6 px-3">
        <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2">
          Views & Favorites
        </h3>
        <div className="space-y-1">
          {/* All Prompts */}
          <button
            onClick={() => {
              setSelectedCategory('All');
              setFavoritesOnly(false);
              onClose();
            }}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              selectedCategory === 'All' && !favoritesOnly
                ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-semibold'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            <div className="flex items-center gap-3">
              <Layers className="w-4 h-4 text-indigo-500" />
              <span>All Prompts</span>
            </div>
            <span className="text-xs px-2 py-0.5 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
              {prompts.length}
            </span>
          </button>

          {/* Favorites Only */}
          <button
            onClick={() => {
              setFavoritesOnly((prev) => !prev);
              onClose();
            }}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              favoritesOnly
                ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 font-semibold'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            <div className="flex items-center gap-3">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span>Favorites</span>
            </div>
            <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
              {favoritesCount}
            </span>
          </button>
        </div>
      </div>

      {/* Categories Section */}
      <div className="flex-1 overflow-y-auto px-3 scrollbar-thin">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
            Categories ({CATEGORIES.length})
          </h3>
          {isFilterActive && (
            <button
              onClick={handleResetFilters}
              className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              <FilterX className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>

        <div className="space-y-1">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat && !favoritesOnly;
            const count = categoryCounts[cat] || 0;

            return (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setFavoritesOnly(false);
                  onClose();
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-all ${
                  isSelected
                    ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-semibold'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  {categoryIconMap[cat]}
                  <span className="truncate">{cat}</span>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800/80 text-gray-500 dark:text-gray-400 font-normal">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Info */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-800 text-xs text-gray-400 dark:text-gray-500 text-center">
        AI Prompt Library v1.0
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 border-r border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-gray-900/60 backdrop-blur-md shrink-0">
        {content}
      </aside>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden transition-opacity"
        />
      )}

      {/* Mobile Sidebar Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transform transition-transform duration-300 lg:hidden shadow-2xl ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {content}
      </aside>
    </>
  );
};
