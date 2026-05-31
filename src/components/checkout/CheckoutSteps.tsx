import React from 'react';

interface CheckoutStepsProps {
  currentStep: 'review' | 'payment' | 'confirmation';
}

const steps = [
  { key: 'review', label: 'Review', number: 1 },
  { key: 'payment', label: 'Payment', number: 2 },
  { key: 'confirmation', label: 'Confirmation', number: 3 },
] as const;

export function CheckoutSteps({ currentStep }: CheckoutStepsProps) {
  const currentIndex = steps.findIndex((s) => s.key === currentStep);

  return (
    <div className="flex items-center justify-center gap-0 mb-8">
      {steps.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;

        return (
          <React.Fragment key={step.key}>
            <div className="flex items-center">
              <div
                className={`
                  flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold
                  ${isCompleted ? 'bg-success text-white' : ''}
                  ${isCurrent ? 'bg-primary text-white' : ''}
                  ${!isCompleted && !isCurrent ? 'bg-gray-200 text-text-light' : ''}
                `}
              >
                {isCompleted ? '✓' : step.number}
              </div>
              <span
                className={`
                  ml-2 text-sm font-medium hidden sm:inline
                  ${isCurrent ? 'text-primary' : ''}
                  ${isCompleted ? 'text-success' : ''}
                  ${!isCompleted && !isCurrent ? 'text-text-light' : ''}
                `}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`
                  w-12 sm:w-20 h-0.5 mx-2 sm:mx-4
                  ${isCompleted ? 'bg-success' : 'bg-gray-200'}
                `}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
