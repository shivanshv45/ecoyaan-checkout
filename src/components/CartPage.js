"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCheckout } from "@/context/CheckoutContext";
import CartItem from "@/components/CartItem";
import OrderSummary from "@/components/OrderSummary";
import StepIndicator from "@/components/StepIndicator";

export default function CartPage({ cartData }) {
    const { cart, initializeCart } = useCheckout();
    const router = useRouter();

    // set initial data into global state
    useEffect(() => {
        initializeCart(cartData);
    }, [cartData, initializeCart]);

    const data = cart || cartData;

    return (
        <>
            <StepIndicator currentStep={1} />
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6">
                <h1 className="text-xl font-bold text-gray-800 mb-1">Your Cart</h1>
                <p className="text-sm text-gray-400 mb-4">
                    {data.cartItems.length} item{data.cartItems.length > 1 ? "s" : ""} in
                    your cart
                </p>

                <div className="mb-6">
                    {data.cartItems.map((item) => (
                        <CartItem key={item.product_id} item={item} />
                    ))}
                </div>

                <OrderSummary />

                <button
                    onClick={() => router.push("/checkout")}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 rounded-lg transition-colors mt-5 cursor-pointer"
                >
                    Proceed to Checkout
                </button>
            </div>
        </>
    );
}
