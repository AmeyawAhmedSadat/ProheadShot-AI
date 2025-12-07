import React, { useState } from 'react';
import { Header } from './components/Header';
import { UploadZone } from './components/UploadZone';
import { StyleSelector } from './components/StyleSelector';
import { LoadingOverlay } from './components/LoadingOverlay';
import { ResultDisplay } from './components/ResultDisplay';
import { AppState, HeadshotStyle, GenerationResult } from './types';
import { generateProfessionalHeadshot } from './services/geminiService';
import { AlertTriangle } from 'lucide-react';

export default function App() {
  const [appState, setAppState] = useState<AppState>(AppState.UPLOAD);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<HeadshotStyle | null>(null);
  const [generationResult, setGenerationResult] = useState<GenerationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelected = (base64: string) => {
    setOriginalImage(base64);
    setAppState(AppState.SELECT_STYLE);
    setError(null);
  };

  const handleGenerate = async () => {
    if (!originalImage || !selectedStyle) return;

    setAppState(AppState.GENERATING);
    setError(null);

    try {
      const generatedImage = await generateProfessionalHeadshot(originalImage, selectedStyle.promptModifier);
      
      setGenerationResult({
        originalImage,
        generatedImage,
        style: selectedStyle
      });
      setAppState(AppState.RESULT);
    } catch (err: any) {
      console.error("Generation failed", err);
      setError(err.message || "Something went wrong while generating the headshot. Please try again.");
      setAppState(AppState.SELECT_STYLE);
    }
  };

  const handleReset = () => {
    setOriginalImage(null);
    setSelectedStyle(null);
    setGenerationResult(null);
    setAppState(AppState.UPLOAD);
    setError(null);
  };

  const handleBackToUpload = () => {
    setOriginalImage(null);
    setSelectedStyle(null);
    setAppState(AppState.UPLOAD);
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8 sm:py-12 flex flex-col items-center">
        
        {/* Error Banner */}
        {error && (
            <div className="w-full max-w-2xl mb-8 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center shadow-sm">
                <AlertTriangle className="w-5 h-5 mr-3 flex-shrink-0" />
                <span>{error}</span>
            </div>
        )}

        {appState === AppState.UPLOAD && (
          <div className="w-full animate-fade-in-up">
            <div className="text-center mb-10 max-w-2xl mx-auto">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
                    Professional Headshots, <br className="hidden sm:block" />
                    <span className="text-indigo-600">Instantly.</span>
                </h1>
                <p className="text-lg text-slate-600">
                    Upload a casual selfie and let our AI transform it into a professional studio-quality headshot in seconds.
                </p>
            </div>
            <UploadZone onImageSelected={handleImageSelected} />
          </div>
        )}

        {appState === AppState.SELECT_STYLE && originalImage && (
          <div className="w-full animate-fade-in">
             <StyleSelector 
                selectedStyle={selectedStyle} 
                onSelect={setSelectedStyle} 
                onGenerate={handleGenerate}
                previewImage={originalImage}
                onBack={handleBackToUpload}
             />
          </div>
        )}

        {appState === AppState.GENERATING && (
          <LoadingOverlay />
        )}

        {appState === AppState.RESULT && generationResult && (
          <ResultDisplay result={generationResult} onReset={handleReset} />
        )}

      </main>

      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-5xl mx-auto px-4 text-center text-slate-400 text-sm">
            <p>&copy; {new Date().getFullYear()} ProHeadshot AI. Powered by Google Gemini.</p>
        </div>
      </footer>
    </div>
  );
}
