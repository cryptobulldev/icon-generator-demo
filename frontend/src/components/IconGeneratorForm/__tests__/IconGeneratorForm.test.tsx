import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { IconGeneratorForm } from '../IconGeneratorForm';
import * as useStylesHook from '../../../hooks/useStyles';

jest.mock('../../../hooks/useStyles');

describe('IconGeneratorForm', () => {
  const mockOnSubmit = jest.fn();
  const mockStyles = [
    { id: 1, name: 'Pastels', description: 'Soft pastel colors', promptModifier: 'pastel' },
    { id: 2, name: 'Playful', description: 'Vibrant colors', promptModifier: 'vibrant' },
  ];

  beforeEach(() => {
    jest.spyOn(useStylesHook, 'useStyles').mockReturnValue({
      styles: mockStyles,
      loading: false,
      error: null,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders form correctly', () => {
    render(<IconGeneratorForm onSubmit={mockOnSubmit} loading={false} />);
    expect(screen.getByText('Icon Generator')).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/e.g., Toys/i)).toBeInTheDocument();
  });

  it('shows validation errors on submit', async () => {
    render(<IconGeneratorForm onSubmit={mockOnSubmit} loading={false} />);
    const submitButton = screen.getByText('Generate Icons');
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Prompt is required')).toBeInTheDocument();
    });

    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('calls onSubmit with correct data', async () => {
    render(<IconGeneratorForm onSubmit={mockOnSubmit} loading={false} />);

    const input = screen.getByPlaceholderText(/e.g., Toys/i);
    fireEvent.change(input, { target: { value: 'Toys' } });

    const styleCard = screen.getByText(/Style 1/i);
    fireEvent.click(styleCard);

    const submitButton = screen.getByText('Generate Icons');
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith({
        prompt: 'Toys',
        style: 1,
        colors: undefined,
      });
    });
  });
});
