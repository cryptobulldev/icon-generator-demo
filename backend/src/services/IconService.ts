/**
 * Icon Service
 * Following Single Responsibility Principle - handles icon generation business logic
 * Following Dependency Inversion Principle - depends on abstractions
 */

import { IconGenerationRequest, IconGenerationResponse } from '../types';
import { ReplicateService } from './ReplicateService';
import { IIconRepository } from '../repositories/IconRepository';
import { validateIconRequest } from '../utils/validation';

export class IconService {
  constructor(
    private replicateService: ReplicateService,
    private iconRepository: IIconRepository
  ) {}

  async generateIcons(request: IconGenerationRequest): Promise<IconGenerationResponse> {
    // Validate request using utility function
    validateIconRequest(request);

    const icons = await this.replicateService.generateIconSet(request);

    const response: IconGenerationResponse = {
      icons,
      prompt: request.prompt.trim(),
      style: request.style,
    };

    // Save generation history (async, don't await)
    this.iconRepository.saveGeneration(request, response).catch((error) => {
      // Log error but don't fail the request
      console.error('Failed to save generation history:', error);
    });

    return response;
  }
}
