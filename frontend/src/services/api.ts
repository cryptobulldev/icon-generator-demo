/**
 * API Service
 * Following Single Responsibility Principle - handles all API communication
 * Following Dependency Inversion Principle - abstracts API implementation
 */

import axios, { AxiosError } from 'axios';
import { IconGenerationRequest, IconGenerationResponse, StyleConfig } from '../utils/types';
import { API_ENDPOINTS, ERROR_MESSAGES } from '../utils/constants';
import { handleApiError, AppError } from './errorHandler';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 60000, // 60 seconds for icon generation
});

// Request interceptor for logging (optional)
apiClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response) {
      // Server responded with error status
      const message =
        (error.response.data as { message?: string })?.message || ERROR_MESSAGES.NETWORK_ERROR;
      throw new AppError(message, 'API_ERROR', error.response.status);
    } else if (error.request) {
      // Request made but no response received
      throw new AppError(ERROR_MESSAGES.NETWORK_ERROR, 'NETWORK_ERROR');
    } else {
      // Error setting up request
      throw new AppError(error.message || 'Unknown error', 'REQUEST_ERROR');
    }
  }
);

export const iconApi = {
  generateIcons: async (request: IconGenerationRequest): Promise<IconGenerationResponse> => {
    try {
      const response = await apiClient.post<IconGenerationResponse>(
        API_ENDPOINTS.GENERATE_ICONS,
        request
      );
      return response.data;
    } catch (error) {
      throw new AppError(handleApiError(error), 'GENERATION_ERROR');
    }
  },

  getStyles: async (): Promise<StyleConfig[]> => {
    try {
      const response = await apiClient.get<StyleConfig[]>(API_ENDPOINTS.GET_STYLES);
      return response.data;
    } catch (error) {
      throw new AppError(ERROR_MESSAGES.STYLES_LOAD_FAILED, 'STYLES_ERROR');
    }
  },
};
