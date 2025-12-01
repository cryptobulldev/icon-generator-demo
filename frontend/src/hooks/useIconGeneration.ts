/**
 * Custom hook for icon generation
 * Following Single Responsibility Principle - handles icon generation state
 * Following Dependency Inversion Principle - depends on API abstraction
 */

import { useState, useCallback } from 'react';
import { iconApi } from '../services/api';
import { IconGenerationRequest, IconGenerationResponse } from '../utils/types';
import { handleApiError } from '../services/errorHandler';
import { ERROR_MESSAGES } from '../utils/constants';

interface UseIconGenerationReturn {
  generateIcons: (request: IconGenerationRequest) => Promise<void>;
  icons: IconGenerationResponse | null;
  loading: boolean;
  error: string | null;
  reset: () => void;
}

export const useIconGeneration = (): UseIconGenerationReturn => {
  const [icons, setIcons] = useState<IconGenerationResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateIcons = useCallback(async (request: IconGenerationRequest) => {
    setLoading(true);
    setError(null);
    try {
      const response = await iconApi.generateIcons(request);
      setIcons(response);
    } catch (err) {
      const errorMessage = handleApiError(err) || ERROR_MESSAGES.GENERATION_FAILED;
      setError(errorMessage);
      setIcons(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setIcons(null);
    setError(null);
    setLoading(false);
  }, []);

  return { generateIcons, icons, loading, error, reset };
};
