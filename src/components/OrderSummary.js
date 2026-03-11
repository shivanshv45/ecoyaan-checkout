"use client";

import { useCheckout } from "@/context/CheckoutContext";
import Image from "next/image";

export default function OrderSummary({ showItems = false }) {
    const { cart, subtotal, total } = useCheckout();

    if (!cart) return null;

    return (
        <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 shadow-sm flex flex-col gap-4">
            <h3 className="font-semibold text-gray-900 text-lg mb-1">Order Summary</h3>

            {showItems && cart.cartItems && (
                <div className="space-y-4 mb-2">
                    {cart.cartItems.map((item) => (
                        <div key={item.product_id} className="flex gap-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                            {item.image && item.image.trim() !== "" && (
                                <div className="w-16 h-16 rounded bg-gray-50 flex-shrink-0 flex items-center justify-center overflow-hidden border border-gray-100 relative">
                                    <Image
                                        src={item.image}
                                        alt={item.product_name}
                                        fill
                                        className="object-cover"
                                        unoptimized
                                    />
                                </div>
                            )}
                            <div className="flex-1 min-w-0 flex flex-col">
                                <h4 className="text-sm text-gray-800 pr-2 line-clamp-3 leading-snug">
                                    {item.product_name}
                                </h4>
                                <p className="text-sm text-gray-500 mt-auto pt-1">
                                    ₹{item.product_price} <span className="text-gray-400 mx-1">×</span> {item.quantity}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="space-y-2.5 pt-1">
                <div className="flex justify-between text-sm text-gray-700">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-700">
                    <span>Shipping</span>
                    <span>₹{cart.shipping_fee}</span>
                </div>
                {cart.discount_applied > 0 && (
                    <div className="flex justify-between text-sm text-[#0b8457]">
                        <span>Discount</span>
                        <span>-₹{cart.discount_applied}</span>
                    </div>
                )}
            </div>

            <div className="border-t border-gray-200 mt-2 pt-5 flex justify-between items-start text-gray-900">
                <div className="flex flex-col">
                    <span className="text-[17px] font-bold">You Pay</span>
                </div>
                <div className="flex flex-col text-right">
                    <span className="text-[17px] font-bold">₹{total}</span>
                    <span className="text-[11px] text-gray-500 font-medium mt-1">Including ₹11 in taxes</span>
                </div>
            </div>
        </div>
    );
}
