"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCheckout } from "@/context/CheckoutContext";

const initialForm = {
    fullName: "",
    email: "",
    phone: "",
    pinCode: "",
    city: "",
    state: "",
};

function validate(form) {
    const errors = {};

    if (!form.fullName.trim()) errors.fullName = "Name is required";
    if (!form.email.trim()) {
        errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        errors.email = "Enter a valid email";
    }
    if (!form.phone.trim()) {
        errors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(form.phone)) {
        errors.phone = "Must be 10 digits";
    }
    if (!form.pinCode.trim()) {
        errors.pinCode = "PIN code is required";
    } else if (!/^\d{6}$/.test(form.pinCode)) {
        errors.pinCode = "Must be 6 digits";
    }
    if (!form.city.trim()) errors.city = "City is required";
    if (!form.state.trim()) errors.state = "State is required";

    return errors;
}

export default function AddressForm() {
    const [form, setForm] = useState(initialForm);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const router = useRouter();
    const { savedAddresses, saveNewAddress, updateSelectedAddress } = useCheckout();

    const [showForm, setShowForm] = useState(!savedAddresses || savedAddresses.length === 0);
    const [selectedAddressIndex, setSelectedAddressIndex] = useState(
        savedAddresses && savedAddresses.length > 0 ? 0 : null
    );

    function handleChange(e) {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));

        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
        }
    }

    function handleBlur(e) {
        const { name } = e.target;
        setTouched((prev) => ({ ...prev, [name]: true }));

        const fieldErrors = validate(form);
        if (fieldErrors[name]) {
            setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }));
        }
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (showForm) {
            const validationErrors = validate(form);
            setErrors(validationErrors);

            const allTouched = {};
            Object.keys(form).forEach((key) => (allTouched[key] = true));
            setTouched(allTouched);

            if (Object.keys(validationErrors).length === 0) {
                saveNewAddress(form);
                router.push("/payment");
            }
        } else {
            if (selectedAddressIndex !== null && savedAddresses[selectedAddressIndex]) {
                updateSelectedAddress(savedAddresses[selectedAddressIndex]);
                router.push("/payment");
            }
        }
    }

    const fields = [
        { name: "fullName", label: "Full Name", type: "text" },
        { name: "email", label: "Email", type: "email" },
        { name: "phone", label: "Phone Number", type: "tel" },
        { name: "pinCode", label: "PIN Code", type: "text" },
        { name: "city", label: "City", type: "text" },
        { name: "state", label: "State", type: "text" },
    ];

    return (
        <form id="address-form" onSubmit={handleSubmit} className="space-y-4" noValidate>
            {!showForm && savedAddresses && savedAddresses.length > 0 && (
                <div className="space-y-4 mb-2">
                    {savedAddresses.map((addr, index) => (
                        <div
                            key={index}
                            onClick={() => setSelectedAddressIndex(index)}
                            className={`p-5 rounded-lg border cursor-pointer transition-all ${selectedAddressIndex === index ? "border-[#0b8457] bg-[#f2fdf7]" : "border-gray-200 hover:border-[#0b8457]"}`}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-semibold text-gray-900">{addr.fullName}</span>
                                {selectedAddressIndex === index && (
                                    <span className="text-white bg-[#0b8457] p-1 rounded-full">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                                        </svg>
                                    </span>
                                )}
                            </div>
                            <p className="text-sm text-gray-700">{addr.email} • {addr.phone}</p>
                            <p className="text-sm text-gray-600 mt-1">{addr.city}, {addr.state} - {addr.pinCode}</p>
                        </div>
                    ))}

                    <button
                        type="button"
                        onClick={() => {
                            setShowForm(true);
                            setSelectedAddressIndex(null);
                        }}
                        className="w-full py-4 border border-dashed border-gray-300 rounded-lg text-[#0b8457] font-medium hover:border-[#0b8457] hover:bg-gray-50 transition-colors mt-2"
                    >
                        + Add New Address
                    </button>
                </div>
            )}

            {showForm && (
                <div className="bg-[#fafafa] p-5 sm:p-6 rounded-lg border border-gray-150">
                    <div className="flex justify-between items-center mb-5">
                        <h2 className="text-lg font-semibold text-gray-900">New Address Information</h2>
                        {savedAddresses && savedAddresses.length > 0 && (
                            <button
                                type="button"
                                onClick={() => {
                                    setShowForm(false);
                                    if (savedAddresses.length > 0) {
                                        setSelectedAddressIndex(0);
                                    }
                                }}
                                className="text-sm text-gray-500 hover:text-[#0b8457] font-medium transition-colors"
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {fields.map((field) => (
                            <div key={field.name} className={field.name === "fullName" || field.name === "email" ? "sm:col-span-2" : ""}>
                                <label
                                    htmlFor={field.name}
                                    className="block text-sm font-medium text-gray-800 mb-1.5"
                                >
                                    {field.label}
                                </label>
                                <input
                                    id={field.name}
                                    name={field.name}
                                    type={field.type}
                                    value={form[field.name]}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    placeholder={field.placeholder}
                                    className={`w-full px-3.5 py-3 rounded border text-sm transition-colors outline-none shadow-sm
                                        ${touched[field.name] && errors[field.name]
                                            ? "border-red-400 focus:border-red-500 bg-red-50/10"
                                            : "border-gray-200 focus:border-[#0b8457] bg-white"
                                        }
                                    `}
                                />
                                {touched[field.name] && errors[field.name] && (
                                    <p className="text-sm text-red-500 mt-1.5">{errors[field.name]}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </form>
    );
}
