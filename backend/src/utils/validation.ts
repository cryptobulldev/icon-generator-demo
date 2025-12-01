/**
 * Validation utilities for backend
 * Following Single Responsibility Principle
 */

import { IconGenerationRequest } from '../types';

export const validateIconRequest = (request: IconGenerationRequest): void => {
  if (!request.prompt || request.prompt.trim().length === 0) {
    throw new Error('Prompt is required');
  }

  if (request.prompt.trim().length < 2) {
    throw new Error('Prompt must be at least 2 characters');
  }

  if (request.prompt.trim().length > 100) {
    throw new Error('Prompt must be less than 100 characters');
  }

  if (request.style < 1 || request.style > 5) {
    throw new Error('Style must be between 1 and 5');
  }

  if (request.colors) {
    if (request.colors.length > 10) {
      throw new Error('Maximum 10 colors allowed');
    }

    const hexColorRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
    for (const color of request.colors) {
      if (!hexColorRegex.test(color)) {
        throw new Error(`Invalid color format: ${color}. Must be a valid HEX color code.`);
      }
    }
  }
};
