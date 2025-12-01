/**
 * StyleSelector styled components
 */

import styled from 'styled-components';
import {
  colors,
  spacing,
  borderRadius,
  shadows,
  transitions,
  typography,
} from '../../constants/theme';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
`;

export const Label = styled.label`
  font-size: ${typography.fontSize.base};
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.neutral.gray700};
  letter-spacing: 0.01em;
`;

export const StyleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${spacing.md};
`;

export const StyleCard = styled.button<{ $selected: boolean }>`
  padding: ${spacing.lg};
  border: 2px solid
    ${({ $selected }) => ($selected ? 'rgba(102, 126, 234, 0.6)' : colors.glass.border)};
  border-radius: ${borderRadius.md};
  background: ${({ $selected }) => ($selected ? 'rgba(102, 126, 234, 0.2)' : colors.glass.light)};
  backdrop-filter: blur(20px);
  cursor: pointer;
  transition: ${transitions.cubic};
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  position: relative;
  box-shadow: ${({ $selected }) =>
    $selected ? '0 4px 12px rgba(102, 126, 234, 0.3)' : shadows.sm};

  &::before {
    content: ${({ $selected }) => ($selected ? "'✓'" : "''")};
    position: absolute;
    top: ${spacing.md};
    right: ${spacing.md};
    width: 24px;
    height: 24px;
    background: ${({ $selected }) => ($selected ? colors.gradients.primary : 'transparent')};
    border-radius: ${borderRadius.full};
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${colors.neutral.white};
    font-weight: ${typography.fontWeight.bold};
    font-size: ${typography.fontSize.base};
    transition: ${transitions.normal};
  }

  &:hover {
    border-color: rgba(102, 126, 234, 0.6);
    background: ${colors.glass.medium};
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.3);
  }

  &:active {
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none !important;
  }
`;

export const StyleName = styled.span`
  font-weight: ${typography.fontWeight.semibold};
  font-size: ${typography.fontSize.md};
  color: ${colors.neutral.gray700};
`;

export const StyleDescription = styled.span`
  font-size: ${typography.fontSize.sm};
  color: ${colors.neutral.gray500};
  line-height: 1.5;
  font-weight: ${typography.fontWeight.normal};
`;
