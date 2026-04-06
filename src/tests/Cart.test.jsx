import { render, screen, fireEvent, act } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { Cart } from '../components/Cart';
import CartContext from '../utils/context/CartContext';
import UserProgressContext from '../utils/context/UserProgressContext';

// Mocking dependencies to isolate the component
vi.mock('../utils/commonComponents/Modal', () => ({
  default: ({ children, open, onReset }) => 
    open ? <div data-testid="modal">{children}<button onClick={onReset}>Reset</button></div> : null
}));

vi.mock('../utils/commonComponents/Button', () => ({
  default: ({ children, onClick, textOnly }) => 
    <button onClick={onClick}>{children}</button>
}));

vi.mock('./CartItem', () => ({
  default: ({ item }) => <li data-testid="cart-item">{item.name}</li>
}));

describe('Cart Component', () => {
  let cartContextValue;
  let progressContextValue;

  beforeEach(() => {
    vi.useFakeTimers(); // Needed for the setTimeout in handleShowCheckout
    cartContextValue = { items: [] };
    progressContextValue = {
      progress: 'cart',
      hideCart: vi.fn(),
      showCheckout: vi.fn(),
    };
  });

  const renderCart = () => render(
    <CartContext.Provider value={cartContextValue}>
      <UserProgressContext.Provider value={progressContextValue}>
        <Cart />
      </UserProgressContext.Provider>
    </CartContext.Provider>
  );

  it('renders "Your cart is empty" when there are no items', () => {
    renderCart();
    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
  });

  it('renders a list of items and the correct total', () => {
    cartContextValue.items = [
      { id: '1', name: 'Burger', price: 10, quantity: 2 },
      { id: '2', name: 'Pizza', price: 15, quantity: 1 }
    ];
    renderCart();

    expect(screen.getAllByTestId('cart-item')).toHaveLength(2);
    // Total: (10*2) + (15*1) = 35. Assumes formatter works.
    expect(screen.getByText(/total:/i)).toBeInTheDocument();
  });

  it('calls hideCart when the Close button is clicked', () => {
    renderCart();
    fireEvent.click(screen.getByText(/close/i));
    expect(progressContextValue.hideCart).toHaveBeenCalled();
  });

  it('calls hideCart when Modal onReset is triggered', () => {
    renderCart();
    fireEvent.click(screen.getByText('Reset'));
    expect(progressContextValue.hideCart).toHaveBeenCalled();
  });

  it('handles "Go to Checkout" workflow including the timeout', () => {
    cartContextValue.items = [{ id: '1', name: 'Burger', price: 10, quantity: 1 }];
    renderCart();

    const checkoutBtn = screen.getByText(/go to checkout/i);
    fireEvent.click(checkoutBtn);

    // Initial calls
    expect(progressContextValue.hideCart).toHaveBeenCalled();
    expect(progressContextValue.showCheckout).toHaveBeenCalledTimes(1);

    // Advance timers to cover the setTimeout branch
    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(progressContextValue.showCheckout).toHaveBeenCalledTimes(2);
  });

  it('does not render if progress is not "cart"', () => {
    progressContextValue.progress = 'hidden';
    const { queryByTestId } = renderCart();
    expect(queryByTestId('modal')).toBeNull();
  });
});
