import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { Label } from './Label';

describe('Label Component', () => {
  it('renders the label text', () => {
    render(<Label text="Label" />);
    expect(screen.getByText('Label')).toBeInTheDocument();
  });

  it('applies disabled styles', () => {
    render(<Label text="Disabled Label" disabled />);
    const label = screen.getByText('Disabled Label');
    expect(label).toHaveStyle({ cursor: 'not-allowed' });
    expect(label).toHaveStyle({ opacity: '0.6' });
  });
});
