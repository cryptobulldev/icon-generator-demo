/**
 * Input styled components
 */

import styled from 'styled-components';
import { colors, spacing, borderRadius, transitions, typography } from '../../constants/theme';

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  width: 100%;
`;

export const Label = styled.label`
  font-size: ${typography.fontSize.base};
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.neutral.gray700};
  letter-spacing: 0.01em;
`;

export const StyledInput = styled.input<{ $hasError?: boolean }>`
  padding: ${spacing.md} ${spacing.lg};
  font-size: ${typography.fontSize.md};
  border: 2px solid
    ${({ $hasError }) => ($hasError ? 'rgba(229, 62, 62, 0.5)' : colors.glass.border)};
  border-radius: ${borderRadius.md};
  transition: ${transitions.normal};
  background: ${colors.glass.light};
  backdrop-filter: blur(20px);
  color: ${colors.neutral.gray700};
  font-weight: ${typography.fontWeight.normal};

  &:focus {
    outline: none;
    border-color: ${({ $hasError }) =>
      $hasError ? 'rgba(229, 62, 62, 0.7)' : colors.primary.main};
    background: ${colors.glass.dark};
    box-shadow: 0 0 0 4px
      ${({ $hasError }) => ($hasError ? 'rgba(229, 62, 62, 0.15)' : 'rgba(102, 126, 234, 0.15)')};
    transform: translateY(-1px);
  }

  &:disabled {
    background: rgba(255, 255, 255, 0.2);
    cursor: not-allowed;
    opacity: 0.6;
  }

  &::placeholder {
    color: ${colors.neutral.gray500};
  }
`;

export const ErrorMessage = styled.span`
  font-size: ${typography.fontSize.sm};
  color: ${colors.error.main};
  font-weight: ${typography.fontWeight.medium};
`;
