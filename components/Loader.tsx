
import React from 'react';

interface LoaderProps {
  progress: {
    current: number;
    total: number;
    percentage: number;
  };
  fileName: string;
}

const Loader: React.FC<LoaderProps> = ({ progress, fileName }) => {
  return (
    <div className="flex-grow flex flex-col items-center justify-center text-center px-4 animate-fade-in">
      {/* Animated loader circle */}
      <div className="relative w-32 h-32 sm:w-40 sm:h-40 mb-8">
        {/* Outer glow effect */}
        <div className="absolute inset-0 bg-brand-accent/20 rounded-full blur-2xl animate-pulse-subtle"></div>
        
        {/* SVG Progress Circle */}
        <svg className="w-full h-full relative z-10" viewBox="0 0 100 100">
          <circle
            className="text-brand-secondary"
            strokeWidth="8"
            stroke="currentColor"
            fill="transparent"
            r="42"
            cx="50"
            cy="50"
          />
          <circle
            className="text-brand-accent transition-all duration-300 ease-out"
            strokeWidth="8"
            strokeDasharray={2 * Math.PI * 42}
            strokeDashoffset={2 * Math.PI * 42 * (1 - progress.percentage / 100)}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r="42"
            cx="50"
            cy="50"
            style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
          />
        </svg>
        
        {/* Percentage text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl sm:text-5xl font-bold text-brand-light">
            {progress.percentage}%
          </span>
        </div>
      </div>

      {/* Status text */}
      <div className="space-y-3 max-w-md">
        <h2 className="text-2xl sm:text-3xl font-bold text-brand-light">
          Converting PDF
        </h2>
        
        {/* File name */}
        <div className="bg-brand-secondary/50 backdrop-blur-sm rounded-xl px-4 py-3 border border-brand-accent/20">
          <p className="text-sm text-brand-muted mb-1">Processing</p>
          <p className="text-brand-light font-medium truncate">{fileName}</p>
        </div>
        
        {/* Progress info */}
        {progress.total > 0 && (
          <div className="flex items-center justify-center space-x-2 text-brand-accent font-semibold">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd"/>
            </svg>
            <span>Page {progress.current} of {progress.total}</span>
          </div>
        )}

        {/* Processing message */}
        <p className="text-sm text-brand-muted mt-4">
          ⚡ Processing locally on your device
        </p>
      </div>
    </div>
  );
};

export default Loader;