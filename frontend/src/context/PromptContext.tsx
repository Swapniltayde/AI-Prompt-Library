import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import type { Prompt, Category, SortOption, ToastMessage, DashboardStats } from '../types/prompt';
import { INITIAL_PROMPTS } from '../utils/seedData';
import { exportPromptsToJSON } from '../utils/exportImport';

const LOCAL_STORAGE_KEY = 'ai_prompt_library_prompts';
const API_BASE = '/api/prompts';

interface PromptContextType {
  prompts: Prompt[];
  filteredPrompts: Prompt[];
  selectedCategory: Category | 'All';
  setSelectedCategory: (cat: Category | 'All') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  favoritesOnly: boolean;
  setFavoritesOnly: (fav: boolean | ((prev: boolean) => boolean)) => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  loading: boolean;
  stats: DashboardStats;
  toasts: ToastMessage[];
  addToast: (type: 'success' | 'error' | 'info', message: string) => void;
  removeToast: (id: string) => void;
  
  // Modals & Active Selections
  isFormModalOpen: boolean;
  setIsFormModalOpen: (open: boolean) => void;
  editingPrompt: Prompt | null;
  setEditingPrompt: (prompt: Prompt | null) => void;
  deletingPrompt: Prompt | null;
  setDeletingPrompt: (prompt: Prompt | null) => void;
  viewingPrompt: Prompt | null;
  setViewingPrompt: (prompt: Prompt | null) => void;

  // CRUD & Operations
  addPrompt: (data: Omit<Prompt, 'id' | 'createdAt' | 'updatedAt' | 'order'>) => Promise<void>;
  updatePrompt: (id: string, updates: Partial<Prompt>) => Promise<void>;
  deletePrompt: (id: string) => Promise<void>;
  duplicatePrompt: (prompt: Prompt) => Promise<void>;
  toggleFavorite: (id: string) => Promise<void>;
  togglePin: (id: string) => Promise<void>;
  reorderPrompts: (orderedIds: string[]) => Promise<void>;
  importPrompts: (imported: Prompt[]) => Promise<void>;
  exportPrompts: () => void;
  copyToClipboard: (text: string, title?: string) => Promise<void>;
}

const PromptContext = createContext<PromptContextType | undefined>(undefined);

export const PromptProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [favoritesOnly, setFavoritesOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  // Modals
  const [isFormModalOpen, setIsFormModalOpen] = useState<boolean>(false);
  const [editingPrompt, setEditingPrompt] = useState<Prompt | null>(null);
  const [deletingPrompt, setDeletingPrompt] = useState<Prompt | null>(null);
  const [viewingPrompt, setViewingPrompt] = useState<Prompt | null>(null);

  // Toast notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (type: 'success' | 'error' | 'info', message: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts((prev) => [...prev, { id, type, message }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // LocalStorage Helper
  const saveToLocalStorage = (data: Prompt[]) => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error('LocalStorage write error:', e);
    }
  };

  // Initial Fetch: Try Backend API, fallback to LocalStorage/Seed
  useEffect(() => {
    const fetchPrompts = async () => {
      setLoading(true);
      try {
        const res = await fetch(API_BASE);
        if (res.ok) {
          const json = await res.json();
          if (json.success && Array.isArray(json.data)) {
            setPrompts(json.data);
            saveToLocalStorage(json.data);
            setLoading(false);
            return;
          }
        }
      } catch (err) {
        console.warn('Backend API unavailable. Utilizing LocalStorage mode.', err);
      }

      // Fallback LocalStorage
      const localData = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (localData) {
        try {
          const parsed = JSON.parse(localData);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setPrompts(parsed);
            setLoading(false);
            return;
          }
        } catch (e) {
          console.error('Error parsing local storage prompts:', e);
        }
      }

      // Default Seed Data
      setPrompts(INITIAL_PROMPTS);
      saveToLocalStorage(INITIAL_PROMPTS);
      setLoading(false);
    };

    fetchPrompts();
  }, []);

  // CRUD Implementations

  const addPrompt = async (data: Omit<Prompt, 'id' | 'createdAt' | 'updatedAt' | 'order'>) => {
    const now = new Date().toISOString();
    const tempId = `prompt-${Date.now()}`;
    const newPrompt: Prompt = {
      ...data,
      id: tempId,
      createdAt: now,
      updatedAt: now,
      order: prompts.length,
    };

    // Optimistic Update
    const updatedList = [newPrompt, ...prompts];
    setPrompts(updatedList);
    saveToLocalStorage(updatedList);
    addToast('success', `Prompt "${data.title}" created successfully!`);

    // API Sync
    try {
      const res = await fetch(API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setPrompts((prev) =>
            prev.map((p) => (p.id === tempId ? json.data : p))
          );
        }
      }
    } catch (err) {
      console.warn('API sync failed, saved locally.', err);
    }
  };

  const updatePrompt = async (id: string, updates: Partial<Prompt>) => {
    const now = new Date().toISOString();
    const updatedList = prompts.map((p) =>
      p.id === id ? { ...p, ...updates, updatedAt: now } : p
    );

    setPrompts(updatedList);
    saveToLocalStorage(updatedList);
    addToast('success', 'Prompt updated successfully!');

    try {
      await fetch(`${API_BASE}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
    } catch (err) {
      console.warn('API sync failed for update:', err);
    }
  };

  const deletePrompt = async (id: string) => {
    const target = prompts.find((p) => p.id === id);
    const updatedList = prompts.filter((p) => p.id !== id);

    setPrompts(updatedList);
    saveToLocalStorage(updatedList);
    addToast('info', `Deleted "${target?.title || 'Prompt'}"`);

    try {
      await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
    } catch (err) {
      console.warn('API sync failed for delete:', err);
    }
  };

  const duplicatePrompt = async (prompt: Prompt) => {
    const duplicatedTitle = `${prompt.title} (Copy)`;
    await addPrompt({
      title: duplicatedTitle,
      prompt: prompt.prompt,
      category: prompt.category,
      tags: [...prompt.tags],
      description: prompt.description,
      isFavorite: prompt.isFavorite,
      isPinned: false,
    });
  };

  const toggleFavorite = async (id: string) => {
    const target = prompts.find((p) => p.id === id);
    if (!target) return;

    const newFavState = !target.isFavorite;
    await updatePrompt(id, { isFavorite: newFavState });
    addToast(
      'success',
      newFavState ? 'Added to Favorites ⭐' : 'Removed from Favorites'
    );
  };

  const togglePin = async (id: string) => {
    const target = prompts.find((p) => p.id === id);
    if (!target) return;

    const newPinState = !target.isPinned;
    await updatePrompt(id, { isPinned: newPinState });
    addToast(
      'info',
      newPinState ? 'Pinned to top 📌' : 'Unpinned prompt'
    );
  };

  const reorderPrompts = async (orderedIds: string[]) => {
    const idToOrder = new Map(orderedIds.map((id, index) => [id, index]));
    const updatedList = prompts.map((p) => ({
      ...p,
      order: idToOrder.has(p.id) ? idToOrder.get(p.id)! : p.order,
    }));

    updatedList.sort((a, b) => a.order - b.order);
    setPrompts(updatedList);
    saveToLocalStorage(updatedList);

    try {
      await fetch(`${API_BASE}/reorder`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderedIds }),
      });
    } catch (err) {
      console.warn('API sync failed for reorder:', err);
    }
  };

  const importPrompts = async (imported: Prompt[]) => {
    setPrompts(imported);
    saveToLocalStorage(imported);
    addToast('success', `Successfully imported ${imported.length} prompts!`);

    try {
      await fetch(`${API_BASE}/import`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompts: imported }),
      });
    } catch (err) {
      console.warn('API sync failed for import:', err);
    }
  };

  const exportPrompts = () => {
    if (prompts.length === 0) {
      addToast('error', 'No prompts available to export.');
      return;
    }
    exportPromptsToJSON(prompts);
    addToast('success', 'Exported prompts to prompts.json');
  };

  const copyToClipboard = async (text: string, title?: string) => {
    try {
      await navigator.clipboard.writeText(text);
      addToast('success', `Copied ${title ? `"${title}"` : 'prompt'} to clipboard! 📋`);
    } catch (e) {
      addToast('error', 'Failed to copy to clipboard.');
    }
  };

  // Dashboard Stats calculation
  const stats: DashboardStats = useMemo(() => {
    const totalPrompts = prompts.length;
    const favoritePrompts = prompts.filter((p) => p.isFavorite).length;
    const uniqueCategories = new Set(prompts.map((p) => p.category)).size;

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentlyAdded = prompts.filter(
      (p) => new Date(p.createdAt) >= sevenDaysAgo
    ).length;

    return {
      totalPrompts,
      favoritePrompts,
      categoriesCount: uniqueCategories,
      recentlyAdded,
    };
  }, [prompts]);

  // Filtering, Searching, and Sorting logic
  const filteredPrompts = useMemo(() => {
    let result = [...prompts];

    // Category filter
    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Favorites filter
    if (favoritesOnly) {
      result = result.filter((p) => p.isFavorite);
    }

    // Search query (title or prompt text or tags)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.prompt.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }

    // Sorting
    result.sort((a, b) => {
      // Pinned items always stay at top
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;

      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'a-z':
          return a.title.localeCompare(b.title);
        case 'z-a':
          return b.title.localeCompare(a.title);
        default:
          return a.order - b.order;
      }
    });

    return result;
  }, [prompts, selectedCategory, favoritesOnly, searchQuery, sortBy]);

  return (
    <PromptContext.Provider
      value={{
        prompts,
        filteredPrompts,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        favoritesOnly,
        setFavoritesOnly,
        sortBy,
        setSortBy,
        loading,
        stats,
        toasts,
        addToast,
        removeToast,
        isFormModalOpen,
        setIsFormModalOpen,
        editingPrompt,
        setEditingPrompt,
        deletingPrompt,
        setDeletingPrompt,
        viewingPrompt,
        setViewingPrompt,
        addPrompt,
        updatePrompt,
        deletePrompt,
        duplicatePrompt,
        toggleFavorite,
        togglePin,
        reorderPrompts,
        importPrompts,
        exportPrompts,
        copyToClipboard,
      }}
    >
      {children}
    </PromptContext.Provider>
  );
};

export const usePrompts = (): PromptContextType => {
  const context = useContext(PromptContext);
  if (!context) {
    throw new Error('usePrompts must be used within a PromptProvider');
  }
  return context;
};
