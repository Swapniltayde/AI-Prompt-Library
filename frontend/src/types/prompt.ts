export type Category = 
  | 'Coding'
  | 'Marketing'
  | 'Content Writing'
  | 'Email'
  | 'Resume'
  | 'SQL'
  | 'Design'
  | 'Social Media'
  | 'Productivity'
  | 'Others';

export const CATEGORIES: Category[] = [
  'Coding',
  'Marketing',
  'Content Writing',
  'Email',
  'Resume',
  'SQL',
  'Design',
  'Social Media',
  'Productivity',
  'Others',
];

export interface Prompt {
  id: string;
  title: string;
  prompt: string;
  category: Category;
  tags: string[];
  description: string;
  createdAt: string;
  updatedAt: string;
  isFavorite: boolean;
  isPinned: boolean;
  order: number;
}

export type SortOption = 'newest' | 'oldest' | 'a-z' | 'z-a';

export interface DashboardStats {
  totalPrompts: number;
  favoritePrompts: number;
  categoriesCount: number;
  recentlyAdded: number;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}
