/**
 * ColorInput styled components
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

export const ColorList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
`;

export const ColorItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  padding: ${spacing.sm} ${spacing.md};
  background: ${colors.glass.medium};
  backdrop-filter: blur(20px);
  border-radius: 10px;
  border: 1px solid ${colors.glass.border};
  transition: ${transitions.normal};
  box-shadow: ${shadows.sm};

  &:hover {
    border-color: rgba(255, 255, 255, 0.6);
    background: ${colors.glass.dark};
    transform: translateY(-2px);
    box-shadow: ${shadows.md};
  }
`;

export const ColorPreview = styled.div<{ $color: string }>`
  width: 24px;
  height: 24px;
  border-radius: 6px;
  background: ${({ $color }) => $color};
  border: 1px solid ${colors.neutral.gray200};
`;

export const ColorValue = styled.span`
  font-size: ${typography.fontSize.sm};
  color: ${colors.neutral.gray700};
  font-family: ${typography.fontFamily.mono};
  font-weight: ${typography.fontWeight.medium};
`;

export const RemoveButton = styled.button`
  background: transparent;
  color: ${colors.neutral.gray500};
  border: none;
  width: 20px;
  height: 20px;
  cursor: pointer;
  font-size: ${typography.fontSize.xl};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  transition: ${transitions.fast};
  border-radius: ${borderRadius.sm};

  &:hover {
    background: ${colors.neutral.gray100};
    color: ${colors.error.main};
  }
`;

export const InputGroup = styled.div`
  display: flex;
  gap: ${spacing.sm};
`;

export const ColorInputField = styled.input`
  padding: ${spacing.md} ${spacing.lg};
  border: 2px solid ${colors.glass.border};
  border-radius: ${borderRadius.md};
  font-size: ${typography.fontSize.base};
  flex: 1;
  font-family: ${typography.fontFamily.mono};
  font-weight: ${typography.fontWeight.medium};
  background: ${colors.glass.light};
  backdrop-filter: blur(20px);
  color: ${colors.neutral.gray700};
  transition: ${transitions.normal};

  &:focus {
    outline: none;
    border-color: rgba(102, 126, 234, 0.6);
    background: ${colors.glass.dark};
    box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.15);
    transform: translateY(-1px);
  }

  &::placeholder {
    color: ${colors.neutral.gray500};
  }
`;
