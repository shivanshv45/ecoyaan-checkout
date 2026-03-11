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
        setTimeout(() => {
            router.push("/success");
        }, 1500);
    }

    return (
        <div className="flex flex-col min-h-[calc(100vh-140px)] relative pb-20">
            <StepIndicator currentStep={3} />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-6 flex-grow">
                <div className="lg:col-span-7 xl:col-span-8 space-y-6">
                    <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 shadow-sm">
                        <h2 className="font-semibold text-gray-900 mb-4 text-lg">Delivering to</h2>
                        <div className="text-sm text-gray-700 space-y-1.5 p-5 bg-[#fafafa] border border-gray-100 rounded-lg">
                            <p className="font-semibold text-gray-900 text-base">{address.fullName}</p>
                            <p>{address.email}</p>
                            <p>{address.phone}</p>
                            <p className="mt-2 text-gray-600">
                                {address.city}, {address.state} - {address.pinCode}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-5 xl:col-span-4">
                    <div className="sticky top-24 space-y-6">
                        <OrderSummary showItems={true} />
                    </div>
                </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40">
                <div className="max-w-5xl mx-auto w-full flex justify-end gap-3 px-4 sm:px-0">
                    <button
                        type="button"
                        onClick={() => router.push("/checkout")}
                        disabled={processing}
                        className="px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Back
                    </button>
                    <button
                        onClick={handlePay}
                        disabled={processing}
                        className={`font-medium px-8 py-2.5 rounded-lg transition-colors shadow-sm text-white
                            ${processing
                                ? "bg-[#0b8457]/80 cursor-not-allowed"
                                : "bg-[#0b8457] hover:bg-[#096b46]"
                            }
                        `}
                    >
                        {processing ? (
                            <span className="flex items-center justify-center gap-2">
                                <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                                Processing...
                            </span>
                        ) : (
                            `Proceed to Pay`
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
