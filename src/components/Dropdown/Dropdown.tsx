import React, { useState } from 'react';
import styled from 'styled-components';
import type { DropdownProps } from './Dropdown.types';

const DropdownWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 300px;

  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

interface StyledSelectProps {
  disabled?: boolean;
  $backgroundColor?: string;
}

const StyledSelect = styled.select<StyledSelectProps>`
  width: 100%;
  padding: 10px 40px 10px 12px;
  font-family: 'Nunito Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
  font-size: 14px;
  border: 1px solid ${(props) => (props.disabled ? '#cccccc' : '#ddd')};
  border-radius: 4px;
  background-color: ${(props) =>
    props.disabled ? '#f5f5f5' : props.$backgroundColor || 'white'};
  color: ${(props) => (props.disabled ? '#999999' : '#333333')};
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'pointer')};
  opacity: ${(props) => (props.disabled ? 0.5 : 1)};
  appearance: none;
  transition: all 0.3s ease;

  background-image: ${(props) =>
    props.disabled
      ? 'none'
      : `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23333' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`};
  background-repeat: no-repeat;
  background-position: right 12px center;

  &:hover {
    border-color: ${(props) => (props.disabled ? '#cccccc' : '#999')};
  }

  &:focus {
    outline: none;
    border-color: ${(props) => (props.disabled ? '#cccccc' : '#1ea7fd')};
    box-shadow: ${(props) =>
      props.disabled ? 'none' : '0 0 0 3px rgba(30, 167, 253, 0.1)'};
  }

  @media (max-width: 768px) {
    font-size: 13px;
    padding: 9px 36px 9px 10px;
  }
`;

const StyledOption = styled.option`
  padding: 8px;
  background-color: white;
  color: #333333;
`;

export const Dropdown = ({
  options,
  defaultValue,
  backgroundColor,
  disabled = false,
  placeholder = 'Select an option',
  onChange,
  ...props
}: DropdownProps) => {
  const [selectedValue, setSelectedValue] = useState(defaultValue || '');

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value;
    setSelectedValue(value);
    if (onChange) {
      onChange(value);
    }
  };

  return (
    <DropdownWrapper>
      <StyledSelect
        value={selectedValue}
        onChange={handleChange}
        disabled={disabled}
        $backgroundColor={backgroundColor}
        {...props}
      >
        <StyledOption value="" disabled>
          {placeholder}
        </StyledOption>
        {options.map((option) => (
          <StyledOption key={option.value} value={option.value}>
            {option.label}
          </StyledOption>
        ))}
      </StyledSelect>
    </DropdownWrapper>
  );
};
