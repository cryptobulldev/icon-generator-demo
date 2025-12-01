import { IconService } from '../IconService';
import { ReplicateService } from '../ReplicateService';
import { IconRepository } from '../../repositories/IconRepository';
import { IconGenerationRequest } from '../../types';

describe('IconService', () => {
  let service: IconService;
  let mockReplicateService: jest.Mocked<ReplicateService>;
  let mockRepository: jest.Mocked<IconRepository>;

  beforeEach(() => {
    mockReplicateService = {
      generateIcon: jest.fn(),
      generateIconSet: jest.fn(),
    } as unknown as jest.Mocked<ReplicateService>;

    mockRepository = {
      saveGeneration: jest.fn().mockResolvedValue(undefined),
      getGeneration: jest.fn(),
    } as unknown as jest.Mocked<IconRepository>;

    service = new IconService(mockReplicateService, mockRepository);
  });

  describe('generateIcons', () => {
    it('should validate prompt is required', async () => {
      const request: IconGenerationRequest = {
        prompt: '',
        style: 1,
      };

      await expect(service.generateIcons(request)).rejects.toThrow('Prompt is required');
    });

    it('should validate style range', async () => {
      const request: IconGenerationRequest = {
        prompt: 'test',
        style: 99,
      };

      await expect(service.generateIcons(request)).rejects.toThrow('Style must be between 1 and 5');
    });

    it('should validate color format', async () => {
      const request: IconGenerationRequest = {
        prompt: 'test',
        style: 1,
        colors: ['invalid-color'],
      };

      await expect(service.generateIcons(request)).rejects.toThrow('Invalid color format');
    });

    it('should generate icons successfully', async () => {
      const request: IconGenerationRequest = {
        prompt: 'toys',
        style: 1,
      };

      const mockIcons = ['url1', 'url2', 'url3', 'url4'];
      mockReplicateService.generateIconSet.mockResolvedValue(mockIcons);

      const result = await service.generateIcons(request);

      expect(result.icons).toEqual(mockIcons);
      expect(result.prompt).toBe('toys');
      expect(result.style).toBe(1);
    });
  });
});
