import React from 'react';
import { Briefcase, Building, Sun, Sparkles, Monitor, Coffee } from 'lucide-react';
import { HeadshotStyle } from '../types';

interface StyleSelectorProps {
  selectedStyle: HeadshotStyle | null;
  onSelect: (style: HeadshotStyle) => void;
  onGenerate: () => void;
  previewImage: string;
  onBack: () => void;
}

export const styles: HeadshotStyle[] = [
  {
    id: 'corporate',
    name: 'Corporate Studio',
    description: 'Classic grey backdrop, soft lighting, professional suit or blazer.',
    promptModifier: 'Change the background to a professional solid grey studio backdrop. Ensure the person is wearing professional business attire (suit or blazer). Soft, even studio lighting.',
    icon: 'Briefcase',
    color: 'bg-slate-100 text-slate-700'
  },
  {
    id: 'tech-modern',
    name: 'Modern Tech Office',
    description: 'Bright open office background, smart casual look.',
    promptModifier: 'Change the background to a blurred modern tech office with glass walls and bright natural light. Ensure the person is wearing smart casual tech industry attire (e.g. polo or clean shirt).',
    icon: 'Monitor',
    color: 'bg-blue-50 text-blue-600'
  },
  {
    id: 'outdoor',
    name: 'Natural Outdoor',
    description: 'Golden hour lighting, blurred nature background.',
    promptModifier: 'Change the background to a blurred outdoor park or city setting during golden hour with warm bokeh. Natural lighting. Fresh professional look.',
    icon: 'Sun',
    color: 'bg-amber-50 text-amber-600'
  },
  {
    id: 'startup',
    name: 'Creative Startup',
    description: 'Vibrant colors, brick wall or artistic background.',
    promptModifier: 'Change the background to a creative workspace with a brick wall or artistic elements. Stylish, creative professional attire.',
    icon: 'Coffee',
    color: 'bg-rose-50 text-rose-600'
  }
];

const IconMap: Record<string, React.FC<any>> = {
    Briefcase, Monitor, Sun, Coffee
};

export const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, onSelect, onGenerate, previewImage, onBack }) => {
  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col lg:flex-row gap-8">
      
      {/* Left Column: Image Preview */}
      <div className="w-full lg:w-1/3 flex flex-col items-center">
        <div className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-2xl overflow-hidden shadow-2xl border-4 border-white ring-1 ring-slate-200">
            <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
        </div>
        <button 
            onClick={onBack}
            className="mt-6 text-sm text-slate-500 hover:text-slate-800 underline decoration-slate-300 underline-offset-4"
        >
            Upload a different photo
        </button>
      </div>

      {/* Right Column: Style Selection */}
      <div className="w-full lg:w-2/3">
        <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900">Choose your style</h2>
            <p className="text-slate-500">Select a professional context for your AI headshot.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {styles.map((style) => {
                const Icon = IconMap[style.icon] || Sparkles;
                const isSelected = selectedStyle?.id === style.id;
                
                return (
                    <button
                        key={style.id}
                        onClick={() => onSelect(style)}
                        className={`relative p-5 rounded-xl border-2 text-left transition-all duration-200 
                            ${isSelected 
                                ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600' 
                                : 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50'
                            }
                        `}
                    >
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${style.color}`}>
                            <Icon className="w-5 h-5" />
                        </div>
                        <h3 className={`font-semibold mb-1 ${isSelected ? 'text-indigo-900' : 'text-slate-800'}`}>
                            {style.name}
                        </h3>
                        <p className={`text-sm leading-relaxed ${isSelected ? 'text-indigo-700' : 'text-slate-500'}`}>
                            {style.description}
                        </p>
                        
                        {isSelected && (
                            <div className="absolute top-4 right-4 w-4 h-4 rounded-full bg-indigo-600 flex items-center justify-center">
                                <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                            </div>
                        )}
                    </button>
                );
            })}
        </div>

        <div className="flex justify-end">
            <button
                onClick={onGenerate}
                disabled={!selectedStyle}
                className={`
                    px-8 py-4 rounded-xl font-bold text-lg flex items-center space-x-2 transition-all
                    ${selectedStyle 
                        ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:scale-[1.02]' 
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }
                `}
            >
                <Sparkles className="w-5 h-5" />
                <span>Generate Headshot</span>
            </button>
        </div>
      </div>
    </div>
  );
};
