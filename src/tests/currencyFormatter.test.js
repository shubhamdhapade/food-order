import { it, expect } from 'vitest';
import { currencyFormatter } from '../assets/formatting';

it('formats number as INR currency', () => {
  const formatted = currencyFormatter.format(4500.5);
  // Should include the currency symbol and two decimals
  expect(formatted).toMatch(/₹\s?4,500\.50/);
});
