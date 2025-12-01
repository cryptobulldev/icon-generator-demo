/**
 * Replicate Service
 * Following Single Responsibility Principle - handles Replicate API interactions
 * Following Dependency Inversion Principle - abstracts external API
 */

import Replicate from 'replicate';
import { getStyleConfig } from '../config/styles';
import { IconGenerationRequest } from '../types';
import { REPLICATE_MODEL, ICON_CONFIG } from '../constants';
import { formatColorsForPrompt } from '../utils/colorUtils';

export class ReplicateService {
  private replicate: Replicate;

  constructor(apiToken: string) {
    this.replicate = new Replicate({
      auth: apiToken,
    });
  }

  async generateIcon(prompt: string, styleId: number, colors?: string[]): Promise<string> {
    const styleConfig = getStyleConfig(styleId);
    if (!styleConfig) {
      throw new Error(`Invalid style ID: ${styleId}`);
    }

    let fullPrompt = `${prompt}, ${styleConfig.promptModifier}`;

    if (colors && colors.length > 0) {
      const colorPrompt = formatColorsForPrompt(colors);
      fullPrompt += `, ${colorPrompt}`;
    }

    fullPrompt += ', icon, 512x512, PNG, transparent background, high quality';

    try {
      const output = await this.replicate.run(REPLICATE_MODEL, {
        input: {
          prompt: fullPrompt,
          width: ICON_CONFIG.WIDTH,
          height: ICON_CONFIG.HEIGHT,
          num_outputs: ICON_CONFIG.NUM_OUTPUTS,
        },
      });

      if (Array.isArray(output) && output.length > 0) {
        return output[0] as string;
      }

      if (typeof output === 'string') {
        return output;
      }

      throw new Error('Unexpected output format from Replicate API');
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to generate icon: ${error.message}`);
      }
      throw new Error('Unknown error occurred during icon generation');
    }
  }

  async generateIconSet(request: IconGenerationRequest): Promise<string[]> {
    const icons: string[] = [];
    const variations = Array.from(
      { length: ICON_CONFIG.NUM_VARIATIONS },
      (_, i) => `${['first', 'second', 'third', 'fourth'][i]} unique variation, different design`
    );

    for (const variation of variations) {
      const iconPrompt = `${request.prompt}, ${variation}, completely different from all previous icons, unique composition`;
      const iconUrl = await this.generateIcon(iconPrompt, request.style, request.colors);
      icons.push(iconUrl);
    }

    return icons;
  }
}
