import React from 'react';
import styled from 'styled-components';
import type { CardProps } from './Card.types';

interface StyledCardProps {
  $backgroundColor?: string;
  $disabled?: boolean;
  $width?: string;
  $shadow?: boolean;
}

const StyledCard = styled.div<StyledCardProps>`
  display: flex;
  flex-direction: column;
  width: ${(props) => props.$width || '320px'};
  background-color: ${(props) =>
    props.$disabled ? '#f5f5f5' : props.$backgroundColor || 'white'};
  border: 1px solid ${(props) => (props.$disabled ? '#e0e0e0' : '#e8e8e8')};
  border-radius: 8px;
  overflow: hidden;
  cursor: ${(props) => (props.$disabled ? 'not-allowed' : 'pointer')};
  opacity: ${(props) => (props.$disabled ? 0.6 : 1)};
  transition: all 0.3s ease;
  box-shadow: ${(props) => {
    if (props.$disabled) return 'none';
    if (props.$shadow) return '0 4px 6px rgba(0, 0, 0, 0.1)';
    return '0 2px 4px rgba(0, 0, 0, 0.05)';
  }};

  &:hover {
    box-shadow: ${(props) =>
      props.$disabled ? 'none' : '0 8px 16px rgba(0, 0, 0, 0.15)'};
    transform: ${(props) => (props.$disabled ? 'none' : 'translateY(-2px)')};
  }

  @media (max-width: 768px) {
    width: ${(props) => (props.$width === '320px' ? '100%' : props.$width)};
    max-width: 100%;
  }
`;

const CardImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;

  @media (max-width: 768px) {
    height: 180px;
  }
`;

const CardBody = styled.div`
  padding: 20px;
  flex: 1;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

interface CardTitleProps {
  $disabled?: boolean;
}

const CardTitle = styled.h3<CardTitleProps>`
  font-family: 'Nunito Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
  font-size: 20px;
  font-weight: 700;
  margin: 0 0 12px 0;
  color: ${(props) => (props.$disabled ? '#999999' : '#333333')};
  line-height: 1.3;

  @media (max-width: 768px) {
    font-size: 18px;
    margin: 0 0 10px 0;
  }
`;

interface CardContentProps {
  $disabled?: boolean;
}

const CardContent = styled.p<CardContentProps>`
  font-family: 'Nunito Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
  font-size: 14px;
  line-height: 1.6;
  margin: 0;
  color: ${(props) => (props.$disabled ? '#999999' : '#666666')};

  @media (max-width: 768px) {
    font-size: 13px;
  }
`;

interface CardFooterProps {
  $disabled?: boolean;
}

const CardFooter = styled.div<CardFooterProps>`
  padding: 16px 20px;
  border-top: 1px solid ${(props) => (props.$disabled ? '#e0e0e0' : '#f0f0f0')};
  background-color: ${(props) => (props.$disabled ? '#fafafa' : '#f8f9fa')};

  @media (max-width: 768px) {
    padding: 12px 16px;
  }
`;

export const Card = ({
  title,
  content,
  imageSrc,
  imageAlt,
  backgroundColor,
  disabled = false,
  width = '320px',
  shadow = true,
  footer,
  children,
  ...props
}: CardProps) => {
  return (
    <StyledCard
      data-testid="card"
      $backgroundColor={backgroundColor}
      $disabled={disabled}
      $width={width}
      $shadow={shadow}
      {...props}
    >
      {imageSrc && <CardImage src={imageSrc} alt={imageAlt || 'Card image'} />}
      <CardBody>
        {title && <CardTitle $disabled={disabled}>{title}</CardTitle>}
        {content && <CardContent $disabled={disabled}>{content}</CardContent>}
        {children}
      </CardBody>
      {footer && <CardFooter $disabled={disabled}>{footer}</CardFooter>}
    </StyledCard>
  );
};
