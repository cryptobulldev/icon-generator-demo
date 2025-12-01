import React from 'react';
import { Container, Spinner, Text } from './LoadingSpinner.styles';
import { DEFAULT_VALUES } from '../../utils/constants';

export const LoadingSpinner: React.FC<{ message?: string }> = ({
  message = DEFAULT_VALUES.LOADING_MESSAGE,
}) => {
  return (
    <Container>
      <Spinner />
      <Text>{message}</Text>
    </Container>
  );
};
