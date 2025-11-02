import React from 'react';
import styled from 'styled-components';
import type { ButtonProps } from './Button.types';

// Use $ prefix for props that shouldn't go to DOM
interface StyledButtonProps {
  $primary?: boolean;
  $size?: 'small' | 'medium' | 'large';
  $backgroundColor?: string;
  disabled?: boolean;
}

const StyledButton = styled.button<StyledButtonProps>`
  font-family: 'Nunito Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
  font-weight: 700;
  border: 0;
  border-radius: 3em;
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'pointer')};
  display: inline-block;
  line-height: 1;
  opacity: ${(props) => (props.disabled ? 0.5 : 1)};
  transition: all 0.3s ease;

  ${(props) =>
    props.$size === 'small' &&
    `
    font-size: 12px;
    padding: 10px 16px;
  `}

  ${(props) =>
    props.$size === 'medium' &&
    `
    font-size: 14px;
    padding: 11px 20px;
  `}

  ${(props) =>
    props.$size === 'large' &&
    `
    font-size: 16px;
    padding: 12px 24px;
  `}

  ${(props) =>
    props.$primary
      ? `
    color: white;
    background-color: ${props.$backgroundColor || '#1ea7fd'};
  `
      : `
    color: #333;
    background-color: ${props.$backgroundColor || 'transparent'};
    box-shadow: rgba(0, 0, 0, 0.15) 0px 0px 0px 1px inset;
  `}

  ${(props) =>
    props.disabled &&
    `
    background-color: #cccccc;
    color: #666666;
    box-shadow: none;
  `}

  @media (max-width: 768px) {
    font-size: ${(props) =>
      props.$size === 'large'
        ? '14px'
        : props.$size === 'medium'
          ? '12px'
          : '10px'};
    padding: ${(props) =>
      props.$size === 'large'
        ? '10px 20px'
        : props.$size === 'medium'
          ? '9px 16px'
          : '8px 12px'};
  }
`;

export const Button = ({
  primary = false,
  size = 'medium',
  backgroundColor,
  label,
  disabled = false,
  onClick,
  ...props
}: ButtonProps) => {
  return (
    <StyledButton
      type="button"
      $primary={primary}
      $size={size}
      $backgroundColor={backgroundColor}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {label}
    </StyledButton>
  );
};
