import React from 'react';
import { Check } from 'lucide-react';

interface StepsProps {
  currentStep: number;
}

export const Steps: React.FC<StepsProps> = ({ currentStep }) => {
  const steps = ['Upload', 'Style', 'Processing', 'Result'];

  return (
    <div className="w-full max-w-lg mx-auto mb-12">
      <div className="flex items-center justify-between relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-slate-100 -z-10"></div>
        
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          
          return (
            <div key={step} className="flex flex-col items-center gap-2 bg-slate-50 px-2">
              <div 
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-all duration-300
                  ${isCompleted 
                    ? 'bg-green-500 border-green-500 text-white' 
                    : isCurrent
                      ? 'bg-white border-brand-500 text-brand-600 shadow-lg shadow-brand-500/20 scale-110'
                      : 'bg-white border-slate-200 text-slate-400'
                  }
                `}
              >
                {isCompleted ? <Check size={14} strokeWidth={3} /> : index + 1}
              </div>
              <span className={`text-xs font-medium transition-colors duration-300 ${isCurrent ? 'text-slate-900' : 'text-slate-400'}`}>
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};