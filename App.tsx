
import React, { useState, useCallback, useEffect } from 'react';
import type { ConvertedImage } from './types';
import { AppState } from './types';
import FileUploader from './components/FileUploader';
import ImageGrid from './components/ImageGrid';
import Loader from './components/Loader';
import ImageModal from './components/ImageModal';
import Header from './components/Header';
import ActionButtons from './components/ActionButtons';

// Make external libraries available in the component
declare const pdfjsLib: any;
declare const JSZip: any;
declare const saveAs: any;

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [convertedImages, setConvertedImages] = useState<ConvertedImage[]>([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState({ current: 0, total: 0, percentage: 0 });

  const resetState = () => {
    setAppState(AppState.IDLE);
    setPdfFile(null);
    setConvertedImages([]);
    setSelectedImageIndex(null);
    setError(null);
    setProgress({ current: 0, total: 0, percentage: 0 });
  };

  const handleFileSelect = (file: File) => {
    if (file && file.type === 'application/pdf') {
      setPdfFile(file);
      setError(null);
      setAppState(AppState.PROCESSING);
    } else {
      setError('Please select a valid PDF file.');
      setAppState(AppState.ERROR);
    }
  };

  const convertPdf = useCallback(async (file: File) => {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
      const numPages = pdf.numPages;
      const images: ConvertedImage[] = [];

      for (let i = 1; i <= numPages; i++) {
        const page = await pdf.getPage(i);
        const scale = 2.0; // Higher scale for better quality
        const viewport = page.getViewport({ scale });
        
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.height = viewport.height;
        canvas.width = viewport.width;

        if (context) {
          const renderContext = {
            canvasContext: context,
            viewport: viewport,
          };
          await page.render(renderContext).promise;
          images.push({
            url: canvas.toDataURL('image/png'),
            name: `${file.name.replace('.pdf', '')}-page-${i}.png`,
          });
        }
        setProgress({ 
            current: i, 
            total: numPages, 
            percentage: Math.round((i / numPages) * 100) 
        });
      }

      setConvertedImages(images);
      setAppState(AppState.DONE);
    } catch (e) {
      console.error(e);
      setError('An error occurred while converting the PDF.');
      setAppState(AppState.ERROR);
    }
  }, []);
  
  useEffect(() => {
    if (appState === AppState.PROCESSING && pdfFile) {
      convertPdf(pdfFile);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appState, pdfFile]);

  const handleDownloadAll = async () => {
    if (convertedImages.length === 0) return;

    const zip = new JSZip();
    for (const image of convertedImages) {
      const response = await fetch(image.url);
      const blob = await response.blob();
      zip.file(image.name, blob);
    }

    zip.generateAsync({ type: 'blob' }).then((content) => {
      saveAs(content, `${pdfFile?.name.replace('.pdf', '') || 'images'}.zip`);
    });
  };

  const handleNextImage = () => {
    if (selectedImageIndex !== null && selectedImageIndex < convertedImages.length - 1) {
        setSelectedImageIndex(selectedImageIndex + 1);
    }
  }

  const handlePrevImage = () => {
    if (selectedImageIndex !== null && selectedImageIndex > 0) {
        setSelectedImageIndex(selectedImageIndex - 1);
    }
  }

  const renderContent = () => {
    switch (appState) {
      case AppState.PROCESSING:
        return <Loader progress={progress} fileName={pdfFile?.name || ''} />;
      case AppState.DONE:
        return (
          <ImageGrid
            images={convertedImages}
            onImageClick={(index) => setSelectedImageIndex(index)}
          />
        );
      case AppState.ERROR:
        return (
          <div className="flex flex-col items-center justify-center h-full text-center animate-fade-in px-4">
            {/* Error icon */}
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-red-500/20 rounded-full blur-2xl"></div>
              <div className="relative bg-red-500/10 p-6 rounded-full border-2 border-red-500/30">
                <svg className="w-16 h-16 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                </svg>
              </div>
            </div>
            
            <h2 className="text-2xl font-bold text-brand-light mb-3">Oops! Something went wrong</h2>
            <p className="text-red-400 text-lg mb-6 max-w-md">{error}</p>
            
            <button
              onClick={resetState}
              className="flex items-center space-x-2 bg-gradient-to-r from-brand-accent to-purple-500 text-white px-8 py-4 rounded-2xl font-bold hover:shadow-xl hover:shadow-brand-accent/50 transition-all duration-300 active:scale-95 shadow-lg"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd"/>
              </svg>
              <span>Try Again</span>
            </button>
          </div>
        );
      case AppState.IDLE:
      default:
        return <FileUploader onFileSelect={handleFileSelect} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow flex flex-col px-4 py-6 md:p-6 lg:p-8 container mx-auto max-w-7xl">
        {renderContent()}
      </main>
      {appState === AppState.DONE && (
        <ActionButtons
            onDownloadAll={handleDownloadAll}
            onStartOver={resetState}
        />
      )}
      {selectedImageIndex !== null && (
        <ImageModal
          image={convertedImages[selectedImageIndex]}
          onClose={() => setSelectedImageIndex(null)}
          onNext={handleNextImage}
          onPrev={handlePrevImage}
          hasNext={selectedImageIndex < convertedImages.length - 1}
          hasPrev={selectedImageIndex > 0}
        />
      )}
    </div>
  );
};

export default App;