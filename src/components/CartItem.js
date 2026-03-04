"use client";

import Image from "next/image";

export default function CartItem({ item }) {
    return (
        <div className="flex gap-4 py-4 border-b border-gray-100 last:border-0">
            <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
                <Image
                    src={item.image}
                    alt={item.product_name}
                    width={80}
                    height={80}
                    className="object-cover w-full h-full"
                />
            </div>
            <div className="flex-1 min-w-0">
                <h3 className="font-medium text-gray-800 text-sm sm:text-base truncate">
                    {item.product_name}
                </h3>
                <p className="text-gray-400 text-sm mt-1">Qty: {item.quantity}</p>
            </div>
            <div className="text-right flex-shrink-0">
                <p className="font-semibold text-gray-800">
                    ₹{item.product_price * item.quantity}
                </p>
                {item.quantity > 1 && (
                    <p className="text-xs text-gray-400">₹{item.product_price} each</p>
                )}
            </div>
        </div>
    );
}
