/**
 * App-level styled components
 */

import styled from 'styled-components';
import { gradientShift, float } from './constants/animations';
import { colors, zIndex } from './constants/theme';

export const BackgroundLayer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  background: ${colors.gradients.background};
  background-size: 400% 400%;
  animation: ${gradientShift} 20s ease infinite;
  z-index: ${zIndex.background};

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    height: 100%;
    background:
      radial-gradient(circle at 20% 50%, rgba(147, 165, 207, 0.15) 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, rgba(224, 195, 252, 0.15) 0%, transparent 50%);
    pointer-events: none;
  }
`;

export const AppContainer = styled.div`
  min-height: 100vh;
  width: 100%;
  padding: 60px 20px;
  position: relative;
  margin: 0;
  overflow-x: hidden;
`;

export const FloatingOrb = styled.div<{
  $top: string;
  $left: string;
  $size: string;
  $delay: number;
}>`
  position: fixed;
  width: ${({ $size }) => $size};
  height: ${({ $size }) => $size};
  border-radius: 50%;
  background: radial-gradient(circle, rgba(147, 165, 207, 0.2) 0%, transparent 70%);
  top: ${({ $top }) => $top};
  left: ${({ $left }) => $left};
  animation: ${float} ${({ $delay }) => 10 + $delay * 2}s ease-in-out infinite;
  animation-delay: ${({ $delay }) => $delay}s;
  pointer-events: none;
  z-index: ${zIndex.base};
  filter: blur(60px);
  opacity: 0.6;
`;

export const Content = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 40px;
  position: relative;
  z-index: ${zIndex.content};
`;
