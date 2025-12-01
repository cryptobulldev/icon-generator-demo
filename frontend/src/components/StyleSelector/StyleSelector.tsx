import React from 'react';
import { StyleConfig } from '../../utils/types';
import {
  Container,
  Label,
  StyleGrid,
  StyleCard,
  StyleName,
  StyleDescription,
} from './StyleSelector.styles';

interface StyleSelectorProps {
  styles: StyleConfig[];
  selectedStyle: number | null;
  onSelectStyle: (styleId: number) => void;
  loading?: boolean;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({
  styles,
  selectedStyle,
  onSelectStyle,
  loading,
}) => {
  return (
    <Container>
      <Label>Select Style</Label>
      <StyleGrid>
        {styles.map((style) => (
          <StyleCard
            key={style.id}
            type="button"
            $selected={selectedStyle === style.id}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (!loading) {
                onSelectStyle(style.id);
              }
            }}
            disabled={loading}
          >
            <StyleName>
              Style {style.id}: {style.name}
            </StyleName>
            <StyleDescription>{style.description}</StyleDescription>
          </StyleCard>
        ))}
      </StyleGrid>
    </Container>
  );
};
