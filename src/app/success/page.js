"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCheckout } from "@/context/CheckoutContext";

export default function SuccessPage() {
    const { initializeCart } = useCheckout();

    useEffect(() => {
        // Clear the cart purely for visual effect when hitting success page
        initializeCart(null);
    }, [initializeCart]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 max-w-lg mx-auto">
            <div className="w-24 h-24 bg-[#f2fdf7] rounded-full flex items-center justify-center mb-8 border border-[#0b8457]/20 shadow-sm relative">
                <div className="absolute inset-0 rounded-full animate-ping bg-[#0b8457]/10" />
                <svg
                    className="w-12 h-12 text-[#0b8457]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                    />
                </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight">
                Order Successful!
            </h1>
            <p className="text-gray-600 mb-8 max-w-md text-base leading-relaxed">
                Thank you for shopping sustainably with Ecoyaan. Your order has been
                placed and will be shipped soon. Please check your email for a confirmation receipt.
            </p>
            <div className="flex gap-4">
                <Link
                    href="/"
                    className="bg-[#0b8457] hover:bg-[#096b46] text-white font-medium px-8 py-3 rounded-lg transition-colors shadow-sm"
                >
                    Go Back to Shop
                </Link>
            </div>
        </div>
    );
}
