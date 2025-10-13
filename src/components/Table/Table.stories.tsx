import type { Meta, StoryObj } from '@storybook/react-vite';
import { Table } from './Table';
import { TableHeader } from './Table_header';
import { TableRow } from './Table_row';
import { TableCell } from './Table_cell';
import { TableFooter } from './Table_footer';

const meta: Meta<typeof Table> = {
  title: 'Components/Table',
  component: Table,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <TableHeader>
          <TableRow>
            <TableCell header>Header 1</TableCell>
            <TableCell header>Header 2</TableCell>
          </TableRow>
        </TableHeader>
        <tbody>
          <TableRow>
            <TableCell>Row 1, Col 1</TableCell>
            <TableCell>Row 1, Col 2</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Row 2, Col 1</TableCell>
            <TableCell>Row 2, Col 2</TableCell>
          </TableRow>
        </tbody>
        <TableFooter>
          <TableRow>
            <TableCell>Footer Info</TableCell>
          </TableRow>
        </TableFooter>
      </>
    ),
  },
};
