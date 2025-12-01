/**
 * Custom hook for fetching styles
 * Following Single Responsibility Principle - handles style fetching state
 */

import { useState, useEffect } from 'react';
import { iconApi } from '../services/api';
import { StyleConfig } from '../utils/types';
import { handleApiError } from '../services/errorHandler';
import { ERROR_MESSAGES } from '../utils/constants';

interface UseStylesReturn {
  styles: StyleConfig[];
  loading: boolean;
  error: string | null;
}

export const useStyles = (): UseStylesReturn => {
  const [styles, setStyles] = useState<StyleConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStyles = async () => {
      try {
        const fetchedStyles = await iconApi.getStyles();
        setStyles(fetchedStyles);
      } catch (err) {
        const errorMessage = handleApiError(err) || ERROR_MESSAGES.STYLES_LOAD_FAILED;
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    fetchStyles();
  }, []);

  return { styles, loading, error };
};
