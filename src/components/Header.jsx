import logo from "../assets/images/logo.jpg";
import Button from "../utils/commonComponents/Button";
import CartContext from "../utils/context/CartContext";
import UserProgressContext from "../utils/context/UserProgressContext";
import { useContext } from "react";
export default function Header() {
    const { items } = useContext(CartContext);
    const {showCart} = useContext(UserProgressContext);
    const cartItemCount = items.reduce((total, item) => total + item.quantity, 0);
    function handleShowCart() {        
        showCart();
    }
    return (
        <header
            // id="main-header"
            className="flex justify-between items-center py-12 px-[10%]"
        >
            <div
                // id="title"
                className="flex gap-4 items-center"
            >
                <img
                    src={logo}
                    alt="logo"
                    className="w-16 h-16 object-contain rounded-full border-2 border-[#ffc404]"
                />
                <h1
                    className="font-lato font-bold text-3xl m-0 text-[#ffc404] tracking-[0.2rem] uppercase"
                >
                    Shubh Veg Resturant
                </h1>
            </div>
            <nav>
                <Button
                    className="text-2xl font-lato"
                    textOnly
                    onClick={() => handleShowCart()}
                >
                    Cart  ({cartItemCount})
                </Button>
            </nav>
        </header>
    );
}