import React from 'react';
import styled from 'styled-components';

export interface TableFooterProps {
  children: React.ReactNode;
}

const StyledTfoot = styled.tfoot`
  background-color: #f9f9f9;
  font-weight: bold;
`;

export const TableFooter: React.FC<TableFooterProps> = ({ children }) => {
  return <StyledTfoot>{children}</StyledTfoot>;
};
