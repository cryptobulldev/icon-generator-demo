export interface IconGenerationRequest {
  prompt: string;
  style: number; // 1-5
  colors?: string[]; // Optional HEX color codes
}

export interface IconGenerationResponse {
  icons: string[]; // Array of image URLs
  prompt: string;
  style: number;
}

export interface StyleConfig {
  id: number;
  name: string;
  description: string;
  promptModifier: string;
}
