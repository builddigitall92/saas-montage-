import React, { useState, useRef, useCallback } from 'react';
import { UploadCloud, FileVideo, AlertCircle, X } from 'lucide-react';
import { Button } from '../components/Button';
import { Steps } from '../components/Steps';
import { VideoFile } from '../types';

interface UploadProps {
  onNext: (file: VideoFile) => void;
}

export const Upload: React.FC<UploadProps> = ({ onNext }) => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const validateFile = (file: File): boolean => {
    // Check type
    const validTypes = ['video/mp4', 'video/quicktime', 'video/webm'];
    if (!validTypes.includes(file.type)) {
      setError("Format not supported. Please use MP4, MOV, or WebM.");
      return false;
    }
    // Check size (500MB limit for MVP)
    if (file.size > 500 * 1024 * 1024) {
      setError("File is too large. Max size is 500MB.");
      return false;
    }
    setError(null);
    return true;
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (validateFile(droppedFile)) {
        setFile(droppedFile);
      }
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (validateFile(selectedFile)) {
        setFile(selectedFile);
      }
    }
  };

  const handleContinue = () => {
    if (file) {
      // Create a fake preview URL since we don't have a backend yet
      // In a real app, this might come from a server or FileReader
      const previewUrl = URL.createObjectURL(file);
      onNext({
        id: crypto.randomUUID(),
        file,
        previewUrl
      });
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="flex flex-col items-center pt-12 px-4 pb-20 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="font-display text-3xl font-bold text-slate-900 mb-3">Upload your footage</h2>
        <p className="text-slate-500">Supported formats: MP4, MOV, WebM (Max 500MB)</p>
      </div>

      <Steps currentStep={0} />

      <div className="w-full max-w-xl">
        {!file ? (
          <div
            className={`
              relative flex flex-col items-center justify-center w-full h-80 rounded-3xl border-2 border-dashed transition-all duration-300
              ${dragActive 
                ? 'border-brand-500 bg-brand-50/50 scale-[1.02]' 
                : 'border-slate-200 bg-white hover:bg-slate-50'
              }
            `}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              ref={inputRef}
              type="file"
              className="hidden"
              accept=".mp4,.mov,.webm"
              onChange={handleChange}
            />
            
            <div className="flex flex-col items-center pointer-events-none p-6 text-center">
              <div className={`p-4 rounded-full mb-4 transition-colors ${dragActive ? 'bg-brand-100 text-brand-600' : 'bg-slate-100 text-slate-400'}`}>
                <UploadCloud size={32} />
              </div>
              <p className="text-lg font-semibold text-slate-900 mb-1">
                Drag & drop your video
              </p>
              <p className="text-sm text-slate-500 mb-6">
                or click to browse from your computer
              </p>
              <Button 
                variant="secondary" 
                size="sm"
                onClick={() => inputRef.current?.click()}
                className="pointer-events-auto"
              >
                Choose File
              </Button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50 p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600">
                  <FileVideo size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 truncate max-w-[200px] sm:max-w-xs">{file.name}</h3>
                  <p className="text-sm text-slate-500">{formatFileSize(file.size)}</p>
                </div>
              </div>
              <button 
                onClick={() => setFile(null)}
                className="text-slate-400 hover:text-red-500 transition-colors p-1"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="relative w-full aspect-video bg-slate-900 rounded-lg overflow-hidden mb-6 group">
                {/* Fake thumbnail using local object URL if browser supports, or just black bg */}
                 <video 
                   src={URL.createObjectURL(file)} 
                   className="w-full h-full object-cover opacity-80"
                 />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <span className="px-3 py-1 bg-black/50 text-white text-xs rounded-full backdrop-blur-sm">Preview</span>
                 </div>
            </div>

            <Button 
              className="w-full" 
              size="lg"
              onClick={handleContinue}
            >
              Continue to Styling
            </Button>
          </div>
        )}

        {error && (
          <div className="mt-4 p-4 rounded-xl bg-red-50 border border-red-100 flex items-center gap-3 text-red-600 animate-in fade-in">
            <AlertCircle size={20} />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}
      </div>
    </div>
  );
};