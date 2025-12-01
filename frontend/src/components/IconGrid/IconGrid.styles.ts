/**
 * IconGrid styled components
 */

import styled from 'styled-components';
import { gradientShift } from '../../constants/animations';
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
  gap: ${spacing['4xl']};
`;

export const TitleWrapper = styled.div`
  text-align: center;
  margin-bottom: ${spacing.sm};
`;

export const Title = styled.h2`
  font-size: ${typography.fontSize['4xl']};
  font-weight: ${typography.fontWeight.bold};
  margin: 0;
  background: ${colors.gradients.primaryAnimated};
  background-size: 200% 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: ${gradientShift} 4s ease infinite;
  letter-spacing: -0.5px;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${spacing['2xl']};
`;

export const IconCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xl};
  padding: ${spacing['2xl']};
  background: ${colors.glass.light};
  backdrop-filter: blur(30px);
  border-radius: ${borderRadius.xl};
  border: 1px solid ${colors.glass.border};
  box-shadow:
    ${shadows.xl},
    0 0 0 1px rgba(255, 255, 255, 0.2);
  transition: ${transitions.cubic};
  position: relative;

  &:hover {
    transform: translateY(-6px);
    background: ${colors.glass.medium};
    box-shadow:
      ${shadows['2xl']},
      0 0 0 1px rgba(255, 255, 255, 0.3);
  }
`;

export const IconImage = styled.img`
  width: 100%;
  height: auto;
  aspect-ratio: 1;
  object-fit: contain;
  object-position: center center;
  display: block;
  transition: ${transitions.normal};
  border-radius: ${borderRadius.md};
  background: transparent;

  ${IconCard}:hover & {
    transform: scale(1.03);
  }
`;

export const DownloadButtonWrapper = styled.div`
  width: 100%;
`;
