import React, { useEffect, useState } from 'react';
import { Loader2, Wand2 } from 'lucide-react';
import { Steps } from '../components/Steps';

interface ProcessingProps {
  onComplete: () => void;
}

export const Processing: React.FC<ProcessingProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState("Uploading video...");

  useEffect(() => {
    // Fake processing logic
    const duration = 5000; // 5 seconds for demo
    const interval = 50;
    const steps = duration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const newProgress = Math.min((currentStep / steps) * 100, 100);
      setProgress(newProgress);

      // Update text based on progress
      if (newProgress < 30) setStage("Analyzing audio & transcribing...");
      else if (newProgress < 60) setStage("Cutting silences & awkward pauses...");
      else if (newProgress < 85) setStage("Applying styles & transitions...");
      else setStage("Finalizing render...");

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(onComplete, 500);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center pt-12 px-4 pb-20 max-w-4xl mx-auto h-[calc(100vh-64px)]">
      <div className="text-center mb-10">
        <h2 className="font-display text-3xl font-bold text-slate-900 mb-3">Working magic</h2>
        <p className="text-slate-500">Don't close this tab, it won't take long.</p>
      </div>

      <Steps currentStep={2} />

      <div className="w-full max-w-md mt-10">
        <div className="relative flex flex-col items-center">
          {/* Main loader graphic */}
          <div className="relative w-32 h-32 mb-8 flex items-center justify-center">
             <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
             <div 
               className="absolute inset-0 border-4 border-brand-500 rounded-full border-t-transparent animate-spin"
             ></div>
             <Wand2 className="text-brand-500 animate-pulse" size={32} />
          </div>

          <h3 className="text-xl font-bold text-slate-900 mb-2 animate-pulse">{stage}</h3>
          <p className="text-slate-400 font-mono text-sm mb-8">{Math.round(progress)}%</p>

          {/* Linear Progress Bar */}
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-brand-500 to-blue-500 transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};