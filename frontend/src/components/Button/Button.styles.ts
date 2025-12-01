/**
 * Button styled components
 */

import styled, { css } from 'styled-components';
import { gradientShift } from '../../constants/animations';
import {
  colors,
  spacing,
  borderRadius,
  shadows,
  transitions,
  typography,
} from '../../constants/theme';

interface StyledButtonProps {
  $variant?: 'primary' | 'secondary' | 'outline';
  $size?: 'small' | 'medium' | 'large';
  $fullWidth?: boolean;
}

const getPadding = ($size?: 'small' | 'medium' | 'large') => {
  switch ($size) {
    case 'small':
      return `${spacing.sm} ${spacing.xl}`;
    case 'large':
      return `${spacing.lg} ${spacing['3xl']}`;
    default:
      return `${spacing.md} ${spacing['2xl']}`;
  }
};

const getFontSize = ($size?: 'small' | 'medium' | 'large') => {
  switch ($size) {
    case 'small':
      return typography.fontSize.base;
    case 'large':
      return typography.fontSize.lg;
    default:
      return typography.fontSize.md;
  }
};

export const StyledButton = styled.button<StyledButtonProps>`
  padding: ${({ $size }) => getPadding($size)};
  font-size: ${({ $size }) => getFontSize($size)};
  font-weight: ${typography.fontWeight.semibold};
  border-radius: ${borderRadius.md};
  border: none;
  cursor: pointer;
  transition: ${transitions.cubic};
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${spacing.sm};
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left ${transitions.slow};
  }

  &:hover::before {
    left: 100%;
  }

  ${({ $variant, disabled }) => {
    if (disabled) {
      return css`
        opacity: 0.5;
        cursor: not-allowed;
        transform: none !important;
      `;
    }

    switch ($variant) {
      case 'secondary':
        return css`
          background: ${colors.neutral.gray200};
          color: ${colors.neutral.gray700};
          box-shadow: ${shadows.sm};
          &:hover {
            background: ${colors.neutral.gray300};
            transform: translateY(-2px);
            box-shadow: ${shadows.md};
          }
        `;
      case 'outline':
        return css`
          background: transparent;
          color: ${colors.primary.main};
          border: 2px solid ${colors.primary.main};
          &:hover {
            background: ${colors.primary.main};
            color: ${colors.neutral.white};
            transform: translateY(-2px);
            box-shadow: ${shadows.primary};
          }
        `;
      default:
        return css`
          background: ${colors.gradients.primary};
          background-size: 200% 200%;
          color: ${colors.neutral.white};
          box-shadow: ${shadows.primary};
          animation: ${gradientShift} 4s ease infinite;
          &:hover {
            transform: translateY(-3px);
            box-shadow: ${shadows.primaryHover};
          }
        `;
    }
  }}

  &:active {
    transform: translateY(-1px);
  }
`;
