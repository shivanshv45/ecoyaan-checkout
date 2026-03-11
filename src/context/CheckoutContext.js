"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";

const CheckoutContext = createContext();

export function CheckoutProvider({ children }) {
    const [cart, setCart] = useState(null);
    const [address, setAddress] = useState(null);
    const [savedAddresses, setSavedAddresses] = useState([]);

    useEffect(() => {
        if (typeof window !== "undefined") {
            const stored = localStorage.getItem("addresses");
            if (stored) {
                setSavedAddresses(JSON.parse(stored));
            }
            const selected = localStorage.getItem("selectedAddress");
            if (selected) {
                setAddress(JSON.parse(selected));
            }
        }
    }, []);

    const saveNewAddress = (newAddress) => {
        const updated = [...savedAddresses, newAddress];
        setSavedAddresses(updated);
        localStorage.setItem("addresses", JSON.stringify(updated));
        setAddress(newAddress);
        localStorage.setItem("selectedAddress", JSON.stringify(newAddress));
    };

    const updateSelectedAddress = (addr) => {
        setAddress(addr);
        localStorage.setItem("selectedAddress", JSON.stringify(addr));
    };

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
            value={{ cart, initializeCart, address, updateSelectedAddress, saveNewAddress, savedAddresses, subtotal, total }}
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
