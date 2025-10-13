import React from 'react';
import styled from 'styled-components';

export interface TableRowProps {
  children: React.ReactNode;
}

const StyledTr = styled.tr`
  border-bottom: 1px solid #ddd;

  &:nth-child(even) {
    background-color: #fafafa;
  }

  &:hover {
    background-color: #f1f1f1;
  }
`;

export const TableRow: React.FC<TableRowProps> = ({ children }) => {
  return <StyledTr>{children}</StyledTr>;
};
