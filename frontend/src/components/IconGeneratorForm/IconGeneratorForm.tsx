import React, { useState, FormEvent } from 'react';
import { Input } from '../Input/Input';
import { Button } from '../Button/Button';
import { StyleSelector } from '../StyleSelector/StyleSelector';
import { ColorInput } from '../ColorInput/ColorInput';
import { useStyles } from '../../hooks/useStyles';
import { IconGenerationRequest } from '../../utils/types';
import { Form, TitleWrapper, Title, Subtitle } from './IconGeneratorForm.styles';
import { colors as themeColors, typography, spacing } from '../../constants/theme';
import { validatePrompt, validateStyle } from '../../utils/validation';
import { formatPrompt } from '../../utils/formatters';

interface IconGeneratorFormProps {
  onSubmit: (request: IconGenerationRequest) => void;
  loading: boolean;
}

export const IconGeneratorForm: React.FC<IconGeneratorFormProps> = ({ onSubmit, loading }) => {
  const { styles, loading: stylesLoading, error: stylesError } = useStyles();
  const [prompt, setPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<number | null>(null);
  const [brandColors, setBrandColors] = useState<string[]>([]);
  const [errors, setErrors] = useState<{ prompt?: string; style?: string }>({});

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const newErrors: { prompt?: string; style?: string } = {};

    // Use validation utilities
    const promptValidation = validatePrompt(prompt);
    if (!promptValidation.isValid) {
      newErrors.prompt = promptValidation.error;
    }

    const styleValidation = validateStyle(selectedStyle);
    if (!styleValidation.isValid) {
      newErrors.style = styleValidation.error;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onSubmit({
      prompt: formatPrompt(prompt),
      style: selectedStyle!,
      colors: brandColors.length > 0 ? brandColors : undefined,
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.target instanceof HTMLInputElement) {
      e.preventDefault();
    }
  };

  return (
    <Form onSubmit={handleSubmit} onKeyDown={handleKeyDown}>
      <TitleWrapper>
        <Title>Icon Generator</Title>
        <Subtitle>Create consistent, professional icon sets with AI</Subtitle>
      </TitleWrapper>

      <Input
        label="Prompt for Icon Set"
        placeholder="e.g., Toys, Animals, Food"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        error={errors.prompt}
        disabled={loading}
      />

      {stylesLoading ? (
        <div style={{ color: themeColors.neutral.gray500, textAlign: 'center' }}>
          Loading styles...
        </div>
      ) : stylesError ? (
        <div
          style={{
            color: themeColors.error.main,
            textAlign: 'center',
            padding: spacing.md,
            background: themeColors.error.light,
            borderRadius: '12px',
            border: `1px solid ${themeColors.error.main}`,
          }}
        >
          Error loading styles: {stylesError}
        </div>
      ) : styles.length === 0 ? (
        <div style={{ color: themeColors.neutral.gray500, textAlign: 'center' }}>
          No styles available. Please check if the backend is running.
        </div>
      ) : (
        <>
          <StyleSelector
            styles={styles}
            selectedStyle={selectedStyle}
            onSelectStyle={setSelectedStyle}
            loading={loading}
          />
          {errors.style && (
            <span
              style={{
                color: themeColors.error.main,
                fontSize: typography.fontSize.base,
                marginTop: `-${spacing.lg}`,
              }}
            >
              {errors.style}
            </span>
          )}
        </>
      )}

      <ColorInput colors={brandColors} onChange={setBrandColors} />

      <Button type="submit" variant="primary" size="large" fullWidth disabled={loading}>
        {loading ? 'Generating...' : 'Generate Icons'}
      </Button>
    </Form>
  );
};
