/**
 * IconGeneratorForm styled components
 */

import styled from 'styled-components';
import { fadeIn, gradientShift } from '../../constants/animations';
import {
  colors,
  spacing,
  borderRadius,
  shadows,
  transitions,
  typography,
} from '../../constants/theme';

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${spacing['3xl']};
  background: ${colors.glass.light};
  backdrop-filter: blur(30px);
  padding: ${spacing['5xl']};
  border-radius: ${borderRadius['2xl']};
  border: 1px solid ${colors.glass.border};
  box-shadow:
    ${shadows.xl},
    0 0 0 1px rgba(255, 255, 255, 0.2);
  position: relative;
  animation: ${fadeIn} 0.6s ease-out;
  transition: ${transitions.normal};

  &:hover {
    transform: translateY(-2px);
    background: ${colors.glass.medium};
    box-shadow:
      ${shadows['2xl']},
      0 0 0 1px rgba(255, 255, 255, 0.3);
  }
`;

export const TitleWrapper = styled.div`
  text-align: center;
  margin-bottom: ${spacing.sm};
`;

export const Title = styled.h1`
  font-size: ${typography.fontSize['6xl']};
  font-weight: ${typography.fontWeight.bold};
  margin: 0 0 ${spacing.md} 0;
  background: ${colors.gradients.primaryAnimated};
  background-size: 200% 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: ${gradientShift} 4s ease infinite;
  letter-spacing: -0.5px;
`;

export const Subtitle = styled.p`
  font-size: ${typography.fontSize.lg};
  color: ${colors.neutral.gray500};
  margin: 0;
  font-weight: ${typography.fontWeight.normal};
`;
