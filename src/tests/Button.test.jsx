import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Button from '../utils/commonComponents/Button';

describe('Button', () => {
  it('renders with correct text and class', () => {
    render(<Button className="foo">Click Me</Button>);
    const btn = screen.getByRole('button', { name: 'Click Me' });
    expect(btn).toBeInTheDocument();
    expect(btn).toHaveClass('button foo'); // default .button class
  });

  it('applies textOnly style and handles clicks', () => {
    const onClick = vi.fn();
    render(<Button textOnly onClick={onClick}>Press</Button>);
    const btn = screen.getByRole('button', { name: 'Press' });
    expect(btn).toHaveClass('text-button');
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalled();
  });
});
