import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

export const isMobile = () => Capacitor.isNativePlatform();

export const downloadImageOnMobile = async (dataUrl: string, filename: string) => {
  if (!isMobile()) {
    // Web download (existing behavior)
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = filename;
    link.click();
    return;
  }

  try {
    // Mobile download using Filesystem API
    const base64Data = dataUrl.split(',')[1];
    
    const result = await Filesystem.writeFile({
      path: filename,
      data: base64Data,
      directory: Directory.Documents
    });

    console.log('File saved to:', result.uri);
    
    // Optionally show a toast or alert
    alert(`Image saved to Documents folder: ${filename}`);
  } catch (error) {
    console.error('Error saving file on mobile:', error);
    alert('Failed to save image');
  }
};

export const downloadZipOnMobile = async (blob: Blob, filename: string) => {
  if (!isMobile()) {
    // Web download (existing behavior)
    const saveAs = (window as any).saveAs;
    if (saveAs) {
      saveAs(blob, filename);
    }
    return;
  }

  try {
    // Convert blob to base64
    const reader = new FileReader();
    reader.readAsDataURL(blob);
    
    await new Promise((resolve, reject) => {
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
    });

    const base64Data = (reader.result as string).split(',')[1];

    const result = await Filesystem.writeFile({
      path: filename,
      data: base64Data,
      directory: Directory.Documents
    });

    console.log('ZIP saved to:', result.uri);

    // Share the file
    if (await Share.canShare()) {
      await Share.share({
        title: 'Download ZIP',
        text: 'Your converted images are ready!',
        url: result.uri,
        dialogTitle: 'Share ZIP file'
      });
    } else {
      alert(`ZIP file saved to Documents folder: ${filename}`);
    }
  } catch (error) {
    console.error('Error saving ZIP on mobile:', error);
    alert('Failed to save ZIP file');
  }
};
