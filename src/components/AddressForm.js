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
    const { setAddress } = useCheckout();

    function handleChange(e) {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));

        // clear error on typing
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
        const validationErrors = validate(form);
        setErrors(validationErrors);

        // mark all touched
        const allTouched = {};
        Object.keys(form).forEach((key) => (allTouched[key] = true));
        setTouched(allTouched);

        if (Object.keys(validationErrors).length === 0) {
            setAddress(form);
            router.push("/payment");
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
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {fields.map((field) => (
                    <div key={field.name} className={field.name === "fullName" || field.name === "email" ? "sm:col-span-2" : ""}>
                        <label
                            htmlFor={field.name}
                            className="block text-sm font-medium text-gray-600 mb-1"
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
                            className={`w-full px-3 py-2.5 rounded-lg border text-sm transition-colors outline-none
                ${touched[field.name] && errors[field.name]
                                    ? "border-red-400 focus:border-red-500 bg-red-50/50"
                                    : "border-gray-200 focus:border-emerald-500 bg-white"
                                }
              `}
                        />
                        {touched[field.name] && errors[field.name] && (
                            <p className="text-xs text-red-500 mt-1">{errors[field.name]}</p>
                        )}
                    </div>
                ))}
            </div>

            <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 rounded-lg transition-colors mt-4 cursor-pointer"
            >
                Continue to Payment
            </button>
        </form>
    );
}
