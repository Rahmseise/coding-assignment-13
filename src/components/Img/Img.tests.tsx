import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { Img } from './Img';

describe('Img Component', () => {
  it('renders the image and is visible', () => {
    render(<Img src="test.jpg" alt="Test Image" />);
    const image = screen.getByRole('img');
    expect(image).toBeInTheDocument();
    expect(image).toBeVisible();
  });

  it('applies disabled styles', () => {
    render(<Img src="test.jpg" alt="Disabled" disabled />);
    const image = screen.getByRole('img');
    expect(image).toHaveStyle({ opacity: '0.5' });
    expect(image).toHaveStyle({ cursor: 'not-allowed' });
  });

  it('calls onClick when clicked (if not disabled)', () => {
    const handleClick = vi.fn();
    render(<Img src="test.jpg" alt="Clickable" onClick={handleClick} />);
    const image = screen.getByRole('img');
    fireEvent.click(image);
    expect(handleClick).toHaveBeenCalled();
  });
});
