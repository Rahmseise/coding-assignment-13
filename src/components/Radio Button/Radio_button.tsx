import React from 'react';
import styled from 'styled-components';
import type { RadioButtonProps } from './Radio_button.types';

interface StyledRadioProps {
  disabled?: boolean;
}

const RadioWrapper = styled.label<StyledRadioProps>`
  display: flex;
  align-items: center;
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'pointer')};
  opacity: ${(props) => (props.disabled ? 0.5 : 1)};
  font-family: Arial, Helvetica, sans-serif;
  gap: 0.5rem;
`;

const StyledInput = styled.input`
  accent-color: #1ea7fd; /* modern browsers */
  width: 16px;
  height: 16px;
  cursor: inherit;
`;

export const RadioButton: React.FC<RadioButtonProps> = ({
  name,
  value,
  label,
  checked = false,
  disabled = false,
  onChange,
}) => {
  return (
    <RadioWrapper disabled={disabled}>
      <StyledInput
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={() => !disabled && onChange?.(value)}
      />
      {label}
    </RadioWrapper>
  );
};
