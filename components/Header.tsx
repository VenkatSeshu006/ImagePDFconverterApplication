
import React from 'react';

const LogoIcon: React.FC = () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9.33331 4H22.6666L28 9.33333V22.6667L22.6666 28H9.33331L4 22.6667V9.33333L9.33331 4Z" stroke="#A0A0B0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4 9.33331H28" stroke="#A0A0B0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18.6667 14.6667L21.3334 12V20" stroke="#6A4DFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M13.3334 17.3333L10.6667 20V12" stroke="#6A4DFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);


const Header: React.FC = () => {
  return (
    <header className="flex-shrink-0 bg-brand-secondary/90 backdrop-blur-md sticky top-0 z-10 border-b border-brand-accent/20 shadow-lg shadow-brand-primary/50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <LogoIcon />
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-brand-light tracking-tight">
                PDF Converter
              </h1>
              <p className="text-xs text-brand-muted hidden sm:block">Convert PDF to Images</p>
            </div>
          </div>
          {/* Mobile indicator */}
          <div className="hidden sm:flex items-center space-x-2 text-xs text-brand-accent">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"/>
            </svg>
            <span>100% Private</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;