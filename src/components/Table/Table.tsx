import React from 'react';
import styled from 'styled-components';
import type { TableProps } from './Table.types';

interface StyledTableProps {
  $width?: string;
  disabled?: boolean;
}

const StyledTable = styled.table<StyledTableProps>`
  width: ${(props) => props.$width || '100%'};
  border-collapse: collapse;
  font-family: Arial, Helvetica, sans-serif;
  opacity: ${(props) => (props.disabled ? 0.5 : 1)};
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'default')};

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

export const Table: React.FC<TableProps> = ({
  children,
  disabled = false,
  width,
}) => {
  return (
    <StyledTable $width={width} disabled={disabled}>
      {children}
    </StyledTable>
  );
};
