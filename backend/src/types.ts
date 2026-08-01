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
