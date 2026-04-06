import { Cart } from "./components/Cart";
import Header from "./components/Header";
import Meals from "./components/Meals";
import Checkout from "./components/Checkout";
import { CartContextProvider } from "./utils/context/CartContext";
import { UserProgressProvider } from "./utils/context/UserProgressContext";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
export default function App() {
    return (
        <>
            <ToastContainer />
            <UserProgressProvider>
                <CartContextProvider>
                    <Header key="header" />
                    <main>
                        <Meals key="meals" />
                        <Cart key="cart-modal" />
                        <Checkout key="checkout-modal" />
                    </main>
                </CartContextProvider>
            </UserProgressProvider>
        </>


    );
}