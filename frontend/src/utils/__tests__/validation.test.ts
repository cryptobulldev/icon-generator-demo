/**
 * Validation utilities tests
 */

import { validateHexColor, validatePrompt, validateStyle } from '../validation';

describe('validation utilities', () => {
  describe('validateHexColor', () => {
    it('should validate correct 6-digit hex colors', () => {
      expect(validateHexColor('#FF5733')).toBe(true);
      expect(validateHexColor('#667eea')).toBe(true);
      expect(validateHexColor('#000000')).toBe(true);
    });

    it('should validate correct 3-digit hex colors', () => {
      expect(validateHexColor('#FFF')).toBe(true);
      expect(validateHexColor('#abc')).toBe(true);
    });

    it('should reject invalid hex colors', () => {
      expect(validateHexColor('FF5733')).toBe(false);
      expect(validateHexColor('#GGGGGG')).toBe(false);
      expect(validateHexColor('#12345')).toBe(false);
      expect(validateHexColor('')).toBe(false);
    });
  });

  describe('validatePrompt', () => {
    it('should validate correct prompts', () => {
      expect(validatePrompt('Toys')).toEqual({ isValid: true });
      expect(validatePrompt('Animals')).toEqual({ isValid: true });
    });

    it('should reject empty prompts', () => {
      const result = validatePrompt('');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Prompt is required');
    });

    it('should reject prompts that are too short', () => {
      const result = validatePrompt('A');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Prompt must be at least 2 characters');
    });

    it('should reject prompts that are too long', () => {
      const longPrompt = 'A'.repeat(101);
      const result = validatePrompt(longPrompt);
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Prompt must be less than 100 characters');
    });
  });

  describe('validateStyle', () => {
    it('should validate correct style IDs', () => {
      expect(validateStyle(1)).toEqual({ isValid: true });
      expect(validateStyle(5)).toEqual({ isValid: true });
    });

    it('should reject null style', () => {
      const result = validateStyle(null);
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Please select a style');
    });

    it('should reject invalid style IDs', () => {
      expect(validateStyle(0).isValid).toBe(false);
      expect(validateStyle(6).isValid).toBe(false);
    });
  });
});
