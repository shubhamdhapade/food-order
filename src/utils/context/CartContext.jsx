import { createContext, useReducer } from "react";
const CartContext = createContext({
    items: [],
    addItem: (item) => { },
    removeItem: (id) => { },
    clearCart: () => { },
});
function cartReducer(state, action) {
    switch (action.type) {
        case 'ADD_ITEM': {
            const existingItemIndex = state?.items?.findIndex(
                (item) => item?.id === action.item?.id
            );
            const updatedItems = [...state?.items];
            if (existingItemIndex > -1) {
                const item = {
                    ...updatedItems[existingItemIndex],
                    quantity: updatedItems[existingItemIndex].quantity + 1
                };
                updatedItems[existingItemIndex] = item;
            } else {
                updatedItems.push({ ...action.item, quantity: 1 });
            }
            return { ...state, items: updatedItems };
        }
        case 'REMOVE_ITEM': {
            const existingCartItemIndex = state?.items?.findIndex(
                (item) => item?.id === action.id
            );
            const existingCartItem = state?.items?.[existingCartItemIndex];
            const updatedItems = [...state?.items];
            if (existingCartItem?.quantity === 1) {
                updatedItems.splice(existingCartItemIndex, 1);
            } else {
                updatedItems[existingCartItemIndex] = { 
                    ...existingCartItem, 
                    quantity: existingCartItem.quantity - 1 
                };
            }
            return { ...state, items: updatedItems };
        }
        case 'CLEAR_CART': {
            return { ...state, items: [] };
        }
        default:
            return state;
    }
}
export function CartContextProvider({ children }) {
    const [cart, dispatchCartActio] = useReducer(cartReducer, {
        items: []
    });
    function addItemToCart(item) {
        dispatchCartActio({ type: 'ADD_ITEM', item });
    }
    function removeItemFromCart(id) {
        dispatchCartActio({ type: 'REMOVE_ITEM', id });
    }
    function clearCart() {
        dispatchCartActio({ type: 'CLEAR_CART' });
    }
    const contextValue = {
        items: cart.items,
        addItem: addItemToCart,
        removeItem: removeItemFromCart,
        clearCart: clearCart,
    };
    return (
        <CartContext.Provider 
            value={contextValue}>
                {children}
        </CartContext.Provider>
    );

}
export default CartContext;
