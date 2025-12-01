// Mock axios before importing api
const mockPost = jest.fn();
const mockGet = jest.fn();

jest.mock('axios', () => {
  const mockPostFn = jest.fn();
  const mockGetFn = jest.fn();
  const mockAxiosInstance = {
    post: mockPostFn,
    get: mockGetFn,
    interceptors: {
      request: { use: jest.fn(), eject: jest.fn() },
      response: { use: jest.fn(), eject: jest.fn() },
    },
  };

  // Store references globally so tests can access them
  (global as any).__mockAxiosPost = mockPostFn;
  (global as any).__mockAxiosGet = mockGetFn;

  return {
    __esModule: true,
    default: {
      create: jest.fn(() => mockAxiosInstance),
    },
    AxiosError: class AxiosError extends Error {},
  };
});

import { iconApi } from '../api';
import { IconGenerationRequest } from '../../utils/types';

describe('iconApi', () => {
  const mockPost = (global as any).__mockAxiosPost;
  const mockGet = (global as any).__mockAxiosGet;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('generateIcons', () => {
    it('should call POST with correct endpoint and data', async () => {
      const request: IconGenerationRequest = {
        prompt: 'toys',
        style: 1,
      };

      const mockResponse = {
        icons: ['url1', 'url2', 'url3', 'url4'],
        prompt: 'toys',
        style: 1,
      };

      mockPost.mockResolvedValue({ data: mockResponse });

      const result = await iconApi.generateIcons(request);

      expect(mockPost).toHaveBeenCalledWith('/api/icons/generate', request);
      expect(result).toEqual(mockResponse);
    });
  });

  describe('getStyles', () => {
    it('should call GET with correct endpoint', async () => {
      const mockStyles = [{ id: 1, name: 'Pastels', description: 'test', promptModifier: 'test' }];

      mockGet.mockResolvedValue({ data: mockStyles });

      const result = await iconApi.getStyles();

      expect(mockGet).toHaveBeenCalledWith('/api/icons/styles');
      expect(result).toEqual(mockStyles);
    });
  });
});
