/**
 * LoadingSpinner styled components
 */

import styled from 'styled-components';
import { spin, gradientShift, pulse } from '../../constants/animations';
import { colors, spacing, borderRadius, shadows, typography } from '../../constants/theme';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${spacing['2xl']};
  padding: ${spacing['6xl']} ${spacing['5xl']};
  background: ${colors.glass.light};
  backdrop-filter: blur(30px);
  border-radius: ${borderRadius.xl};
  border: 1px solid ${colors.glass.border};
  box-shadow:
    ${shadows.xl},
    0 0 0 1px rgba(255, 255, 255, 0.2);
`;

export const Spinner = styled.div`
  width: 56px;
  height: 56px;
  border: 4px solid ${colors.neutral.gray200};
  border-top: 4px solid transparent;
  border-right: 4px solid transparent;
  border-radius: ${borderRadius.full};
  background: ${colors.gradients.primary};
  background-size: 200% 200%;
  animation:
    ${spin} 1s linear infinite,
    ${gradientShift} 4s ease infinite;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 40px;
    height: 40px;
    background: ${colors.neutral.white};
    border-radius: ${borderRadius.full};
  }
`;

export const Text = styled.p`
  font-size: ${typography.fontSize.lg};
  color: ${colors.neutral.gray500};
  margin: 0;
  font-weight: ${typography.fontWeight.medium};
  animation: ${pulse} 2s ease-in-out infinite;
`;
