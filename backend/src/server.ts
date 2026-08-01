import express, { Request, Response } from 'express';
import cors from 'cors';
import { db } from './db.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// GET -> Get all prompts
app.get('/api/prompts', (_req: Request, res: Response) => {
  try {
    const prompts = db.getAllPrompts();
    res.json({ success: true, count: prompts.length, data: prompts });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch prompts', error });
  }
});

// GET -> Get single prompt by ID
app.get('/api/prompts/:id', (req: Request, res: Response) => {
  try {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const prompt = db.getPromptById(id);
    if (!prompt) {
      return res.status(404).json({ success: false, message: 'Prompt not found' });
    }
    res.json({ success: true, data: prompt });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch prompt', error });
  }
});

// POST -> Add a prompt
app.post('/api/prompts', (req: Request, res: Response) => {
  try {
    const { title, prompt, category, tags, description, isFavorite, isPinned } = req.body;

    if (!title || !prompt || !category) {
      return res.status(400).json({
        success: false,
        message: 'Title, prompt content, and category are required.',
      });
    }

    const newPrompt = db.createPrompt({
      title,
      prompt,
      category,
      tags: tags || [],
      description: description || '',
      isFavorite: Boolean(isFavorite),
      isPinned: Boolean(isPinned),
    });

    res.status(201).json({ success: true, data: newPrompt });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to create prompt', error });
  }
});

// PUT -> Update a prompt
app.put('/api/prompts/:id', (req: Request, res: Response) => {
  try {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const updated = db.updatePrompt(id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Prompt not found' });
    }
    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update prompt', error });
  }
});

// DELETE -> Delete a prompt
app.delete('/api/prompts/:id', (req: Request, res: Response) => {
  try {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const deleted = db.deletePrompt(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Prompt not found' });
    }
    res.json({ success: true, message: 'Prompt deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete prompt', error });
  }
});

// POST -> Reorder prompts
app.post('/api/prompts/reorder', (req: Request, res: Response) => {
  try {
    const { orderedIds } = req.body;
    if (!Array.isArray(orderedIds)) {
      return res.status(400).json({ success: false, message: 'orderedIds must be an array of prompt IDs' });
    }
    const prompts = db.reorderPrompts(orderedIds);
    res.json({ success: true, data: prompts });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to reorder prompts', error });
  }
});

// POST -> Import prompts
app.post('/api/prompts/import', (req: Request, res: Response) => {
  try {
    const { prompts } = req.body;
    if (!Array.isArray(prompts)) {
      return res.status(400).json({ success: false, message: 'prompts must be an array' });
    }
    const imported = db.bulkImport(prompts);
    res.json({ success: true, count: imported.length, data: imported });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to import prompts', error });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 AI Prompt Library Backend running on http://localhost:${PORT}`);
});
