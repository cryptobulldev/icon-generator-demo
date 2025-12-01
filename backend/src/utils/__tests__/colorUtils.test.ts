/**
 * Color utilities tests
 */

import { hexToColorDescription, formatColorsForPrompt } from '../colorUtils';

describe('colorUtils', () => {
  describe('hexToColorDescription', () => {
    it('should convert common hex colors to names', () => {
      expect(hexToColorDescription('#FF0000')).toBe('red');
      expect(hexToColorDescription('#00FF00')).toBe('green');
      expect(hexToColorDescription('#0000FF')).toBe('blue');
      expect(hexToColorDescription('#FFFFFF')).toBe('white');
      expect(hexToColorDescription('#000000')).toBe('black');
    });

    it('should handle 3-digit hex codes', () => {
      expect(hexToColorDescription('#F00')).toBe('red');
      expect(hexToColorDescription('#0F0')).toBe('green');
    });

    it('should describe colors by RGB when no exact match', () => {
      const result = hexToColorDescription('#FF5733');
      expect(result).toBeTruthy();
      expect(typeof result).toBe('string');
    });
  });

  describe('formatColorsForPrompt', () => {
    it('should return empty string for empty array', () => {
      expect(formatColorsForPrompt([])).toBe('');
    });

    it('should format single color', () => {
      const result = formatColorsForPrompt(['#FF0000']);
      expect(result).toContain('primarily use');
      expect(result).toContain('red');
      expect(result).toContain('#FF0000');
    });

    it('should format two colors', () => {
      const result = formatColorsForPrompt(['#FF0000', '#00FF00']);
      expect(result).toContain('color palette');
      expect(result).toContain('red');
      expect(result).toContain('green');
    });

    it('should format multiple colors', () => {
      const result = formatColorsForPrompt(['#FF0000', '#00FF00', '#0000FF']);
      expect(result).toContain('color palette');
      expect(result).toContain('red');
      expect(result).toContain('green');
      expect(result).toContain('blue');
    });
  });
});
