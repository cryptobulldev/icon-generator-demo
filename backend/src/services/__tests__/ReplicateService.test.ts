import { ReplicateService } from '../ReplicateService';

// Mock Replicate
const mockRun = jest.fn();
jest.mock('replicate', () => {
  return jest.fn().mockImplementation(() => ({
    run: mockRun,
  }));
});

describe('ReplicateService', () => {
  let service: ReplicateService;
  const mockApiToken = 'test-token';

  beforeEach(() => {
    jest.clearAllMocks();
    service = new ReplicateService(mockApiToken);
  });

  describe('generateIcon', () => {
    it('should throw error for invalid style ID', async () => {
      await expect(service.generateIcon('test prompt', 99)).rejects.toThrow('Invalid style ID: 99');
    });

    it('should generate icon with valid style', async () => {
      mockRun.mockResolvedValue(['https://example.com/icon.png']);

      const result = await service.generateIcon('test', 1);
      expect(result).toBe('https://example.com/icon.png');
      expect(mockRun).toHaveBeenCalled();
    });

    it('should handle string output format', async () => {
      mockRun.mockResolvedValue('https://example.com/icon.png');

      const result = await service.generateIcon('test', 1);
      expect(result).toBe('https://example.com/icon.png');
    });
  });
});
