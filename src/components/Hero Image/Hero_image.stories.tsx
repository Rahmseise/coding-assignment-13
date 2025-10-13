import type { Meta, StoryObj } from '@storybook/react-vite';
import { HeroImage } from './Hero_image';

const meta: Meta<typeof HeroImage> = {
  title: 'Components/HeroImage',
  component: HeroImage,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    height: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    src: 'https://picsum.photos/1200/400',
    heading: 'Welcome to image',
    subheading: 'This is a example',
  },
};

export const Disabled: Story = {
  args: {
    src: 'https://picsum.photos/1200/400',
    heading: 'Disabled State',
    disabled: true,
  },
};

export const CustomHeight: Story = {
  args: {
    src: 'https://picsum.photos/1200/600',
    heading: 'image',
    height: '600px',
  },
};
