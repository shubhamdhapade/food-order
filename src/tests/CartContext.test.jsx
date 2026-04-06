import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import CartContext, { CartContextProvider } from '../utils/context/CartContext';
import { useContext } from 'react';

function TestConsumer() {
  const { items, addItem, removeItem, clearCart } = useContext(CartContext);
  return (
    <div>
      <div data-testid="count">{items.length}-{items[0]?.quantity || 0}</div>
      <button onClick={() => addItem({id: 'm1', name:'Meal', price:5})}>Add</button>
      <button onClick={() => removeItem('m1')}>Remove</button>
      <button onClick={clearCart}>Clear</button>
    </div>
  );
}

describe('CartContext', () => {
  it('addItem increments item quantity', () => {
    render(<CartContextProvider><TestConsumer/></CartContextProvider>);
    const count = screen.getByTestId('count');
    expect(count.textContent).toBe('0-0');
    fireEvent.click(screen.getByText('Add'));
    expect(count.textContent).toBe('1-1');
    fireEvent.click(screen.getByText('Add'));
    expect(count.textContent).toBe('1-2');
  });

  it('removeItem decrements/removes item', () => {
    render(<CartContextProvider><TestConsumer/></CartContextProvider>);
    fireEvent.click(screen.getByText('Add'));
    fireEvent.click(screen.getByText('Add')); // quantity 2
    const count = screen.getByTestId('count');
    expect(count.textContent).toBe('1-2');
    fireEvent.click(screen.getByText('Remove'));
    expect(count.textContent).toBe('1-1');
    fireEvent.click(screen.getByText('Remove'));
    expect(count.textContent).toBe('0-0');
  });

  it('clearCart empties the cart', () => {
    render(<CartContextProvider><TestConsumer/></CartContextProvider>);
    fireEvent.click(screen.getByText('Add'));
    expect(screen.getByTestId('count').textContent).toContain('1-1');
    fireEvent.click(screen.getByText('Clear'));
    expect(screen.getByTestId('count').textContent).toBe('0-0');
  });
});
