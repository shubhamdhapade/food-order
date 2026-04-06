import { useMemo, useActionState, useContext, useEffect } from "react";
import CartContext from "../utils/context/CartContext";
import UserProgressContext from "../utils/context/UserProgressContext";
import Modal from "../utils/commonComponents/Modal";
import { currencyFormatter } from "../assets/formatting";
import Button from "../utils/commonComponents/Button";
import Input from "../utils/commonComponents/Input";
import Submit from "../utils/commonComponents/Submit";
import { showToasterMessage } from "../utils/commonComponents/Toaster";
import useHttp from "../hooks/useHttp";
export default function Checkout() {
    const requestConfig = useMemo(() => ({
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        }
    }), []);
    const { items, clearCart } = useContext(CartContext);
    const { progress, hideCheckout } = useContext(UserProgressContext);
    const cartTotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
    const { data: serviceResponse, error: serviceError, isLoading, sendRequest } = useHttp('http://localhost:3000/orders', requestConfig);
    async function handleCheckoutSubmit(prevFormData, formData) {
        const customerData = Object.fromEntries(formData.entries());
        let errors = {};
        if (!customerData.firstName) {
            errors.firstName = "First name is required";
        } else if (customerData.firstName.length < 3) {
            errors.firstName = "First name must be at least 3 characters long";
        }
        if (!customerData.lastName) {
            errors.lastName = "Last name is required";
        } else if (customerData.lastName.length < 3) {
            errors.lastName = "Last name must be at least 3 characters long";
        }
        if (!customerData.email) {
            errors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(customerData.email)) {
            errors.email = "Email is invalid";
        }
        if (!customerData.street) {
            errors.street = "Street is required";
        } else if (customerData.street.length < 5) {
            errors.street = "Street must be at least 5 characters long";
        }
        if (!customerData.city) {
            errors.city = "City is required";
        } else if (customerData.city.length < 3) {
            errors.city = "City must be at least 3 characters long";
        }
        if (!customerData.postalCode) {
            errors.postalCode = "Postal code is required";
        } else if (customerData.postalCode.length !== 6) {
            errors.postalCode = "Postal code must be exactly 6 characters long";
        }
        if (Object.keys(errors).length > 0) {
            return {
                data: customerData,
                message: "Please correct the above errors.",
                errors
            }
        }
        try {
            let customerInformation = {
                ...customerData,
                name: `${customerData.firstName} ${customerData.lastName}`,
                'postal-code': customerData.postalCode
            };
            let payload = {
                order: {
                    items,
                    customer: customerInformation
                }
            };
            const response = await sendRequest(payload);
        } catch (error) {
            showToasterMessage("Failed to place order. Please try again later.", "error");
            return {
                data: customerData,
                message: "Failed to place order. Please try again later."
            }
        }
    }
    useEffect(() => {
        if(serviceResponse){
            showToasterMessage("Order placed successfully!", "success");
            setTimeout(() => {
                hideCheckout();
                clearCart();
            }, 50000);
        }
    }, [serviceResponse]);
    const [checkoutDataState, checkoutDataSubmit] = useActionState(handleCheckoutSubmit, {
        errors: null
    });
    return (
        <Modal
            open={progress === 'checkout'}
            onReset={hideCheckout}
            cssClass="checkout"
        >
            <h2 
                className="text-2xl font-bold mb-4 justify-center flex items-center gap-2 border-b border-solid border-[#ccc] pb-2"
            >
                Checkout
            </h2>
            <p>
                Total Amount: {currencyFormatter.format(cartTotal)}
            </p>
            <form action={checkoutDataSubmit}>
                {!serviceResponse && (
                    <>
                        <div className="flex justify-start gap-4">
                            <Input
                                id="firstName"
                                label="First Name"
                                type="text"
                                placeholder="Enter your first name"
                                defaultValue={checkoutDataState?.data?.firstName}
                                error={checkoutDataState?.errors?.firstName}
                                required
                            />
                            <Input
                                id="lastName"
                                label="Last Name"
                                type="text"
                                placeholder="Enter your last name"
                                defaultValue={checkoutDataState?.data?.lastName}
                                error={checkoutDataState?.errors?.lastName}
                                required
                            />
                        </div>
                        <Input
                            id="email"
                            label="Email"
                            type="email"
                            placeholder="Enter your email"
                            defaultValue={checkoutDataState?.data?.email}
                            error={checkoutDataState?.errors?.email}
                            required
                        />
                        <Input
                            id="street"
                            label="Street"
                            type="text"
                            placeholder="Enter your street"
                            defaultValue={checkoutDataState?.data?.street}
                            error={checkoutDataState?.errors?.street}
                            required
                        />
                        <div className="flex justify-start gap-4">
                            <Input
                                id="city"
                                label="City"
                                type="text"
                                placeholder="Enter your city"
                                defaultValue={checkoutDataState?.data?.city}
                                error={checkoutDataState?.errors?.city}
                                required
                            />
                            <Input
                                id="postalCode"
                                label="Postal Code"
                                type="text"
                                placeholder="Enter your postal code"
                                minLength={6}
                                maxLength={6}
                                defaultValue={checkoutDataState?.data?.postalCode}
                                error={checkoutDataState?.errors?.postalCode}
                                required
                            />
                        </div>
                    </>
                )}
                <div className="flex justify-end gap-4">
                    {isLoading && <p className="submit-message loading">Placing your order...</p>}
                    {serviceError && <p className="submit-message error">{serviceError}</p>}
                    {serviceResponse &&
                        <div>
                            <h2
                                className="text-green-500 justify-center text-center"
                            >Order Placed Successfully!</h2>
                            <p>Your order ID is: {serviceResponse.id}</p>
                            <p>We will get back to you with more details shortly via email within the next few minutes.</p>
                            <p>Thank you for your order!</p>

                        </div>
                    }
                    {!serviceResponse && (
                        <Submit>
                            Place Order
                        </Submit>
                    )}
                    <Button type="button" textOnly onClick={hideCheckout} disabled={isLoading}>
                        {!serviceResponse ? "Cancel" : "Close"}
                    </Button>
                </div>
            </form>
        </Modal>
    )
}