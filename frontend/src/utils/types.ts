/**
 * TypeScript type definitions
 * Shared types used across the application
 */

export interface StyleConfig {
  id: number;
  name: string;
  description: string;
  promptModifier: string;
}

export interface IconGenerationRequest {
  prompt: string;
  style: number;
  colors?: string[];
}

export interface IconGenerationResponse {
  icons: string[];
  prompt: string;
  style: number;
}
