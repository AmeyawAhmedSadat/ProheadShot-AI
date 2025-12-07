import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

const loadingMessages = [
  "Analyzing facial features...",
  "Setting up the studio lighting...",
  "Choosing the perfect outfit...",
  "Applying the background...",
  "Final polishing touches..."
];

export const LoadingOverlay: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
      <div className="relative">
        <div className="w-20 h-20 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-indigo-600 animate-pulse" />
        </div>
      </div>
      
      <h3 className="mt-8 text-2xl font-bold text-slate-800">Creating Magic</h3>
      <p className="mt-2 text-slate-500 text-lg min-h-[1.75rem] transition-all duration-300">
        {loadingMessages[messageIndex]}
      </p>
      
      <div className="mt-8 max-w-sm w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
        <div className="h-full bg-indigo-600 animate-[loading_12s_ease-in-out_infinite] w-full origin-left scale-x-0"></div>
      </div>
      
      <style>{`
        @keyframes loading {
            0% { transform: scaleX(0); }
            50% { transform: scaleX(0.7); }
            100% { transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
};
