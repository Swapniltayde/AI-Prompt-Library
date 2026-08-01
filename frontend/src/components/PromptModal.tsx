import React, { useEffect, useState } from 'react';
import { usePrompts } from '../context/PromptContext';
import { CATEGORIES, type Category } from '../types/prompt';
import { validatePromptForm } from '../utils/validation';
import { X, Sparkles, Plus, Tag as TagIcon, Star, Pin } from 'lucide-react';

export const PromptModal: React.FC = () => {
  const {
    isFormModalOpen,
    setIsFormModalOpen,
    editingPrompt,
    setEditingPrompt,
    addPrompt,
    updatePrompt,
  } = usePrompts();

  const [title, setTitle] = useState<string>('');
  const [category, setCategory] = useState<Category>('Coding');
  const [promptContent, setPromptContent] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState<string>('');
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  const [isPinned, setIsPinned] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (editingPrompt) {
      setTitle(editingPrompt.title);
      setCategory(editingPrompt.category);
      setPromptContent(editingPrompt.prompt);
      setDescription(editingPrompt.description || '');
      setTags(editingPrompt.tags || []);
      setIsFavorite(editingPrompt.isFavorite);
      setIsPinned(editingPrompt.isPinned);
    } else {
      setTitle('');
      setCategory('Coding');
      setPromptContent('');
      setDescription('');
      setTags([]);
      setIsFavorite(false);
      setIsPinned(false);
    }
    setTagInput('');
    setErrors({});
  }, [editingPrompt, isFormModalOpen]);

  if (!isFormModalOpen) return null;

  const handleClose = () => {
    setIsFormModalOpen(false);
    setEditingPrompt(null);
  };

  const handleAddTag = () => {
    const trimmed = tagInput.trim().replace(/,/g, '');
    if (trimmed && !tags.includes(trimmed)) {
      setTags((prev) => [...prev, trimmed]);
      setTagInput('');
    }
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags((prev) => prev.filter((t) => t !== tagToRemove));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const validation = validatePromptForm({ title, prompt: promptContent, category });

    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmitting(false);
      return;
    }

    if (editingPrompt) {
      await updatePrompt(editingPrompt.id, {
        title: title.trim(),
        category,
        prompt: promptContent.trim(),
        description: description.trim(),
        tags,
        isFavorite,
        isPinned,
      });
    } else {
      await addPrompt({
        title: title.trim(),
        category,
        prompt: promptContent.trim(),
        description: description.trim(),
        tags,
        isFavorite,
        isPinned,
      });
    }

    setSubmitting(false);
    handleClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div
        className="w-full max-w-2xl bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between bg-gray-50/50 dark:bg-gray-900/50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              {editingPrompt ? 'Edit Prompt' : 'Create New Prompt'}
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1">
          {/* Title & Category Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2 space-y-1">
              <label htmlFor="prompt-title-input" className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                Title <span className="text-rose-500">*</span>
              </label>
              <input
                id="prompt-title-input"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
                }}
                placeholder="e.g. Spring Boot Interview Questions"
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm bg-gray-50 dark:bg-gray-800/80 border ${
                  errors.title ? 'border-rose-500' : 'border-gray-200 dark:border-gray-700'
                } text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20`}
              />
              {errors.title && <p className="text-xs text-rose-500">{errors.title}</p>}
            </div>

            <div className="space-y-1">
              <label htmlFor="prompt-category-select" className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                Category <span className="text-rose-500">*</span>
              </label>
              <select
                id="prompt-category-select"
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-gray-50 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Prompt Content */}
          <div className="space-y-1">
            <label htmlFor="prompt-content-textarea" className="text-xs font-semibold text-gray-700 dark:text-gray-300">
              Prompt Content <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="prompt-content-textarea"
              rows={5}
              value={promptContent}
              onChange={(e) => {
                setPromptContent(e.target.value);
                if (errors.prompt) setErrors((prev) => ({ ...prev, prompt: '' }));
              }}
              placeholder='e.g. "Act as a Java interviewer. Ask me 20 beginner-level interview questions one by one."'
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-mono bg-gray-50 dark:bg-gray-800/80 border ${
                errors.prompt ? 'border-rose-500' : 'border-gray-200 dark:border-gray-700'
              } text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20`}
            />
            {errors.prompt && <p className="text-xs text-rose-500">{errors.prompt}</p>}
          </div>

          {/* Description */}
          <div className="space-y-1">
            <label htmlFor="prompt-description-input" className="text-xs font-semibold text-gray-700 dark:text-gray-300">
              Description <span className="text-gray-400 font-normal">(Optional)</span>
            </label>
            <input
              id="prompt-description-input"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Preparation for backend technical round"
              className="w-full px-3.5 py-2 rounded-xl text-sm bg-gray-50 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          {/* Tags Pills Input */}
          <div className="space-y-1">
            <label htmlFor="prompt-tag-input" className="text-xs font-semibold text-gray-700 dark:text-gray-300">
              Tags <span className="text-gray-400 font-normal">(Press Enter or Comma to add)</span>
            </label>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <input
                  id="prompt-tag-input"
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleTagKeyDown}
                  placeholder="e.g. Java, Spring, Interview"
                  className="w-full pl-9 pr-3.5 py-2 rounded-xl text-sm bg-gray-50 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
                <TagIcon className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              </div>
              <button
                type="button"
                onClick={handleAddTag}
                className="px-3.5 py-2 text-xs font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-xl flex items-center gap-1 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" /> Tag
              </button>
            </div>

            {/* Display active tags */}
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800"
                  >
                    #{tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="p-0.5 hover:bg-indigo-200 dark:hover:bg-indigo-900 rounded"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Favorite & Pin Toggles */}
          <div className="flex items-center gap-6 pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isFavorite}
                onChange={(e) => setIsFavorite(e.target.checked)}
                className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
              />
              <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> Favorite ⭐
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isPinned}
                onChange={(e) => setIsPinned(e.target.checked)}
                className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
              />
              <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1">
                <Pin className="w-3.5 h-3.5 text-indigo-500 fill-indigo-500" /> Pin to Top 📌
              </span>
            </label>
          </div>

          {/* Modal Footer Buttons */}
          <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 shadow-lg shadow-indigo-600/25 transition-all disabled:opacity-50"
            >
              {submitting ? 'Saving...' : editingPrompt ? 'Save Changes' : 'Create Prompt'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
