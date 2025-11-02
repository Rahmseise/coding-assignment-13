import React from 'react';
import styled from 'styled-components';
import type { ImgProps } from './Img.types';

interface StyledImgProps {
  $width?: string;
  $height?: string;
  disabled?: boolean;
}

const StyledImg = styled.img<StyledImgProps>`
  width: ${(props) => props.$width || '100%'};
  height: ${(props) => props.$height || 'auto'};
  object-fit: cover;
  display: block;
  opacity: ${(props) => (props.disabled ? 0.5 : 1)};
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'pointer')};
  border-radius: 8px;
  transition: transform 0.3s ease;

  &:hover {
    transform: ${(props) => (props.disabled ? 'none' : 'scale(1.02)')};
  }

  @media (max-width: 768px) {
    width: 100%;
    height: auto;
  }
`;

export const Img: React.FC<ImgProps> = ({
  src,
  alt = 'image',
  width,
  height,
  disabled = false,
  onClick,
}) => {
  return (
    <StyledImg
      src={src}
      alt={alt}
      $width={width}
      $height={height}
      disabled={disabled}
      onClick={disabled ? undefined : onClick}
    />
  );
};
