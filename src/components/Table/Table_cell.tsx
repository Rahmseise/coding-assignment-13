import React from 'react';
import styled from 'styled-components';

export interface TableCellProps {
  children: React.ReactNode;
  header?: boolean;
}

const StyledTh = styled.th`
  border: 1px solid #ddd;
  padding: 8px;
  text-align: left;
`;

const StyledTd = styled.td`
  border: 1px solid #ddd;
  padding: 8px;
`;

export const TableCell: React.FC<TableCellProps> = ({
  children,
  header = false,
}) => {
  return header ? (
    <StyledTh>{children}</StyledTh>
  ) : (
    <StyledTd>{children}</StyledTd>
  );
};
