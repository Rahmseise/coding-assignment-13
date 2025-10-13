import type { Meta, StoryObj } from '@storybook/react-vite';
import { RadioButton } from './Radio_button';

const meta: Meta<typeof RadioButton> = {
  title: 'Components/RadioButton',
  component: RadioButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    name: 'example',
    value: 'option1',
    label: 'Option 1',
  },
};

export const Checked: Story = {
  args: {
    name: 'example',
    value: 'option2',
    label: 'Option 2',
    checked: true,
  },
};

export const Disabled: Story = {
  args: {
    name: 'example',
    value: 'option3',
    label: 'Disabled Option',
    disabled: true,
  },
};
