import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { HeroImage } from './Hero_image';

describe('HeroImage Component', () => {
  it('should render the hero image and be visible', () => {
    render(<HeroImage src="test.jpg" heading="Test Heading" />);
    const image = screen.getByRole('img');
    expect(image).toBeInTheDocument();
    expect(image).toBeVisible();
  });

  it('should render heading and subheading', () => {
    render(<HeroImage src="test.jpg" heading="Main" subheading="Sub" />);
    expect(screen.getByText('Main')).toBeInTheDocument();
    expect(screen.getByText('Sub')).toBeInTheDocument();
  });

  it('should apply disabled styles', () => {
    render(<HeroImage src="test.jpg" heading="Disabled" disabled={true} />);
    const wrapper = screen.getByRole('img').parentElement;
    expect(wrapper).toHaveStyle({ opacity: '0.5' });
    expect(wrapper).toHaveStyle({ cursor: 'not-allowed' });
  });
});
