import React, { useState } from 'react';
import { Button } from '../Button/Button';
import {
  Container,
  Label,
  ColorList,
  ColorItem,
  ColorPreview,
  ColorValue,
  RemoveButton,
  InputGroup,
  ColorInputField,
} from './ColorInput.styles';
import { validateHexColor } from '../../utils/validation';
import { DEFAULT_VALUES } from '../../utils/constants';

interface ColorInputProps {
  colors: string[];
  onChange: (colors: string[]) => void;
}

export const ColorInput: React.FC<ColorInputProps> = ({ colors, onChange }) => {
  const [inputValue, setInputValue] = useState('');

  const handleAddColor = () => {
    const trimmedValue = inputValue.trim();
    if (trimmedValue && validateHexColor(trimmedValue)) {
      if (colors.length >= DEFAULT_VALUES.MAX_COLORS) {
        alert(`Maximum ${DEFAULT_VALUES.MAX_COLORS} colors allowed`);
        return;
      }
      if (!colors.includes(trimmedValue)) {
        onChange([...colors, trimmedValue]);
        setInputValue('');
      }
    }
  };

  const handleRemoveColor = (colorToRemove: string) => {
    onChange(colors.filter((color) => color !== colorToRemove));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddColor();
    }
  };

  return (
    <Container>
      <Label>Brand Colors (Optional)</Label>
      {colors.length > 0 && (
        <ColorList>
          {colors.map((color) => (
            <ColorItem key={color}>
              <ColorPreview $color={color} />
              <ColorValue>{color}</ColorValue>
              <RemoveButton onClick={() => handleRemoveColor(color)}>×</RemoveButton>
            </ColorItem>
          ))}
        </ColorList>
      )}
      <InputGroup>
        <ColorInputField
          type="text"
          placeholder="#667eea"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <Button type="button" onClick={handleAddColor} size="small" variant="outline">
          Add
        </Button>
      </InputGroup>
    </Container>
  );
};
