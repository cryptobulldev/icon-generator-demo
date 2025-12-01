/**
 * Validation utilities
 * Following Single Responsibility Principle - focused validation logic
 */

export const validateHexColor = (color: string): boolean => {
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color);
};

export const validatePrompt = (prompt: string): { isValid: boolean; error?: string } => {
  const trimmed = prompt.trim();
  if (!trimmed) {
    return { isValid: false, error: 'Prompt is required' };
  }
  if (trimmed.length < 2) {
    return { isValid: false, error: 'Prompt must be at least 2 characters' };
  }
  if (trimmed.length > 100) {
    return { isValid: false, error: 'Prompt must be less than 100 characters' };
  }
  return { isValid: true };
};

export const validateStyle = (styleId: number | null): { isValid: boolean; error?: string } => {
  if (!styleId) {
    return { isValid: false, error: 'Please select a style' };
  }
  if (styleId < 1 || styleId > 5) {
    return { isValid: false, error: 'Invalid style selected' };
  }
  return { isValid: true };
};
