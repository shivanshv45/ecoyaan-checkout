"use client";

export default function StepIndicator({ currentStep }) {
    const steps = ["Cart", "Address", "Payment"];

    return (
        <div className="flex items-center justify-center gap-2 mb-8">
            {steps.map((label, i) => {
                const stepNum = i + 1;
                const isActive = stepNum === currentStep;
                const isDone = stepNum < currentStep;

                return (
                    <div key={label} className="flex items-center gap-2">
                        <div className="flex items-center gap-2">
                            <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors
                  ${isActive ? "bg-emerald-600 text-white" : ""}
                  ${isDone ? "bg-emerald-500 text-white" : ""}
                  ${!isActive && !isDone ? "bg-gray-200 text-gray-500" : ""}
                `}
                            >
                                {isDone ? "✓" : stepNum}
                            </div>
                            <span
                                className={`text-sm hidden sm:inline ${isActive ? "font-semibold text-emerald-700" : "text-gray-400"
                                    }`}
                            >
                                {label}
                            </span>
                        </div>
                        {i < steps.length - 1 && (
                            <div
                                className={`w-12 h-0.5 ${isDone ? "bg-emerald-500" : "bg-gray-200"
                                    }`}
                            />
                        )}
                    </div>
                );
            })}
        </div>
    );
}
