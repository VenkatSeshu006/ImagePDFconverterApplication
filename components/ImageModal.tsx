
import React, { useEffect } from 'react';
import type { ConvertedImage } from '../types';

interface ImageModalProps {
  image: ConvertedImage;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  hasNext: boolean;
  hasPrev: boolean;
}

const ModalButton: React.FC<{onClick: () => void; children: React.ReactNode; className?: string, 'aria-label': string}> = ({ onClick, children, className, 'aria-label': ariaLabel }) => (
    <button
        className={`absolute top-1/2 -translate-y-1/2 p-2 bg-black/30 text-white rounded-full hover:bg-black/50 transition-all duration-200 backdrop-blur-sm disabled:opacity-30 disabled:cursor-not-allowed ${className}`}
        onClick={(e) => { e.stopPropagation(); onClick(); }}
        aria-label={ariaLabel}
    >
        {children}
    </button>
);

const ImageModal: React.FC<ImageModalProps> = ({ image, onClose, onNext, onPrev, hasNext, hasPrev }) => {

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight' && hasNext) onNext();
            if (e.key === 'ArrowLeft' && hasPrev) onPrev();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose, onNext, onPrev, hasNext, hasPrev]);

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 animate-fade-in"
      onClick={onClose}
    >
        <div className="absolute top-4 right-4 flex space-x-2 z-50">
            <a
              href={image.url}
              download={image.name}
              className="p-2 bg-black/30 text-white rounded-full hover:bg-black/50 transition-all duration-200 backdrop-blur-sm"
              aria-label={`Download ${image.name}`}
              onClick={(e) => e.stopPropagation()}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            </a>
            <button
                className="p-1 bg-black/30 text-white rounded-full hover:bg-black/50 transition-all duration-200 backdrop-blur-sm"
                onClick={onClose}
                aria-label="Close image viewer"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
        </div>
      
      {hasPrev && (
        <ModalButton onClick={onPrev} className="left-4" aria-label="Previous image">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
        </ModalButton>
      )}
      
      <div className="p-4 relative" onClick={(e) => e.stopPropagation()}>
        <img
          src={image.url}
          alt={image.name}
          className="max-w-screen-90vw max-h-screen-90vh object-contain rounded-lg shadow-2xl animate-slide-up"
          style={{ maxWidth: '90vw', maxHeight: '90vh' }}
        />
      </div>

      {hasNext && (
        <ModalButton onClick={onNext} className="right-4" aria-label="Next image">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </ModalButton>
      )}

    </div>
  );
};

export default ImageModal;