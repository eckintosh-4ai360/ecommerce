'use client';

import { useCheckoutStore } from '@/lib/store/checkout-store';

const steps = [
  { id: 'shipping', label: 'Shipping', icon: '📦' },
  { id: 'payment', label: 'Payment', icon: '💳' },
  { id: 'review', label: 'Review', icon: '✓' },
  { id: 'confirmation', label: 'Confirmation', icon: '🎉' },
];

export function CheckoutProgress() {
  const currentStep = useCheckoutStore((state) => state.currentStep);
  const currentStepIndex = steps.findIndex((step) => step.id === currentStep);

  return (
    <div className="mb-8">
      <div className="flex justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex flex-col items-center flex-1">
            {/* Step Indicator */}
            <div className="flex items-center justify-center w-full mb-2">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold text-sm ${
                  index <= currentStepIndex
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {index < currentStepIndex ? '✓' : index + 1}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-2 ${
                    index < currentStepIndex ? 'bg-primary' : 'bg-muted'
                  }`}
                ></div>
              )}
            </div>

            {/* Step Label */}
            <p
              className={`text-xs font-medium text-center ${
                index <= currentStepIndex
                  ? 'text-foreground'
                  : 'text-muted-foreground'
              }`}
            >
              {step.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
