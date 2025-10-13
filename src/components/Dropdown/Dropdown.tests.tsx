import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { Dropdown } from './Dropdown';

const sampleOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
];

describe('Dropdown Component', () => {
  it('should render the dropdown and be visible', () => {
    render(<Dropdown options={sampleOptions} placeholder="Select an option" />);
    const dropdown = screen.getByRole('combobox');
    expect(dropdown).toBeInTheDocument();
    expect(dropdown).toBeVisible();
  });

  it('should change style when disabled', () => {
    render(<Dropdown options={sampleOptions} disabled={true} />);
    const dropdown = screen.getByRole('combobox');
    expect(dropdown).toBeDisabled();
    expect(dropdown).toHaveStyle({ cursor: 'not-allowed' });
    expect(dropdown).toHaveStyle({ opacity: '0.5' });
  });

  it('should render all options', () => {
    render(<Dropdown options={sampleOptions} />);
    const option1 = screen.getByText('Option 1');
    const option2 = screen.getByText('Option 2');
    const option3 = screen.getByText('Option 3');
    expect(option1).toBeInTheDocument();
    expect(option2).toBeInTheDocument();
    expect(option3).toBeInTheDocument();
  });

  it('should display placeholder', () => {
    render(<Dropdown options={sampleOptions} placeholder="Choose one" />);
    const placeholder = screen.getByText('Choose one');
    expect(placeholder).toBeInTheDocument();
  });
});
