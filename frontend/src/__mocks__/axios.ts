// Manual mock for axios to avoid ES module issues
const mockAxiosInstance = {
  get: jest.fn(() => Promise.resolve({ data: {} })),
  post: jest.fn(() => Promise.resolve({ data: {} })),
  put: jest.fn(() => Promise.resolve({ data: {} })),
  delete: jest.fn(() => Promise.resolve({ data: {} })),
  patch: jest.fn(() => Promise.resolve({ data: {} })),
  interceptors: {
    request: {
      use: jest.fn(),
      eject: jest.fn(),
    },
    response: {
      use: jest.fn(),
      eject: jest.fn(),
    },
  },
};

const mockAxios = jest.fn(() => mockAxiosInstance) as any;
mockAxios.create = jest.fn(() => mockAxiosInstance);

export default mockAxios;
export class AxiosError extends Error {
  constructor(
    message?: string,
    public code?: string,
    public config?: any,
    public request?: any,
    public response?: any
  ) {
    super(message);
    this.name = 'AxiosError';
  }
}
