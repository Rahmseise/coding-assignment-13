import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { Table } from './Table';
import { TableHeader } from './Table_header';
import { TableRow } from './Table_row';
import { TableCell } from './Table_cell';
import { TableFooter } from './Table_footer';

describe('Table Components', () => {
  it('renders a table with header, rows, and footer', () => {
    render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableCell header>Header</TableCell>
          </TableRow>
        </TableHeader>
        <tbody>
          <TableRow>
            <TableCell>Data</TableCell>
          </TableRow>
        </tbody>
        <TableFooter>
          <TableRow>
            <TableCell>Footer</TableCell>
          </TableRow>
        </TableFooter>
      </Table>,
    );

    expect(screen.getByRole('table')).toBeVisible();
    expect(screen.getByText('Header')).toBeInTheDocument();
    expect(screen.getByText('Data')).toBeInTheDocument();
    expect(screen.getByText('Footer')).toBeInTheDocument();
  });

  it('applies disabled styles', () => {
    render(
      <Table disabled>
        <tbody>
          <TableRow>
            <TableCell>Disabled</TableCell>
          </TableRow>
        </tbody>
      </Table>,
    );
    const table = screen.getByRole('table');
    expect(table).toHaveStyle({ opacity: '0.5' });
    expect(table).toHaveStyle({ cursor: 'not-allowed' });
  });
});
