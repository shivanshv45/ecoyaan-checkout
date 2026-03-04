"use client";

import { createContext, useContext, useState, useCallback } from "react";

const CheckoutContext = createContext();

export function CheckoutProvider({ children }) {
    const [cart, setCart] = useState(null);
    const [address, setAddress] = useState(null);

    // set initial cart data from server
    const initializeCart = useCallback((data) => {
        setCart((prev) => prev || data);
    }, []);

    const subtotal = cart
        ? cart.cartItems.reduce(
            (sum, item) => sum + item.product_price * item.quantity,
            0
        )
        : 0;
    const total = cart ? subtotal + cart.shipping_fee - cart.discount_applied : 0;

    return (
        <CheckoutContext.Provider
            value={{ cart, initializeCart, address, setAddress, subtotal, total }}
        >
            {children}
        </CheckoutContext.Provider>
    );
}

export function useCheckout() {
    const ctx = useContext(CheckoutContext);
    if (!ctx) throw new Error("useCheckout must be used within CheckoutProvider");
    return ctx;
}
