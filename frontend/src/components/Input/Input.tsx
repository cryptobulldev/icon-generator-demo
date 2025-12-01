import React from 'react';
import {
  InputContainer,
  Label,
  StyledInput,
  ErrorMessage as StyledErrorMessage,
} from './Input.styles';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, ...props }) => {
  return (
    <InputContainer>
      {label && <Label>{label}</Label>}
      <StyledInput $hasError={!!error} {...props} />
      {error && <StyledErrorMessage>{error}</StyledErrorMessage>}
    </InputContainer>
  );
};
