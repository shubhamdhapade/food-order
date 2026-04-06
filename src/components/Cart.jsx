import Modal from "../utils/commonComponents/Modal";
import CartContext from "../utils/context/CartContext";
import UserProgressContext from "../utils/context/UserProgressContext";
import { useContext } from "react";
import { currencyFormatter } from "../assets/formatting";
import Button from "../utils/commonComponents/Button";
import CartItem from "./CartItem";
export function Cart(){
    const  { items } = useContext(CartContext);
    const { progress, hideCart, showCheckout } = useContext(UserProgressContext);
    const cartTotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
    function handleShowCheckout(){
        hideCart();
        setTimeout(() => {
            console.log('Showing checkout modal');
            showCheckout();
        }, 1000);
        showCheckout();
    }
    return(
        <Modal
           open={progress === 'cart'}
           onReset={hideCart} 
        //    cssClass="cart"
           cssClass="my-4"
           >
            <h2 
                className="text-2xl font-bold mb-4 justify-center flex items-center gap-2 border-b border-solid border-[#ccc] pb-2"
            >
                Your Cart
            </h2>
            {items?.length > 0 ? (
                <ul
                    className="list-none my-2 p-0"
                >
                    {items?.map((item) => (
                        <CartItem key={`cart-item-list-${item?.id}`} item={item} />
                    ))}
                </ul>
            ) : (
                <p>Your cart is empty.</p>
            )}
            <p 
                className="flex justify-end my-8 text-[1.15rem] font-bold text-[#46443c]"
                // className="cart-total"
            >
                Total: {currencyFormatter.format(cartTotal)}
            </p>
            <p 
                className="flex justify-end gap-4"
                // className="modal-actions"
                >
                { 
                    items?.length > 0
                    &&
                    <Button onClick={handleShowCheckout}>
                     Go to Checkout
                    </Button>
                }
                <Button textOnly onClick={() => {hideCart();}}>
                    Close
                </Button>
            </p>
        </Modal>
    );
}