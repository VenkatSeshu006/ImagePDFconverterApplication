
import React, { useRef, useState } from 'react';

interface FileUploaderProps {
  onFileSelect: (file: File) => void;
}

const UploadIcon: React.FC<{className?: string}> = ({className}) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /><path d="M12 18v-6" /><path d="m15 15-3-3-3 3" /></svg>
);

const StepIcon: React.FC<{ step: number }> = ({ step }) => {
    return (
        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-brand-accent to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg flex-shrink-0">
            {step}
        </div>
    );
}

const FileUploader: React.FC<FileUploaderProps> = ({ onFileSelect }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) onFileSelect(file);
  };

  const handleClick = () => fileInputRef.current?.click();

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) onFileSelect(file);
  };

  return (
    <div className="flex-grow flex flex-col items-center justify-center text-center animate-fade-in">
      {/* Upload Area */}
      <div
        className={`w-full max-w-xl border-2 border-dashed rounded-3xl p-6 sm:p-10 cursor-pointer transition-all duration-300 group ${isDragging ? 'border-brand-accent bg-brand-accent/10 scale-105' : 'border-brand-secondary hover:border-brand-accent hover:bg-brand-secondary/50'}`}
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center justify-center space-y-5">
          {/* Icon with animation */}
          <div className="relative">
            <div className="absolute inset-0 bg-brand-accent/20 rounded-full blur-xl group-hover:bg-brand-accent/30 transition-all"></div>
            <div className="relative bg-brand-secondary/80 p-6 rounded-full group-hover:scale-110 transition-transform">
              <UploadIcon className="w-14 h-14 text-brand-accent group-hover:text-brand-accent-hover transition-colors duration-300" />
            </div>
          </div>
          
          {/* Text */}
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-light">
              Upload Your PDF
            </h2>
            <p className="text-brand-muted text-sm sm:text-base">
              Drag and drop or <span className="text-brand-accent font-semibold">tap to browse</span>
            </p>
          </div>

          {/* File requirements */}
          <div className="flex items-center space-x-2 text-xs text-brand-muted pt-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
            </svg>
            <span>PDF files only • Max 50MB</span>
          </div>
        </div>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="application/pdf"
          className="hidden"
        />
      </div>

      {/* Features Section */}
      <div className="mt-10 w-full max-w-xl">
        <h3 className="text-center font-semibold text-brand-light mb-6 text-lg flex items-center justify-center space-x-2">
          <svg className="w-5 h-5 text-brand-accent" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
            <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/>
          </svg>
          <span>How it works</span>
        </h3>
        <ul className="space-y-4">
          <li className="flex items-start space-x-4 bg-brand-secondary/30 p-4 rounded-xl backdrop-blur-sm hover:bg-brand-secondary/50 transition-colors">
            <StepIcon step={1} />
            <div className="flex-1 text-left">
              <p className="font-semibold text-brand-light mb-1">Select PDF</p>
              <p className="text-sm text-brand-muted">Tap above or drag your PDF file</p>
            </div>
          </li>
          <li className="flex items-start space-x-4 bg-brand-secondary/30 p-4 rounded-xl backdrop-blur-sm hover:bg-brand-secondary/50 transition-colors">
            <StepIcon step={2} />
            <div className="flex-1 text-left">
              <p className="font-semibold text-brand-light mb-1">Instant Processing</p>
              <p className="text-sm text-brand-muted">Converted locally on your device - 100% secure</p>
            </div>
          </li>
          <li className="flex items-start space-x-4 bg-brand-secondary/30 p-4 rounded-xl backdrop-blur-sm hover:bg-brand-secondary/50 transition-colors">
            <StepIcon step={3} />
            <div className="flex-1 text-left">
              <p className="font-semibold text-brand-light mb-1">Download Images</p>
              <p className="text-sm text-brand-muted">Get high-quality PNG images for each page</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default FileUploader;