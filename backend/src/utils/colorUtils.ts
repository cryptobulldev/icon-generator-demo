/**
 * Color utility functions
 * Converts HEX colors to descriptive names for better AI prompt generation
 */

const HEX_TO_COLOR_NAME: Record<string, string> = {
  '#000000': 'black',
  '#FFFFFF': 'white',
  '#FF0000': 'red',
  '#00FF00': 'green',
  '#0000FF': 'blue',
  '#FFFF00': 'yellow',
  '#FF00FF': 'magenta',
  '#00FFFF': 'cyan',
  '#FFA500': 'orange',
  '#800080': 'purple',
  '#FFC0CB': 'pink',
  '#A52A2A': 'brown',
  '#808080': 'gray',
  '#FFD700': 'gold',
  '#C0C0C0': 'silver',
};

/**
 * Converts HEX color to RGB values
 */
const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
};

/**
 * Converts HEX color to a descriptive color name
 * Falls back to describing the color by its RGB values if no exact match
 */
export const hexToColorDescription = (hex: string): string => {
  const normalizedHex = hex.toUpperCase();

  // Check if we have an exact match
  if (HEX_TO_COLOR_NAME[normalizedHex]) {
    return HEX_TO_COLOR_NAME[normalizedHex];
  }

  // For 3-digit hex codes, expand them
  if (normalizedHex.length === 4) {
    const expanded = `#${normalizedHex[1]}${normalizedHex[1]}${normalizedHex[2]}${normalizedHex[2]}${normalizedHex[3]}${normalizedHex[3]}`;
    if (HEX_TO_COLOR_NAME[expanded]) {
      return HEX_TO_COLOR_NAME[expanded];
    }
  }

  // Convert to RGB and describe
  const rgb = hexToRgb(normalizedHex);
  if (!rgb) {
    return hex; // Fallback to hex code
  }

  // Describe by RGB values
  const { r, g, b } = rgb;

  // Determine color family
  if (r > 200 && g > 200 && b > 200) {
    return 'light';
  }
  if (r < 50 && g < 50 && b < 50) {
    return 'dark';
  }

  // Determine dominant color
  if (r > g && r > b) {
    if (g > 150) return 'warm';
    return r > 200 ? 'bright red' : 'red';
  }
  if (g > r && g > b) {
    if (r > 150) return 'warm';
    return g > 200 ? 'bright green' : 'green';
  }
  if (b > r && b > g) {
    if (r > 150) return 'purple';
    return b > 200 ? 'bright blue' : 'blue';
  }

  return 'colored';
};

/**
 * Formats color array into a descriptive prompt for AI
 */
export const formatColorsForPrompt = (colors: string[]): string => {
  if (colors.length === 0) {
    return '';
  }

  const colorDescriptions = colors.map(hexToColorDescription);

  if (colors.length === 1) {
    return `primarily use ${colorDescriptions[0]} color (${colors[0]})`;
  }

  if (colors.length === 2) {
    return `use a color palette of ${colorDescriptions[0]} and ${colorDescriptions[1]} (${colors.join(' and ')})`;
  }

  return `use a color palette of ${colorDescriptions.join(', ')} (${colors.join(', ')})`;
};
