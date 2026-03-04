"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCheckout } from "@/context/CheckoutContext";
import OrderSummary from "@/components/OrderSummary";
import StepIndicator from "@/components/StepIndicator";

export default function PaymentPage() {
    const { cart, address, total } = useCheckout();
    const router = useRouter();
    const [processing, setProcessing] = useState(false);

    if (!cart || !address) {
        router.push("/");
        return null;
    }

    function handlePay() {
        setProcessing(true);
        // fake network delay
        setTimeout(() => {
            router.push("/success");
        }, 1500);
    }

    return (
        <>
            <StepIndicator currentStep={3} />
            <div className="space-y-5">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6">
                    <h2 className="font-semibold text-gray-800 mb-3">Delivering to</h2>
                    <div className="text-sm text-gray-600 space-y-1">
                        <p className="font-medium text-gray-800">{address.fullName}</p>
                        <p>{address.email}</p>
                        <p>{address.phone}</p>
                        <p>
                            {address.city}, {address.state} - {address.pinCode}
                        </p>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6">
                    <h2 className="font-semibold text-gray-800 mb-3">Order Summary</h2>
                    {cart.cartItems.map((item) => (
                        <div
                            key={item.product_id}
                            className="flex justify-between text-sm py-2 border-b border-gray-50 last:border-0"
                        >
                            <span className="text-gray-600">
                                {item.product_name} × {item.quantity}
                            </span>
                            <span className="text-gray-800 font-medium">
                                ₹{item.product_price * item.quantity}
                            </span>
                        </div>
                    ))}
                    <div className="mt-3">
                        <OrderSummary />
                    </div>
                </div>

                <button
                    onClick={handlePay}
                    disabled={processing}
                    className={`w-full font-medium py-3.5 rounded-lg transition-all cursor-pointer text-white
            ${processing
                            ? "bg-emerald-400 cursor-not-allowed"
                            : "bg-emerald-600 hover:bg-emerald-700"
                        }
          `}
                >
                    {processing ? (
                        <span className="flex items-center justify-center gap-2">
                            <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                            Processing...
                        </span>
                    ) : (
                        `Pay Securely — ₹${total}`
                    )}
                </button>
            </div>
        </>
    );
}
