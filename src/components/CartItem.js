"use client";

import Image from "next/image";

export default function CartItem({ item }) {
    return (
        <div className="flex gap-4 py-4 border-b border-gray-100 last:border-0">
            {item.image && item.image.trim() !== "" && (
                <div className="w-20 h-20 rounded bg-gray-50 flex-shrink-0 flex items-center justify-center overflow-hidden border border-gray-100 relative">
                    <Image
                        src={item.image}
                        alt={item.product_name}
                        fill
                        className="object-cover"
                        unoptimized
                    />
                </div>
            )}
            <div className="flex-1 min-w-0 flex flex-col justify-center">
                <h3 className="font-medium text-gray-900 text-sm sm:text-base pr-4">
                    {item.product_name}
                </h3>
                <p className="text-gray-500 text-sm mt-1">Qty: {item.quantity}</p>
            </div>
            <div className="text-right flex-shrink-0 flex flex-col justify-center">
                <p className="font-semibold text-gray-900">
                    ₹{item.product_price * item.quantity}
                </p>
                {item.quantity > 1 && (
                    <p className="text-xs text-gray-400 mt-1">₹{item.product_price} each</p>
                )}
            </div>
        </div>
    );
}
