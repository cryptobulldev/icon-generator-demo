/**
 * Formatter utilities tests
 */

import { formatFilename, formatPrompt } from '../formatters';

describe('formatter utilities', () => {
  describe('formatFilename', () => {
    it('should format filename correctly', () => {
      expect(formatFilename('Toys Icons', 0)).toBe('toys-icons-icon-1.png');
      expect(formatFilename('Animals', 2)).toBe('animals-icon-3.png');
    });

    it('should handle special characters', () => {
      expect(formatFilename('Food & Drinks', 0)).toBe('food-&-drinks-icon-1.png');
    });

    it('should handle multiple spaces', () => {
      expect(formatFilename('Multiple   Spaces', 0)).toBe('multiple-spaces-icon-1.png');
    });
  });

  describe('formatPrompt', () => {
    it('should trim whitespace', () => {
      expect(formatPrompt('  Toys  ')).toBe('Toys');
      expect(formatPrompt('\nAnimals\n')).toBe('Animals');
    });

    it('should handle empty strings', () => {
      expect(formatPrompt('   ')).toBe('');
    });
  });
});
