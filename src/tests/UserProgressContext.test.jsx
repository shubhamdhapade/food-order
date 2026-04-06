import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import UserProgressContext, { UserProgressProvider } from '../utils/context/UserProgressContext';
import { useContext } from 'react';

function TestConsumer() {
  const { progress, showCart, showCheckout, hideCart, hideCheckout } = useContext(UserProgressContext);
  return (
    <div>
      <div data-testid="progress">{progress}</div>
      <button onClick={showCart}>Show Cart</button>
      <button onClick={showCheckout}>Show Checkout</button>
      <button onClick={hideCart}>Hide Cart</button>
      <button onClick={hideCheckout}>Hide Checkout</button>
    </div>
  );
}

it('manages progress state correctly', () => {
  render(<UserProgressProvider><TestConsumer/></UserProgressProvider>);
  const prog = screen.getByTestId('progress');
  expect(prog.textContent).toBe(''); // initial
  fireEvent.click(screen.getByText('Show Cart'));
  expect(prog.textContent).toBe('cart');
  fireEvent.click(screen.getByText('Show Checkout'));
  expect(prog.textContent).toBe('checkout');
  fireEvent.click(screen.getByText('Hide Cart'));
  expect(prog.textContent).toBe(''); // hideCart resets the progress regardless of current state
  fireEvent.click(screen.getByText('Hide Checkout'));
  expect(prog.textContent).toBe('');
});
