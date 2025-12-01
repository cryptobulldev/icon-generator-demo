/**
 * Formatting utilities
 * Following Single Responsibility Principle - focused formatting logic
 */

export const formatFilename = (prompt: string, index: number): string => {
  return `${prompt.replace(/\s+/g, '-').toLowerCase()}-icon-${index + 1}.png`;
};

export const formatPrompt = (prompt: string): string => {
  return prompt.trim();
};
