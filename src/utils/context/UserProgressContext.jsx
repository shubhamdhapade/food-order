import {createContext, useRef, useState} from 'react';
const UserProgressContext = createContext({
    progress: '', //cart, checkout
    showCart: () => {},
    showCheckout: () => {},
    hideCart: () => {},
    hideCheckout: () => {},
    // modal: null
});
export function UserProgressProvider({children}){
    const [progress, setProgress] = useState('');
    //const modal = useRef();
    function showCart(){
        setProgress('cart');
        //modal.current.showModal();

    }
    function showCheckout(){
        setProgress('checkout');
        //modal.current.showModal();
    }
    function hideCart(){
        setProgress('');
        // modal.current.close();
    }
    function hideCheckout(){
        setProgress('');
        // modal.current.close();
    }
    const contextValue = {
        progress: progress,
        showCart,
        showCheckout,
        hideCart,
        hideCheckout,
        // modal
    };
    return (
        <UserProgressContext.Provider value={contextValue}>
            {children}
        </UserProgressContext.Provider>
    );

}
export default UserProgressContext;