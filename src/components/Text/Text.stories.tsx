import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from './Text';

const meta: Meta<typeof Text> = {
  title: 'Components/Text',
  component: Text,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
    },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Small: Story = {
  args: {
    children: 'This is small text',
    size: 'small',
  },
};

export const Medium: Story = {
  args: {
    children: 'This is medium text',
    size: 'medium',
  },
};

export const Large: Story = {
  args: {
    children: 'This is large text',
    size: 'large',
  },
};

export const Disabled: Story = {
  args: {
    children: 'This text is disabled',
    disabled: true,
  },
};
