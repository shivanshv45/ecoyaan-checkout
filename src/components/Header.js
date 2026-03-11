"use client";

import Link from "next/link";
import { useCheckout } from "@/context/CheckoutContext";

export default function Header() {
    const { cart } = useCheckout();
    const cartItemCount = cart?.cartItems?.length || 0;

    return (
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 transition-all">
            <div className="max-w-5xl mx-auto px-4 h-16 sm:h-20 flex items-center justify-between gap-4">
                {/* Logo Section */}
                <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0b8457] to-[#1fd998] flex items-center justify-center text-white shadow-md shadow-[#0b8457]/20 group-hover:scale-105 transition-transform duration-300">
                        <svg className="w-4 h-4 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
                        </svg>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl sm:text-[22px] font-bold text-gray-900 leading-none tracking-tight">
                            Ecoyaan
                        </span>
                        <span className="text-[10px] sm:text-[11px] text-[#0b8457] font-medium tracking-wide mt-0.5">
                            Sustainability made easy
                        </span>
                    </div>
                </Link>


                {/* Actions */}
                <div className="flex items-center gap-3 sm:gap-5 flex-shrink-0">
                    <button className="text-gray-400 hover:text-gray-900 transition-colors hidden sm:block p-1">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </button>
                    
                    <button className="text-gray-400 hover:text-gray-900 transition-colors hidden sm:block p-1">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    </button>

                    <div className="w-px h-5 bg-gray-200 hidden sm:block mx-2"></div>

                    <Link href="/" className="flex items-center gap-2 group p-1">
                        <div className="relative text-gray-600 group-hover:text-[#0b8457] transition-colors">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                            {cartItemCount > 0 && (
                                <span className="absolute -top-1 -right-1.5 bg-[#0b8457] text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                                    {cartItemCount}
                                </span>
                            )}
                        </div>
                    </Link>
                </div>
            </div>
        </header>
    );
}
