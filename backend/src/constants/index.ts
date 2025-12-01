/**
 * Backend constants
 * Following DRY principle
 */

export const REPLICATE_MODEL = 'black-forest-labs/flux-schnell';

export const ICON_CONFIG = {
  WIDTH: 512,
  HEIGHT: 512,
  NUM_OUTPUTS: 1,
  MAX_COLORS: 10,
  MIN_PROMPT_LENGTH: 2,
  MAX_PROMPT_LENGTH: 100,
  NUM_VARIATIONS: 4,
} as const;

export const HTTP_STATUS = {
  OK: 200,
  BAD_REQUEST: 400,
  INTERNAL_SERVER_ERROR: 500,
} as const;

export const ERROR_MESSAGES = {
  PROMPT_REQUIRED: 'Prompt is required',
  INVALID_STYLE: 'Style must be between 1 and 5',
  INVALID_COLOR: 'Invalid color format',
  GENERATION_FAILED: 'Failed to generate icons',
  INTERNAL_ERROR: 'Internal server error',
} as const;
