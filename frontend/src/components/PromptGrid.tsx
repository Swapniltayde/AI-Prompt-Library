import React from 'react';
import { usePrompts } from '../context/PromptContext';
import { PromptCard } from './PromptCard';
import type { SortOption } from '../types/prompt';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import type { DropResult } from '@hello-pangea/dnd';
import { ArrowUpDown, Sparkles, Plus, SearchX, Star } from 'lucide-react';

export const PromptGrid: React.FC = () => {
  const {
    filteredPrompts,
    loading,
    sortBy,
    setSortBy,
    selectedCategory,
    favoritesOnly,
    searchQuery,
    reorderPrompts,
    setIsFormModalOpen,
    setEditingPrompt,
  } = usePrompts();

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    if (result.destination.index === result.source.index) return;

    const items = Array.from(filteredPrompts);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    const orderedIds = items.map((item) => item.id);
    reorderPrompts(orderedIds);
  };

  const handleOpenNewModal = () => {
    setEditingPrompt(null);
    setIsFormModalOpen(true);
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div
            key={n}
            className="h-64 rounded-2xl bg-gray-200 dark:bg-gray-800 animate-pulse border border-gray-100 dark:border-gray-800"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Grid Controls Header: Filter Title & Sort Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-200/80 dark:border-gray-800 shadow-sm">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
            {selectedCategory === 'All' ? 'All Prompts' : selectedCategory}
            {favoritesOnly && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                <Star className="w-3 h-3 fill-amber-500" /> Favorites
              </span>
            )}
          </h2>
          <span className="text-xs px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 font-medium">
            {filteredPrompts.length} {filteredPrompts.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        {/* Sort Option Selector */}
        <div className="flex items-center gap-2">
          <label
            htmlFor="sort-select"
            className="text-xs font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1"
          >
            <ArrowUpDown className="w-3.5 h-3.5" />
            <span>Sort:</span>
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-gray-100 dark:bg-gray-800 border border-transparent focus:border-indigo-500 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="a-z">Title: A → Z</option>
            <option value="z-a">Title: Z → A</option>
          </select>
        </div>
      </div>

      {/* Empty State */}
      {filteredPrompts.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-dashed border-gray-300 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm space-y-4">
          <div className="w-16 h-16 rounded-full bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center text-indigo-500">
            {searchQuery || favoritesOnly || selectedCategory !== 'All' ? (
              <SearchX className="w-8 h-8" />
            ) : (
              <Sparkles className="w-8 h-8 animate-bounce" />
            )}
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              No Prompts Found
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm mt-1">
              {searchQuery
                ? `No prompt matches your search "${searchQuery}". Try a different keyword or reset filters.`
                : favoritesOnly
                ? 'You have not marked any prompts as favorites yet.'
                : 'Your prompt library is empty. Click below to add your first reusable prompt!'}
            </p>
          </div>
          <button
            onClick={handleOpenNewModal}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-lg shadow-indigo-600/20 flex items-center gap-2 transition-all transform active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Prompt</span>
          </button>
        </div>
      ) : (
        /* Drag & Drop Prompt Grid */
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="prompts-grid">
            {(provided) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {filteredPrompts.map((prompt, index) => (
                  <PromptCard key={prompt.id} prompt={prompt} index={index} />
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      )}
    </div>
  );
};
