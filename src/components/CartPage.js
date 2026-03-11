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

    useEffect(() => {
        initializeCart(cartData);
    }, [cartData, initializeCart]);

    const data = cart || cartData;

    return (
        <div className="flex flex-col min-h-[calc(100vh-140px)] relative pb-20">
            <StepIndicator currentStep={1} />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-6">
                <div className="lg:col-span-7 xl:col-span-8">
                    <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 shadow-sm">
                        <h1 className="text-2xl font-bold text-gray-900 mb-1">Your Cart</h1>
                        <p className="text-sm text-gray-500 mb-8">
                            {data.cartItems.length} item{data.cartItems.length !== 1 ? "s" : ""} in
                            your cart
                        </p>

                        <div className="flex flex-col gap-2">
                            {data.cartItems.map((item) => (
                                <CartItem key={item.product_id} item={item} />
                            ))}
                        </div>
                    </div>
                </div>
                
                <div className="lg:col-span-5 xl:col-span-4">
                    <div className="sticky top-24">
                        <OrderSummary />
                    </div>
                </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40">
                <div className="max-w-5xl mx-auto w-full flex justify-end gap-3 px-4 sm:px-0">
                    <button
                        type="button"
                        onClick={() => router.push("/")}
                        className="px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                    >
                        Back
                    </button>
                    <button
                        type="button"
                        onClick={() => router.push("/checkout")}
                        className="bg-[#0b8457] hover:bg-[#096b46] text-white font-medium px-8 py-2.5 rounded-lg transition-colors shadow-sm"
                    >
                        Proceed to Checkout
                    </button>
                </div>
            </div>
        </div>
    );
}
