import { IconGenerationRequest, IconGenerationResponse } from '../types';

export interface IIconRepository {
  saveGeneration(request: IconGenerationRequest, response: IconGenerationResponse): Promise<void>;
  getGeneration(id: string): Promise<IconGenerationResponse | null>;
}

export class IconRepository implements IIconRepository {
  // In-memory storage for demo purposes
  // In production, this would use a database
  private storage: Map<string, IconGenerationResponse> = new Map();

  async saveGeneration(
    request: IconGenerationRequest,
    response: IconGenerationResponse
  ): Promise<void> {
    const id = this.generateId(request);
    this.storage.set(id, response);
  }

  async getGeneration(id: string): Promise<IconGenerationResponse | null> {
    return this.storage.get(id) || null;
  }

  private generateId(request: IconGenerationRequest): string {
    return `${request.prompt}-${request.style}-${Date.now()}`;
  }
}
