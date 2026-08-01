import fs from 'fs';
import path from 'path';
import { Prompt } from './types.js';

const DB_FILE = path.join(process.cwd(), 'prompts_db.json');

const INITIAL_SEED_PROMPTS: Prompt[] = [
  {
    id: 'seed-1',
    title: 'Java Interview Questions',
    prompt: 'Act as a Java interviewer. Ask me 20 beginner-level interview questions one by one. Wait for my answer before asking the next question.',
    category: 'Coding',
    tags: ['Java', 'Interview', 'OOP'],
    description: 'Beginner Java conceptual questions for mock technical interviews.',
    createdAt: new Date('2026-07-28T10:00:00.000Z').toISOString(),
    updatedAt: new Date('2026-07-28T10:00:00.000Z').toISOString(),
    isFavorite: true,
    isPinned: true,
    order: 0,
  },
  {
    id: 'seed-2',
    title: 'Spring Boot Interview',
    prompt: 'Act as a Spring Boot interviewer. Ask me scenario-based questions focusing on Dependency Injection, Bean Scopes, and Spring Data JPA.',
    category: 'Coding',
    tags: ['Java', 'Spring', 'Spring Boot', 'Backend'],
    description: 'Interview preparation focusing on Spring Boot backend concepts.',
    createdAt: new Date('2026-07-29T14:30:00.000Z').toISOString(),
    updatedAt: new Date('2026-07-29T14:30:00.000Z').toISOString(),
    isFavorite: true,
    isPinned: true,
    order: 1,
  },
  {
    id: 'seed-3',
    title: 'Cold Email for Job Application',
    prompt: 'Write a compelling cold email to a hiring manager for a Software Engineer role. Highlight key skills in React, TypeScript, and Spring Boot.',
    category: 'Email',
    tags: ['Cold Email', 'Career', 'Job Search'],
    description: 'Professional high-converting outreach email template for job seekers.',
    createdAt: new Date('2026-07-30T09:15:00.000Z').toISOString(),
    updatedAt: new Date('2026-07-30T09:15:00.000Z').toISOString(),
    isFavorite: false,
    isPinned: false,
    order: 2,
  },
  {
    id: 'seed-4',
    title: 'Resume Bullet Point Optimizer',
    prompt: 'Rewrite the following project description into 3 high-impact, action-oriented resume bullet points starting with strong verbs and including metrics.',
    category: 'Resume',
    tags: ['Resume', 'Career', 'Writing'],
    description: 'Turn plain project summaries into bullet points using the Google XYZ formula.',
    createdAt: new Date('2026-07-31T11:00:00.000Z').toISOString(),
    updatedAt: new Date('2026-07-31T11:00:00.000Z').toISOString(),
    isFavorite: true,
    isPinned: false,
    order: 3,
  },
  {
    id: 'seed-5',
    title: 'SQL Query Generator & Explainer',
    prompt: 'Write an optimized PostgreSQL query to select top 5 customers with highest lifetime value from an e-commerce database, and explain performance indexes.',
    category: 'SQL',
    tags: ['PostgreSQL', 'SQL', 'Database'],
    description: 'Generate production-ready SQL queries with optimization notes.',
    createdAt: new Date('2026-08-01T08:00:00.000Z').toISOString(),
    updatedAt: new Date('2026-08-01T08:00:00.000Z').toISOString(),
    isFavorite: false,
    isPinned: false,
    order: 4,
  },
];

class Database {
  private prompts: Prompt[] = [];

  constructor() {
    this.load();
  }

  private load(): void {
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        this.prompts = JSON.parse(raw);
      } else {
        this.prompts = INITIAL_SEED_PROMPTS;
        this.save();
      }
    } catch (err) {
      console.error('Error reading database file:', err);
      this.prompts = INITIAL_SEED_PROMPTS;
    }
  }

  private save(): void {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.prompts, null, 2), 'utf-8');
    } catch (err) {
      console.error('Error saving to database file:', err);
    }
  }

  public getAllPrompts(): Prompt[] {
    return [...this.prompts].sort((a, b) => a.order - b.order);
  }

  public getPromptById(id: string): Prompt | undefined {
    return this.prompts.find((p) => p.id === id);
  }

  public createPrompt(data: Omit<Prompt, 'id' | 'createdAt' | 'updatedAt' | 'order'> & { id?: string }): Prompt {
    const now = new Date().toISOString();
    const newPrompt: Prompt = {
      id: data.id || `prompt-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      title: data.title,
      prompt: data.prompt,
      category: data.category,
      tags: data.tags || [],
      description: data.description || '',
      createdAt: now,
      updatedAt: now,
      isFavorite: data.isFavorite ?? false,
      isPinned: data.isPinned ?? false,
      order: this.prompts.length,
    };

    this.prompts.push(newPrompt);
    this.save();
    return newPrompt;
  }

  public updatePrompt(id: string, updates: Partial<Prompt>): Prompt | null {
    const index = this.prompts.findIndex((p) => p.id === id);
    if (index === -1) return null;

    const existing = this.prompts[index];
    const updated: Prompt = {
      ...existing,
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    this.prompts[index] = updated;
    this.save();
    return updated;
  }

  public deletePrompt(id: string): boolean {
    const initialLength = this.prompts.length;
    this.prompts = this.prompts.filter((p) => p.id !== id);
    if (this.prompts.length !== initialLength) {
      this.save();
      return true;
    }
    return false;
  }

  public reorderPrompts(orderedIds: string[]): Prompt[] {
    const idToOrder = new Map(orderedIds.map((id, idx) => [id, idx]));
    
    this.prompts.forEach((p) => {
      if (idToOrder.has(p.id)) {
        p.order = idToOrder.get(p.id)!;
      }
    });

    this.prompts.sort((a, b) => a.order - b.order);
    this.save();
    return this.prompts;
  }

  public bulkImport(importedPrompts: Prompt[]): Prompt[] {
    this.prompts = importedPrompts.map((p, idx) => ({
      ...p,
      id: p.id || `prompt-${Date.now()}-${idx}`,
      createdAt: p.createdAt || new Date().toISOString(),
      updatedAt: p.updatedAt || new Date().toISOString(),
      order: idx,
    }));
    this.save();
    return this.prompts;
  }
}

export const db = new Database();
