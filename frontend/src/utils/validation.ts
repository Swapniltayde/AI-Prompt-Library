import { CATEGORIES, type Prompt } from '../types/prompt';

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  prompts?: Prompt[];
}

export function validatePromptForm(data: Partial<Prompt>): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!data.title || !data.title.trim()) {
    errors.title = 'Title is required';
  } else if (data.title.trim().length < 3) {
    errors.title = 'Title must be at least 3 characters long';
  }

  if (!data.prompt || !data.prompt.trim()) {
    errors.prompt = 'Prompt content is required';
  } else if (data.prompt.trim().length < 10) {
    errors.prompt = 'Prompt content must be at least 10 characters long';
  }

  if (!data.category || !CATEGORIES.includes(data.category as any)) {
    errors.category = 'Please select a valid category';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateImportJSON(jsonContent: string): ValidationResult {
  const errors: string[] = [];

  try {
    const parsed = JSON.parse(jsonContent);
    
    // Check if parsed content is an array or object containing array
    let promptArray: any[] = [];
    if (Array.isArray(parsed)) {
      promptArray = parsed;
    } else if (parsed && Array.isArray(parsed.prompts)) {
      promptArray = parsed.prompts;
    } else {
      return {
        isValid: false,
        errors: ['Uploaded JSON must contain an array of prompt objects or a { "prompts": [...] } structure.'],
      };
    }

    if (promptArray.length === 0) {
      return {
        isValid: false,
        errors: ['Uploaded JSON array is empty.'],
      };
    }

    const validatedPrompts: Prompt[] = [];

    promptArray.forEach((item, index) => {
      if (typeof item !== 'object' || item === null) {
        errors.push(`Item at index ${index} is not a valid object.`);
        return;
      }

      if (!item.title || typeof item.title !== 'string') {
        errors.push(`Prompt #${index + 1} missing required "title" string.`);
      }

      if (!item.prompt || typeof item.prompt !== 'string') {
        errors.push(`Prompt #${index + 1} missing required "prompt" content string.`);
      }

      const category = CATEGORIES.includes(item.category) ? item.category : 'Others';

      validatedPrompts.push({
        id: item.id || `imported-${Date.now()}-${index}`,
        title: item.title || 'Untitled Prompt',
        prompt: item.prompt || '',
        category: category,
        tags: Array.isArray(item.tags) ? item.tags.map(String) : [],
        description: item.description || '',
        createdAt: item.createdAt || new Date().toISOString(),
        updatedAt: item.updatedAt || new Date().toISOString(),
        isFavorite: Boolean(item.isFavorite),
        isPinned: Boolean(item.isPinned),
        order: typeof item.order === 'number' ? item.order : index,
      });
    });

    if (errors.length > 0 && validatedPrompts.length === 0) {
      return { isValid: false, errors };
    }

    return {
      isValid: true,
      errors,
      prompts: validatedPrompts,
    };
  } catch (err: any) {
    return {
      isValid: false,
      errors: [`Invalid JSON format: ${err.message || 'Syntax error in JSON file'}`],
    };
  }
}
