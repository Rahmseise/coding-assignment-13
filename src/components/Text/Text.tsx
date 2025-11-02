import React from 'react';
import styled from 'styled-components';
import type { TextProps } from './Text.types';

interface StyledTextProps {
  $size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
}

const StyledText = styled.p<StyledTextProps>`
  font-family: Arial, Helvetica, sans-serif;
  margin: 0;
  color: ${(props) => (props.disabled ? '#999' : '#222')};
  opacity: ${(props) => (props.disabled ? 0.6 : 1)};

  ${(props) =>
    props.$size === 'small' &&
    `
      font-size: 0.8rem;
  `}

  ${(props) =>
    props.$size === 'medium' &&
    `
      font-size: 1rem;
  `}

  ${(props) =>
    props.$size === 'large' &&
    `
      font-size: 1.2rem;
      font-weight: 500;
  `}
`;

export const Text: React.FC<TextProps> = ({
  size = 'medium',
  disabled = false,
}) => {
  return (
    <StyledText $size={size} disabled={disabled}>
      something funny
    </StyledText>
  );
};
