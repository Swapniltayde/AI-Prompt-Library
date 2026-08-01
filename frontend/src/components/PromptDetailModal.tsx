import React from 'react';
import { usePrompts } from '../context/PromptContext';
import { X, Copy, Star, Pin, Calendar, Tag, Sparkles } from 'lucide-react';

export const PromptDetailModal: React.FC = () => {
  const { viewingPrompt, setViewingPrompt, copyToClipboard, toggleFavorite, togglePin } =
    usePrompts();

  if (!viewingPrompt) return null;

  const formattedDate = new Date(viewingPrompt.createdAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div
        className="w-full max-w-2xl bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between bg-gray-50/50 dark:bg-gray-900/50">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800">
              {viewingPrompt.category}
            </span>
            {viewingPrompt.isPinned && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                <Pin className="w-3.5 h-3.5 fill-indigo-600 dark:fill-indigo-400" /> Pinned
              </span>
            )}
          </div>
          <button
            onClick={() => setViewingPrompt(null)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1">
          {/* Title & Description */}
          <div>
            <h2 className="text-xl font-extrabold text-gray-900 dark:text-white">
              {viewingPrompt.title}
            </h2>
            {viewingPrompt.description && (
              <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-400">
                {viewingPrompt.description}
              </p>
            )}
          </div>

          {/* Full Prompt Box */}
          <div className="relative group">
            <div className="flex items-center justify-between px-4 py-2 bg-gray-100 dark:bg-gray-800/90 rounded-t-2xl border-t border-x border-gray-200 dark:border-gray-700">
              <span className="text-xs font-mono font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" /> Prompt Text
              </span>
              <button
                onClick={() => copyToClipboard(viewingPrompt.prompt, viewingPrompt.title)}
                className="px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:bg-white dark:hover:bg-gray-700 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Prompt</span>
              </button>
            </div>
            <pre className="p-4 rounded-b-2xl bg-gray-900 text-gray-100 font-mono text-sm leading-relaxed whitespace-pre-wrap overflow-x-auto border-b border-x border-gray-800 selection:bg-indigo-500 selection:text-white">
              {viewingPrompt.prompt}
            </pre>
          </div>

          {/* Tags */}
          {viewingPrompt.tags && viewingPrompt.tags.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                Tags
              </span>
              <div className="flex flex-wrap gap-2">
                {viewingPrompt.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                  >
                    <Tag className="w-3 h-3 text-indigo-500" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Metadata */}
          <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs text-gray-400 dark:text-gray-500">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>Created on {formattedDate}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleFavorite(viewingPrompt.id)}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewingPrompt.isFavorite
                    ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/60'
                    : 'text-gray-400 hover:text-amber-500'
                }`}
              >
                <Star className={`w-4 h-4 ${viewingPrompt.isFavorite ? 'fill-amber-500' : ''}`} />
              </button>
              <button
                onClick={() => togglePin(viewingPrompt.id)}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewingPrompt.isPinned
                    ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60'
                    : 'text-gray-400 hover:text-indigo-600'
                }`}
              >
                <Pin className={`w-4 h-4 ${viewingPrompt.isPinned ? 'fill-indigo-600' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
