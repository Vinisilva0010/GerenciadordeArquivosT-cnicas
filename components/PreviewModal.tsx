
import React, { useMemo } from 'react';
import { TechnicalSpecification } from '../types';
import { DownloadIcon } from './Icons';

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  spec: TechnicalSpecification;
}

const PreviewModal: React.FC<PreviewModalProps> = ({ isOpen, onClose, spec }) => {
  // Memoize the object URL to avoid recreating it on every render
  const objectUrl = useMemo(() => URL.createObjectURL(spec.file), [spec.file]);

  if (!isOpen) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = spec.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const renderPreviewContent = () => {
    if (spec.fileType.startsWith('image/')) {
      return <img src={objectUrl} alt={spec.name} className="max-w-full max-h-full object-contain" />;
    }
    if (spec.fileType === 'application/pdf') {
      return <iframe src={objectUrl} title={spec.name} className="w-full h-full border-0" />;
    }
    return (
      <div className="text-center text-gray-400">
        <p className="text-xl">Visualização não disponível para este tipo de arquivo.</p>
        <p>({spec.fileType})</p>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-zanvexis-primary rounded-lg shadow-xl w-full max-w-4xl h-full max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
        <header className="p-4 border-b border-slate-700 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white truncate pr-4">{spec.name}</h2>
          <div className="flex items-center gap-4">
            <button onClick={handleDownload} className="flex items-center gap-2 bg-zanvexis-accent hover:bg-cyan-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
              <DownloadIcon />
              Download
            </button>
            <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl font-bold">&times;</button>
          </div>
        </header>
        <main className="p-4 flex-grow flex items-center justify-center overflow-auto">
          {renderPreviewContent()}
        </main>
      </div>
    </div>
  );
};

export default PreviewModal;
