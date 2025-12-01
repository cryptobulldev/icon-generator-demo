import { StyleConfig } from '../types';

export const STYLE_CONFIGS: StyleConfig[] = [
  {
    id: 1,
    name: 'Pastels',
    description: 'Soft pastel colors with thin dark outlines, cartoonish appearance',
    promptModifier:
      'soft pastel colors, thin dark outline, cartoon style, light pink purple yellow color scheme',
  },
  {
    id: 2,
    name: 'Playful',
    description: 'Vibrant playful colors with stars and dots, cartoonish appearance',
    promptModifier:
      'vibrant playful colors, thin dark outline, cartoon style, stars and dots, light blue orange yellow color scheme',
  },
  {
    id: 3,
    name: 'Illustrative',
    description: 'Soft illustrative style with clouds and stars, cartoonish appearance',
    promptModifier:
      'soft illustrative style, thin dark outline, cartoon style, clouds and stars, light teal orange yellow color scheme',
  },
  {
    id: 4,
    name: '3D Glossy',
    description: 'Modern 3D glossy appearance with gradients and reflections',
    promptModifier:
      '3D glossy modern style, gradient filled, shiny reflective surface, bright colors, professional 3D rendering',
  },
  {
    id: 5,
    name: 'Minimalist',
    description: 'Minimalist flat design with silhouette on colored background',
    promptModifier:
      'minimalist flat design, silhouette style, simple geometric shapes, solid color background, modern flat design',
  },
];

export const getStyleConfig = (styleId: number): StyleConfig | undefined => {
  return STYLE_CONFIGS.find((style) => style.id === styleId);
};
