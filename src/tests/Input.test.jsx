import { render, screen } from '@testing-library/react';
import { it, describe, expect } from 'vitest';
import Input from '../utils/commonComponents/Input';

describe('Input', () => {
  it('renders text input with label', () => {
    render(<Input id="name" label="Name" type="text" />);
    const input = screen.getByLabelText('Name');
    expect(input).toBeInTheDocument();
    expect(input.tagName).toBe('INPUT');
  });

  it('renders textarea when type="textarea"', () => {
    render(<Input id="bio" label="Bio" type="textarea" />);
    expect(screen.getByLabelText('Bio')).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('shows error message when error prop is passed', () => {
    render(<Input id="email" label="Email" type="email" error="Invalid" />);
    expect(screen.getByText('Invalid')).toHaveClass('error');
  });
});
