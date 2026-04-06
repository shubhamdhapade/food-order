import { currencyFormatter } from "../assets/formatting";
import Button from "../utils/commonComponents/Button";
import CartContext from "../utils/context/CartContext";
import { useContext } from "react";
import { showToasterMessage } from "../utils/commonComponents/Toaster";
export default function MealItem({ meal }) {
    const { items, addItem, removeItem } = useContext(CartContext);
    function handleAddItemToCart() {
        try {
            addItem(meal);
        } catch (error) {
            showToasterMessage("Error adding item to cart", "error");
            console.error("Error adding item to cart:", error);
        }
    }
    function handleRemoveItemFromCart() {
        try {
            removeItem(meal.id);
        } catch (error) {
            showToasterMessage("Error removing item from cart", "error");
            console.error("Error removing item from cart:", error);
        }
    }

    const cartItem = items?.find((item) => item?.id === meal?.id);

    return (
        <li
            className="bg-[#1d1a16] rounded-2xl overflow-hidden text-center shadow-[0_1px_6px_rgba(0,0,0,0.3)]"
        // className="meal-item"
        >
            <article 
                className="h-full flex flex-col justify-between"
            >
                <img
                    className="w-full h-80 object-cover"
                    src={`http://localhost:3000/${meal?.image}`}
                    alt={meal?.name} />
                <div>
                    <h3
                        className="text-2xl font-bold my-3"
                    >
                        {meal?.name}
                    </h3>
                    <p
                        className="inline-block bg-[#312c1d] text-[#ffc404] text-[0.9rem] font-bold py-2 px-8 m-0 rounded-sm"
                        title={currencyFormatter.format(meal?.price)}
                        // className="meal-item-price" 
                        >
                        {currencyFormatter.format(meal?.price)}
                    </p>
                    <p
                        title={meal?.description}
                        className="m-4"
                        // className="meal-item-description"
                    >
                        {meal?.description}
                    </p>
                </div>
                <div
                    // className="meal-item-actions"
                    className="mb-4"
                    >
                    {
                        cartItem
                            ?
                            (<div className="flex gap-4 items-center justify-center">
                                <Button onClick={handleAddItemToCart}>
                                    +
                                </Button>
                                <h4>
                                    {cartItem.quantity}
                                </h4>
                                <Button onClick={handleRemoveItemFromCart}>
                                    -
                                </Button>
                            </div>)
                            :
                            <Button
                                onClick={() => handleAddItemToCart(meal)}
                            >
                                Add to Cart
                            </Button>
                    }
                </div>
            </article>
        </li>
    );
}