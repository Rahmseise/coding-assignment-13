import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { Text } from './Text';

describe('Text Component', () => {
  it('renders text content', () => {
    render(<Text>Sample Text</Text>);
    expect(screen.getByText('something funny')).toBeInTheDocument();
  });

  it('applies disabled styles', () => {
    render(<Text disabled>Disabled Text</Text>);
    const text = screen.getByText('something funny');
    expect(text).toHaveStyle({ opacity: '0.6' });
    expect(text).toHaveStyle({ color: '#999' });
  });
});
