/**
 * ErrorMessage styled components
 */

import styled from 'styled-components';
import { shake } from '../../constants/animations';
import { colors, spacing, borderRadius, shadows, typography } from '../../constants/theme';

export const Container = styled.div`
  padding: ${spacing.lg} ${spacing.xl};
  background: ${colors.error.light};
  border: 1px solid #fc8181;
  border-radius: ${borderRadius.md};
  color: ${colors.error.dark};
  font-size: ${typography.fontSize.md};
  font-weight: ${typography.fontWeight.medium};
  display: flex;
  align-items: center;
  gap: ${spacing.md};
  animation: ${shake} 0.5s ease;
  box-shadow: 0 4px 12px rgba(229, 62, 62, 0.15);
`;

export const Icon = styled.span`
  font-size: ${typography.fontSize.xl};
`;
