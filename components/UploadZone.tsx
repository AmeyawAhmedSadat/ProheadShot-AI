import React, { useRef, useState } from 'react';
import { Upload, Image as ImageIcon, AlertCircle } from 'lucide-react';

interface UploadZoneProps {
  onImageSelected: (base64: string) => void;
}

export const UploadZone: React.FC<UploadZoneProps> = ({ onImageSelected }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    setError(null);
    if (!file.type.startsWith('image/')) {
      setError("Please upload a valid image file (JPEG, PNG).");
      return;
    }
    
    // Limit size roughly to 5MB to avoid browser freeze on base64 encoding
    if (file.size > 5 * 1024 * 1024) {
        setError("File size too large. Please upload an image under 5MB.");
        return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      onImageSelected(reader.result as string);
    };
    reader.onerror = () => {
        setError("Failed to read file.");
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div 
        className={`relative group cursor-pointer flex flex-col items-center justify-center w-full h-80 rounded-3xl border-2 border-dashed transition-all duration-300 ease-in-out
          ${dragActive 
            ? 'border-indigo-500 bg-indigo-50 scale-[1.02]' 
            : 'border-slate-300 bg-white hover:border-indigo-400 hover:bg-slate-50 shadow-sm hover:shadow-md'
          }
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={onButtonClick}
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
            <div className={`p-4 rounded-full mb-4 transition-colors ${dragActive ? 'bg-indigo-100' : 'bg-slate-100 group-hover:bg-indigo-50'}`}>
                <Upload className={`w-10 h-10 ${dragActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-indigo-500'}`} />
            </div>
            <p className="mb-2 text-xl font-semibold text-slate-700">
                Upload your selfie
            </p>
            <p className="mb-6 text-sm text-slate-500 max-w-xs mx-auto">
                Drag and drop or click to upload. 
                <br/>
                <span className="text-xs text-slate-400">Supported: JPG, PNG</span>
            </p>
            <button className="px-6 py-2.5 rounded-full bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
                Select Photo
            </button>
        </div>
        <input 
          ref={fileInputRef}
          type="file" 
          className="hidden" 
          onChange={handleChange}
          accept="image/png, image/jpeg, image/jpg"
        />
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center text-red-600 text-sm animate-fade-in">
            <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0" />
            {error}
        </div>
      )}
      
      <div className="mt-8 flex items-center justify-center space-x-8 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
        <div className="flex flex-col items-center">
             <div className="w-24 h-24 rounded-lg overflow-hidden bg-slate-200 mb-2 relative">
                <img src="https://picsum.photos/200/200?random=1" className="object-cover w-full h-full" alt="Example 1" />
                <div className="absolute inset-0 bg-black/10"></div>
             </div>
             <span className="text-xs text-slate-500 font-medium">Before</span>
        </div>
        <div className="h-px w-12 bg-slate-300"></div>
        <div className="flex flex-col items-center">
             <div className="w-24 h-24 rounded-lg overflow-hidden bg-slate-200 mb-2 shadow-lg ring-2 ring-indigo-500 ring-offset-2">
                <img src="https://picsum.photos/200/200?random=2" className="object-cover w-full h-full" alt="Example 2" />
             </div>
             <span className="text-xs text-indigo-600 font-bold">After</span>
        </div>
      </div>
    </div>
  );
};
