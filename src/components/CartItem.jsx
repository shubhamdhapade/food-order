import { currencyFormatter } from "../assets/formatting";
import { showToasterMessage } from "../utils/commonComponents/Toaster";
import CartContext from "../utils/context/CartContext";
import { useContext } from "react";
export default function CartItem({ item }) {
    const { addItem, removeItem } = useContext(CartContext);
    function handleAddItemToCart() {
        try {
            addItem(item);
        } catch (error) {
            showToasterMessage("Error adding item to cart", "error");
            console.error("Error adding item to cart:", error);
        }
    }
    function handleRemoveItemFromCart() {
        try {
            removeItem(item?.id);
        } catch (error) {
            showToasterMessage("Error removing item from cart", "error");
            console.error("Error removing item from cart:", error);
        }
    }
    return (
        <li
            className="flex justify-between items-center my-2"
        // className="cart-item"
        >
            <p className="m-0">
                {item?.name} - {item?.quantity} x {currencyFormatter.format(item?.price)}
            </p>
            <p
                className="flex gap-4 items-center"
                // className="cart-item-actions"
            >
                <button onClick={handleRemoveItemFromCart}
                    className="cursor-pointer text-base w-6 h-6 rounded-full border-none bg-[#ffc404] text-[#312c1d] flex items-center justify-center hover:bg-[#1d1a16] hover:text-[#ffab04] active:bg-[#1d1a16] active:text-[#ffab04]"
                >
                    -
                </button>
                {item?.quantity}
                <button onClick={handleAddItemToCart}
                    className="cursor-pointer text-base w-6 h-6 rounded-full border-none bg-[#ffc404] text-[#312c1d] flex items-center justify-center hover:bg-[#1d1a16] hover:text-[#ffab04] active:bg-[#1d1a16] active:text-[#ffab04]"
                >
                    +
                </button>
            </p>
        </li>
    );
}