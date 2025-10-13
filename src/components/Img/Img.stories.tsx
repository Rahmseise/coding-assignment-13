import type { Meta, StoryObj } from '@storybook/react-vite';
import { Img } from './Img';

const meta: Meta<typeof Img> = {
  title: 'Components/Img',
  component: Img,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    width: { control: 'text' },
    height: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    src: 'https://picsum.photos/300/200',
    alt: 'image',
    width: '300px',
    height: '200px',
  },
};

export const Disabled: Story = {
  args: {
    src: 'https://picsum.photos/300/200',
    alt: 'Disabled image',
    width: '300px',
    height: '200px',
    disabled: true,
  },
};

export const Clickable: Story = {
  args: {
    src: 'https://picsum.photos/300/200',
    alt: 'image',
    width: '300px',
    height: '200px',
    onClick: () => alert('Image clicked!'),
  },
};
