import React, { useState } from 'react';
import { Download, Share2, RefreshCw, ArrowRight } from 'lucide-react';
import { GenerationResult } from '../types';

interface ResultDisplayProps {
  result: GenerationResult;
  onReset: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onReset }) => {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    const link = document.createElement('a');
    link.href = result.generatedImage;
    link.download = `pro-headshot-${result.style.id}-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => setDownloading(false), 1000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto animate-fade-in-up">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Your New Professional Look</h2>
        <p className="text-slate-500">Ready for LinkedIn, your resume, or your company website.</p>
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 mb-12">
        {/* Original */}
        <div className="relative group">
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-full text-xs font-semibold text-slate-400 border border-slate-200 shadow-sm">
                Original
            </div>
            <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden border-4 border-white shadow-xl ring-1 ring-slate-200 filter grayscale opacity-70 transition-all hover:filter-none hover:opacity-100">
                <img src={result.originalImage} alt="Original" className="w-full h-full object-cover" />
            </div>
        </div>

        {/* Arrow */}
        <div className="hidden lg:block text-slate-300">
            <ArrowRight className="w-8 h-8" />
        </div>

        {/* Generated */}
        <div className="relative group">
             <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-indigo-600 px-3 py-1 rounded-full text-xs font-semibold text-white shadow-md shadow-indigo-200">
                AI Generated
            </div>
            <div className="w-80 h-80 sm:w-96 sm:h-96 rounded-2xl overflow-hidden border-4 border-white shadow-2xl shadow-indigo-200 ring-2 ring-indigo-500 relative bg-slate-100">
                <img src={result.generatedImage} alt="Generated Headshot" className="w-full h-full object-cover" />
            </div>
            
            {/* Style Badge */}
            <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur text-indigo-900 text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm">
                {result.style.name}
            </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button 
            onClick={handleDownload}
            disabled={downloading}
            className="w-full sm:w-auto px-8 py-3.5 bg-indigo-600 text-white rounded-xl font-semibold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
        >
            <Download className="w-5 h-5" />
            {downloading ? 'Downloading...' : 'Download HD Image'}
        </button>
        
        <button 
            onClick={onReset}
            className="w-full sm:w-auto px-8 py-3.5 bg-white text-slate-700 border border-slate-200 rounded-xl font-semibold hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center gap-2"
        >
            <RefreshCw className="w-5 h-5" />
            Create Another
        </button>
      </div>
      
      <div className="mt-12 p-6 bg-indigo-50 rounded-2xl text-center max-w-2xl mx-auto">
        <p className="text-indigo-800 text-sm">
            <Share2 className="w-4 h-4 inline mr-2" />
            Tip: For best results, ensure your original photo is well-lit and your face is clearly visible.
        </p>
      </div>
    </div>
  );
};
