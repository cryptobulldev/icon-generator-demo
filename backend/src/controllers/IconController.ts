/**
 * Icon Controller
 * Following Single Responsibility Principle - handles HTTP requests/responses
 * Following Dependency Inversion Principle - depends on service abstraction
 */

import { Request, Response } from 'express';
import { IconService } from '../services/IconService';
import { IconGenerationRequest } from '../types';
import { HTTP_STATUS, ERROR_MESSAGES } from '../constants';

export class IconController {
  constructor(private iconService: IconService) {}

  async generateIcons(req: Request, res: Response): Promise<void> {
    try {
      const request: IconGenerationRequest = {
        prompt: req.body.prompt,
        style: parseInt(req.body.style, 10),
        colors: req.body.colors,
      };

      const response = await this.iconService.generateIcons(request);

      res.status(HTTP_STATUS.OK).json(response);
    } catch (error) {
      if (error instanceof Error) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({ error: error.message });
        return;
      }
      res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
        error: ERROR_MESSAGES.INTERNAL_ERROR,
      });
    }
  }

  async getStyles(_req: Request, res: Response): Promise<void> {
    try {
      const { STYLE_CONFIGS } = await import('../config/styles');
      res.status(HTTP_STATUS.OK).json(STYLE_CONFIGS);
    } catch (error) {
      res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
        error: ERROR_MESSAGES.INTERNAL_ERROR,
      });
    }
  }
}
