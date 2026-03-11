"use client";

export default function StepIndicator({ currentStep }) {
    const steps = ["Cart", "Address", "Payment"];

    return (
        <div className="flex items-center justify-center gap-0 mb-8 max-w-sm mx-auto">
            {steps.map((label, i) => {
                const stepNum = i + 1;
                const isActive = stepNum === currentStep;
                const isDone = stepNum < currentStep;

                return (
                    <div key={label} className="flex className items-center">
                        <div className="flex items-center gap-2">
                            <div
                                className={`w-7 h-7 rounded-full flex items-center justify-center text-[13px] font-medium transition-colors
                                  ${isActive ? "bg-[#0b8457] text-white shadow-sm" : ""}
                                  ${isDone ? "bg-gray-800 text-white" : ""}
                                  ${!isActive && !isDone ? "bg-gray-100 text-gray-400" : ""}
                                `}
                            >
                                {isDone ? "✓" : stepNum}
                            </div>
                            <span
                                className={`text-sm tracking-wide ${isActive ? "font-semibold text-[#0b8457]" : "text-gray-400"
                                    }`}
                            >
                                {label}
                            </span>
                        </div>
                        {i < steps.length - 1 && (
                            <div
                                className={`w-8 sm:w-16 h-[1px] mx-3 sm:mx-4 ${isDone ? "bg-gray-300" : "bg-gray-200"
                                    }`}
                            />
                        )}
                    </div>
                );
            })}
        </div>
    );
}
