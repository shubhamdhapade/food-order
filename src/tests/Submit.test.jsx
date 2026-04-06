import { render, screen } from '@testing-library/react';
import { it, vi, describe, expect } from 'vitest';
import Submit from '../utils/commonComponents/Submit';

// Mock useFormStatus to simulate pending state
vi.mock('react-dom', async () => {
  const original = await vi.importActual('react-dom');
  return {
    ...original,
    useFormStatus: () => ({ pending: true }),
  };
});

it('shows "Submitting..." and is disabled when pending', () => {
  render(<Submit>Submit Order</Submit>);
  const btn = screen.getByRole('button', { name: 'Submitting...' });
  expect(btn).toBeDisabled();
});
