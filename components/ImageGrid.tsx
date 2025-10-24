
import React from 'react';
import type { ConvertedImage } from '../types';

interface ImageGridProps {
  images: ConvertedImage[];
  onImageClick: (index: number) => void;
}

const DownloadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        <polyline points="7 10 12 15 17 10"></polyline>
        <line x1="12" y1="15" x2="12" y2="3"></line>
    </svg>
);

const ViewIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>
    </svg>
);

const ImageGrid: React.FC<ImageGridProps> = ({ images, onImageClick }) => {
  return (
    <div className="pb-28">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-brand-light">Your Images</h2>
          <p className="text-sm text-brand-muted mt-1">{images.length} page{images.length !== 1 ? 's' : ''} converted</p>
        </div>
        <div className="bg-brand-accent/20 px-4 py-2 rounded-full">
          <p className="text-brand-accent font-semibold text-sm">{images.length} PNG{images.length !== 1 ? 's' : ''}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
        {images.map((image, index) => (
          <div
            key={index}
            className="group relative overflow-hidden rounded-2xl shadow-xl bg-brand-secondary aspect-[7/10] animate-slide-up opacity-0 hover:shadow-2xl hover:shadow-brand-accent/20 transition-all duration-300"
            style={{ animationDelay: `${index * 30}ms`, animationFillMode: 'forwards' }}
          >
            <img
              src={image.url}
              alt={image.name}
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            
            {/* Gradient overlay on hover */}
            <div 
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center space-y-3 cursor-pointer"
              onClick={() => onImageClick(index)}
            >
              {/* View button */}
              <button
                className="transform scale-75 group-hover:scale-100 transition-all duration-300 bg-white/20 backdrop-blur-md text-white p-4 rounded-full shadow-lg hover:bg-white/30 active:scale-95"
                aria-label={`View ${image.name}`}
              >
                <ViewIcon />
              </button>
              
              {/* Download button */}
              <a
                href={image.url}
                download={image.name}
                className="transform scale-75 group-hover:scale-100 transition-all duration-300 bg-brand-accent backdrop-blur-md text-white p-4 rounded-full shadow-lg hover:bg-brand-accent-hover active:scale-95"
                aria-label={`Download ${image.name}`}
                onClick={(e) => e.stopPropagation()}
              >
                <DownloadIcon />
              </a>
            </div>
            
            {/* Page number badge */}
            <div className="absolute top-2 right-2 bg-brand-accent/90 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg">
              {index + 1}
            </div>
            
            {/* Bottom info bar */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-3 pointer-events-none transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <p className="text-white text-xs font-medium truncate">Page {index + 1}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageGrid;