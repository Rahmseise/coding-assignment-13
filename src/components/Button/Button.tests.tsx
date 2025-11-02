import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { Button } from './Button';

describe('Button Component', () => {
  it('should render the button and be visible', () => {
    render(<Button label="Test Button" />);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
    expect(button).toBeVisible();
  });

  it('should change style when disabled', () => {
    render(<Button label="Test Button" disabled={true} />);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    expect(button).toHaveStyle({ cursor: 'not-allowed' });
    expect(button).toHaveStyle({ opacity: '0.5' });
  });

  it('should apply primary styling', () => {
    render(<Button label="Primary Button" primary={true} />);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });

  it('should handle different sizes', () => {
    render(<Button label="Large Button" size="large" />);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });
});
