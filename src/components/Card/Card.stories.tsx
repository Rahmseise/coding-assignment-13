import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from './Card';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    backgroundColor: { control: 'color' },
    disabled: { control: 'boolean' },
    shadow: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleImage =
  'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=400&h=300&fit=crop';

export const Default: Story = {
  args: {
    title: 'Card Title',
    content:
      'This is the card content. It can contain any text or description you want to display.',
    imageSrc: sampleImage,
    imageAlt: 'Sample image',
  },
};

export const WithoutImage: Story = {
  args: {
    title: 'Simple Card',
    content: 'This card has no image, just title and content.',
  },
};

export const WithFooter: Story = {
  args: {
    title: 'Card with Footer',
    content: 'This card includes a footer section.',
    imageSrc: sampleImage,
    imageAlt: 'Sample image',
    footer: (
      <div style={{ textAlign: 'center', color: '#666' }}>
        Card Footer Content
      </div>
    ),
  },
};

export const CustomBackground: Story = {
  args: {
    title: 'Custom Background',
    content: 'This card has a custom background color.',
    backgroundColor: '#f0f8ff',
  },
};

export const NoShadow: Story = {
  args: {
    title: 'No Shadow Card',
    content: 'This card has no shadow effect.',
    imageSrc: sampleImage,
    shadow: false,
  },
};

export const Wide: Story = {
  args: {
    title: 'Wide Card',
    content: 'This card is wider than the default size.',
    imageSrc: sampleImage,
    width: '500px',
  },
};

export const Disabled: Story = {
  args: {
    title: 'Disabled Card',
    content: 'This card is in a disabled state and cannot be interacted with.',
    imageSrc: sampleImage,
    imageAlt: 'Sample image',
    disabled: true,
  },
};
