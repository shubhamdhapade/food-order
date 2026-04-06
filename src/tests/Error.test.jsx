import { render, screen } from '@testing-library/react';
import { it, expect } from 'vitest';
import Error from '../utils/commonComponents/Error';

it('displays title and message', () => {
  render(<Error title="Oops" message="Something went wrong" />);
  expect(screen.getByText('Oops')).toBeInTheDocument();
  expect(screen.getByText('Something went wrong')).toBeInTheDocument();
});
