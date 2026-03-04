"use client";

import Link from "next/link";

export default function SuccessPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                <svg
                    className="w-10 h-10 text-emerald-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M5 13l4 4L19 7"
                    />
                </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
                Order Successful!
            </h1>
            <p className="text-gray-500 mb-6 max-w-sm">
                Thank you for shopping sustainably with Ecoyaan. Your order has been
                placed and will be shipped soon.
            </p>
            <Link
                href="/"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-6 py-2.5 rounded-lg transition-colors"
            >
                Back to Shop
            </Link>
        </div>
    );
}
