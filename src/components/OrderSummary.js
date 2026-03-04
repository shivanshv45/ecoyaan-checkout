"use client";

import { useCheckout } from "@/context/CheckoutContext";

export default function OrderSummary() {
    const { cart, subtotal, total } = useCheckout();

    if (!cart) return null;

    return (
        <div className="bg-gray-50 rounded-xl p-5 space-y-3">
            <h3 className="font-semibold text-gray-700 mb-3">Order Summary</h3>
            <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
                <span>Shipping</span>
                <span>₹{cart.shipping_fee}</span>
            </div>
            {cart.discount_applied > 0 && (
                <div className="flex justify-between text-sm text-green-600">
                    <span>Discount</span>
                    <span>-₹{cart.discount_applied}</span>
                </div>
            )}
            <div className="border-t border-gray-200 pt-3 flex justify-between font-semibold text-gray-800">
                <span>Total</span>
                <span>₹{total}</span>
            </div>
        </div>
    );
}
