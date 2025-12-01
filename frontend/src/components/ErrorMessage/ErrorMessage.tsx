import React from 'react';
import { Container, Icon } from './ErrorMessage.styles';

export const ErrorMessage: React.FC<{ message: string }> = ({ message }) => {
  return (
    <Container>
      <Icon>⚠</Icon>
      <span>{message}</span>
    </Container>
  );
};
