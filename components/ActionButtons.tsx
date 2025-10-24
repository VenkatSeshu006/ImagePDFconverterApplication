
import React from 'react';

interface ActionButtonsProps {
    onDownloadAll: () => void;
    onStartOver: () => void;
}

const DownloadAllIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mr-2">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line>
    </svg>
);

const RefreshIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mr-2">
        <polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
    </svg>
);


const ActionButtons: React.FC<ActionButtonsProps> = ({ onDownloadAll, onStartOver }) => {
    return (
        <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-brand-primary via-brand-secondary/95 to-transparent backdrop-blur-lg p-4 sm:p-6 border-t border-brand-accent/20 z-20 shadow-2xl">
            <div className="container mx-auto flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 animate-slide-up opacity-0 max-w-2xl" style={{animationFillMode: 'forwards'}}>
                <button
                    onClick={onStartOver}
                    className="w-full sm:w-auto flex items-center justify-center px-6 py-4 rounded-2xl bg-brand-light/10 hover:bg-brand-light/20 active:bg-brand-light/5 text-brand-light font-semibold transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95 border border-brand-light/10"
                >
                    <RefreshIcon/>
                    <span className="text-base">New PDF</span>
                </button>
                <button
                    onClick={onDownloadAll}
                    className="w-full sm:w-auto flex items-center justify-center px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-accent via-purple-500 to-brand-accent bg-size-200 hover:bg-pos-100 active:scale-95 text-white font-bold transition-all duration-300 shadow-xl shadow-brand-accent/40 hover:shadow-2xl hover:shadow-brand-accent/60"
                >
                    <DownloadAllIcon />
                    <span className="text-base">Download All (.zip)</span>
                    <svg className="w-5 h-5 ml-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"/>
                    </svg>
                </button>
            </div>
        </div>
    );
}

export default ActionButtons;