import React from 'react';
import styled from 'styled-components';
import type { HeroImageProps } from './Hero_image.types';

interface StyledHeroProps {
  $height?: string;
  disabled?: boolean;
}

const HeroWrapper = styled.div<StyledHeroProps>`
  position: relative;
  width: 100%;
  height: ${(props) => props.$height || '400px'};
  overflow: hidden;
  opacity: ${(props) => (props.disabled ? 0.5 : 1)};
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'default')};
`;

const HeroImageStyled = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const Overlay = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  text-align: center;
  transform: translate(-50%, -50%);
  color: white;
  text-shadow: 0px 2px 6px rgba(0, 0, 0, 0.6);
`;

const Heading = styled.h1`
  font-size: 2.5rem;
  margin: 0;
`;

const Subheading = styled.h2`
  font-size: 1.25rem;
  font-weight: 400;
  margin: 0.5rem 0 0;
`;

export const HeroImage: React.FC<HeroImageProps> = ({
  src,
  alt = 'Hero image',
  heading,
  subheading,
  height = '400px',
  disabled = false,
}) => {
  return (
    <HeroWrapper $height={height} disabled={disabled}>
      <HeroImageStyled src={src} alt={alt} />
      {(heading || subheading) && (
        <Overlay>
          {heading && <Heading>{heading}</Heading>}
          {subheading && <Subheading>{subheading}</Subheading>}
        </Overlay>
      )}
    </HeroWrapper>
  );
};
