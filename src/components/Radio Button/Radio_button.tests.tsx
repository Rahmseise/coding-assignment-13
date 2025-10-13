import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { RadioButton } from './Radio_button';

describe('RadioButton Component', () => {
  it('renders the radio button with label', () => {
    render(<RadioButton name="test" value="val1" label="Test Option" />);
    const radio = screen.getByRole('radio');
    expect(radio).toBeInTheDocument();
    expect(screen.getByText('Test Option')).toBeInTheDocument();
  });

  it('applies disabled styles', () => {
    render(<RadioButton name="test" value="val2" label="Disabled" disabled />);
    const radio = screen.getByRole('radio');
    expect(radio).toBeDisabled();
  });

  it('triggers onChange when clicked', () => {
    const handleChange = vi.fn();
    render(
      <RadioButton
        name="test"
        value="val3"
        label="Clickable"
        onChange={handleChange}
      />
    );
    const radio = screen.getByRole('radio');
    fireEvent.click(radio);
    expect(handleChange).toHaveBeenCalledWith('val3');
  });
});
