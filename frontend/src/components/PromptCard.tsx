import React from 'react';
import type { Prompt } from '../types/prompt';
import { usePrompts } from '../context/PromptContext';
import { Draggable } from '@hello-pangea/dnd';
import {
  Star,
  Pin,
  Copy,
  Pencil,
  CopyPlus,
  Trash2,
  GripVertical,
  Calendar,
  Tag,
  Sparkles,
} from 'lucide-react';

interface PromptCardProps {
  prompt: Prompt;
  index: number;
}

export const PromptCard: React.FC<PromptCardProps> = ({ prompt, index }) => {
  const {
    toggleFavorite,
    togglePin,
    copyToClipboard,
    duplicatePrompt,
    setEditingPrompt,
    setIsFormModalOpen,
    setDeletingPrompt,
    setViewingPrompt,
  } = usePrompts();

  const formattedDate = new Date(prompt.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <Draggable draggableId={prompt.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`group relative flex flex-col justify-between rounded-2xl border transition-all duration-300 ${
            snapshot.isDragging
              ? 'shadow-2xl ring-2 ring-indigo-500 scale-[1.02] bg-white dark:bg-slate-900 z-50'
              : prompt.isPinned
              ? 'bg-gradient-to-b from-indigo-50/80 via-white to-white dark:from-indigo-950/40 dark:via-slate-900 dark:to-slate-900 border-indigo-300/80 dark:border-indigo-700/60 shadow-md hover:shadow-xl'
              : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-700'
          }`}
        >
          {/* Header Bar */}
          <div className="p-4 pb-3 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              {/* Drag Handle */}
              <div
                {...provided.dragHandleProps}
                className="cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-600 dark:text-slate-600 dark:hover:text-slate-300 p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
                title="Drag to reorder prompt"
              >
                <GripVertical className="w-4 h-4" />
              </div>

              {/* Category Pill */}
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-xs font-bold bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/60 truncate">
                <Sparkles className="w-3 h-3 text-indigo-500 shrink-0" />
                {prompt.category}
              </span>
            </div>

            {/* Quick Actions (Pin & Star) */}
            <div className="flex items-center gap-1 shrink-0">
              {/* Pin Toggle */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  togglePin(prompt.id);
                }}
                title={prompt.isPinned ? 'Unpin Prompt' : 'Pin Prompt to Top'}
                className={`p-1.5 rounded-lg transition-all ${
                  prompt.isPinned
                    ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-100/80 dark:bg-indigo-950 border border-indigo-300/60 dark:border-indigo-800/60 shadow-sm'
                    : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Pin className={`w-4 h-4 ${prompt.isPinned ? 'fill-indigo-600 dark:fill-indigo-400' : ''}`} />
              </button>

              {/* Favorite Star Toggle */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(prompt.id);
                }}
                title={prompt.isFavorite ? 'Remove from Favorites' : 'Mark as Favorite'}
                className={`p-1.5 rounded-lg transition-all ${
                  prompt.isFavorite
                    ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/60 shadow-sm'
                    : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Star className={`w-4 h-4 ${prompt.isFavorite ? 'fill-amber-500' : ''}`} />
              </button>
            </div>
          </div>

          {/* Main Card Content (Click to View) */}
          <div
            onClick={() => setViewingPrompt(prompt)}
            className="p-4 cursor-pointer flex-1 flex flex-col justify-between space-y-3.5"
          >
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {prompt.title}
              </h3>
              {prompt.description && (
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {prompt.description}
                </p>
              )}
            </div>

            {/* Snippet Content Box */}
            <div className="relative p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/60 dark:border-slate-700/60 text-xs font-mono text-slate-700 dark:text-slate-300 line-clamp-3 leading-relaxed shadow-inner">
              {prompt.prompt}
            </div>

            {/* Tags Pills */}
            {prompt.tags && prompt.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {prompt.tags.slice(0, 3).map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60"
                  >
                    <Tag className="w-2.5 h-2.5 text-indigo-500" />
                    {tag}
                  </span>
                ))}
                {prompt.tags.length > 3 && (
                  <span className="text-[10px] font-semibold text-slate-400 self-center">
                    +{prompt.tags.length - 3} more
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Footer Bar */}
          <div className="px-4 py-3 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/60 dark:bg-slate-900/60 rounded-b-2xl flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5 text-slate-400 dark:text-slate-500 font-medium">
              <Calendar className="w-3.5 h-3.5" />
              <span>{formattedDate}</span>
            </div>

            {/* Interactive Action Buttons */}
            <div className="flex items-center gap-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  copyToClipboard(prompt.prompt, prompt.title);
                }}
                title="Copy Prompt Content"
                className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
              >
                <Copy className="w-4 h-4" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  duplicatePrompt(prompt);
                }}
                title="Duplicate Prompt"
                className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
              >
                <CopyPlus className="w-4 h-4" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setEditingPrompt(prompt);
                  setIsFormModalOpen(true);
                }}
                title="Edit Prompt"
                className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
              >
                <Pencil className="w-4 h-4" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setDeletingPrompt(prompt);
                }}
                title="Delete Prompt"
                className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
};
