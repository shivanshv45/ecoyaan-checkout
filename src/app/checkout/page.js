"use client";

import { useRouter } from "next/navigation";
import { useCheckout } from "@/context/CheckoutContext";
import AddressForm from "@/components/AddressForm";
import OrderSummary from "@/components/OrderSummary";
import StepIndicator from "@/components/StepIndicator";

export default function CheckoutPage() {
    const { cart } = useCheckout();
    const router = useRouter();

    // bounce users back to start if they skip the cart
    if (!cart) {
        router.push("/");
        return null;
    }

    return (
        <>
            <StepIndicator currentStep={2} />
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6">
                <h1 className="text-xl font-bold text-gray-800 mb-1">
                    Shipping Address
                </h1>
                <p className="text-sm text-gray-400 mb-5">
                    Where should we deliver your order?
                </p>

                <AddressForm />

                <div className="mt-6">
                    <OrderSummary />
                </div>
            </div>
        </>
    );
}
