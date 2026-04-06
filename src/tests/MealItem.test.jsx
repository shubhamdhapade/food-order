import { render, screen, fireEvent } from '@testing-library/react';
import { it, expect, vi } from 'vitest';
import MealItem from '../components/MealItem';
import CartContext from '../utils/context/CartContext';

it('renders meal details and triggers addItem', () => {
  const meal = {
    id: 'm1',
    name: 'Sushi',
    price: '22.99',
    description: 'Finest fish and veggies',
    image: 'sushi.jpg'
  };

  const mockAddItem = vi.fn();

  render(
    <CartContext.Provider value={{ addItem: mockAddItem }}>
      <MealItem meal={meal} />
    </CartContext.Provider>
  );

  expect(screen.getByText('Sushi')).toBeInTheDocument();
  expect(screen.getByText(/₹22.99/)).toBeInTheDocument();
  
  fireEvent.click(screen.getByText('Add to Cart'));
  expect(mockAddItem).toHaveBeenCalledWith(meal);
});
