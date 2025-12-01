/**
 * Application constants
 * Following DRY principle - centralized constants
 */

export const API_ENDPOINTS = {
  GENERATE_ICONS: '/api/icons/generate',
  GET_STYLES: '/api/icons/styles',
} as const;

export const DEFAULT_VALUES = {
  LOADING_MESSAGE: 'Generating icons...',
  MAX_COLORS: 10,
  MIN_PROMPT_LENGTH: 2,
  MAX_PROMPT_LENGTH: 100,
} as const;

export const ERROR_MESSAGES = {
  DOWNLOAD_FAILED: 'Failed to download image. Please try again.',
  GENERATION_FAILED: 'Failed to generate icons',
  STYLES_LOAD_FAILED: 'Failed to load styles',
  NETWORK_ERROR: 'Network error. Please check your connection.',
} as const;
