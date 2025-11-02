import React from 'react';
import styled from 'styled-components';
import type { LabelProps } from './Label.types';

interface StyledLabelProps {
  disabled?: boolean;
}

const StyledLabel = styled.label<StyledLabelProps>`
  font-family: Arial, Helvetica, sans-serif;
  font-size: 1rem;
  color: ${(props) => (props.disabled ? '#999' : '#333')};
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'pointer')};
  opacity: ${(props) => (props.disabled ? 0.6 : 1)};
`;

export const Label: React.FC<LabelProps> = ({ text, htmlFor, disabled }) => {
  return (
    <StyledLabel htmlFor={htmlFor} disabled={disabled}>
      {text}
    </StyledLabel>
  );
};
