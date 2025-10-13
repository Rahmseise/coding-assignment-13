import React from 'react';
import styled from 'styled-components';

export interface TableHeaderProps {
  children: React.ReactNode;
}

const StyledThead = styled.thead`
  background-color: #f2f2f2;
`;

export const TableHeader: React.FC<TableHeaderProps> = ({ children }) => {
  return <StyledThead>{children}</StyledThead>;
};
