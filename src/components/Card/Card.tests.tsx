import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { Card } from './Card';

describe('Card Component', () => {
  it('should render the card and be visible', () => {
    render(<Card title="Card Title" content="This is the card content" />);
    const title = screen.getByText('Card Title');
    const content = screen.getByText('This is the card content');
    expect(title).toBeInTheDocument();
    expect(title).toBeVisible();
    expect(content).toBeInTheDocument();
    expect(content).toBeVisible();
  });

  it('should change style when disabled', () => {
    render(
      <Card title="Disabled Card" content="Disabled content" disabled={true} />
    );
    const title = screen.getByTestId('card');
    const card = title.closest('div');
    expect(card).toHaveStyle({ cursor: 'not-allowed' });
    expect(card).toHaveStyle({ opacity: '0.6' });
  });

  it('should render with an image', () => {
    render(
      <Card title="Card with Image" imageSrc="test.jpg" imageAlt="Test image" />
    );
    const image = screen.getByAltText('Test image');
    expect(image).toBeInTheDocument();
  });

  it('should render footer when provided', () => {
    render(<Card title="Card" footer={<div>Footer Content</div>} />);
    const footer = screen.getByText('Footer Content');
    expect(footer).toBeInTheDocument();
  });
});
