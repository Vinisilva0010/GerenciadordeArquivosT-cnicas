
import React, { useMemo } from 'react';
import { TechnicalSpecification } from '../types';
import { DownloadIcon, EditIcon, DeleteIcon, EyeIcon, FileIcon, ImageIcon, PdfIcon } from './Icons';

interface DocumentCardProps {
  spec: TechnicalSpecification;
  onPreview: (spec: TechnicalSpecification) => void;
  onEdit: (spec: TechnicalSpecification) => void;
  onDelete: (id: number) => void;
}

const DocumentCard: React.FC<DocumentCardProps> = ({ spec, onPreview, onEdit, onDelete }) => {
  // Memoize the object URL to avoid recreating it on every render
  const objectUrl = useMemo(() => URL.createObjectURL(spec.file), [spec.file]);

  // Handler for downloading the file
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = spec.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    // Note: Do not revoke object URL here if it's used for preview
  };
  
  const renderThumbnail = () => {
    if (spec.fileType.startsWith('image/')) {
        return <img src={objectUrl} alt={spec.name} className="w-full h-full object-cover" />;
    }
    if (spec.fileType === 'application/pdf') {
        return <div className="p-4 text-zanvexis-accent"><PdfIcon size={48} /></div>;
    }
    return <div className="p-4 text-gray-400"><FileIcon size={48} /></div>;
  };

  return (
    <div className="bg-zanvexis-primary rounded-lg shadow-lg overflow-hidden flex flex-col transition-transform transform hover:scale-105 hover:shadow-cyan-500/20">
      <div className="h-48 bg-slate-700 flex items-center justify-center overflow-hidden">
        {renderThumbnail()}
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-white truncate" title={spec.name}>{spec.name}</h3>
        <p className="text-sm text-zanvexis-accent font-semibold mb-2">{spec.category}</p>
        <p className="text-xs text-gray-400 mb-3">
            Upload: {new Date(spec.uploadDate).toLocaleDateString()}
        </p>
        <div className="flex-grow mb-3">
          {spec.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {spec.tags.slice(0, 3).map((tag, index) => (
                <span key={index} className="bg-slate-700 text-xs text-gray-300 px-2 py-1 rounded-full">{tag}</span>
              ))}
            </div>
          )}
        </div>
        <div className="grid grid-cols-2 gap-2 mt-auto">
            <button onClick={() => onPreview(spec)} className="flex items-center justify-center gap-2 w-full bg-zanvexis-secondary hover:bg-cyan-700 text-white py-2 px-3 rounded text-sm transition-colors">
                <EyeIcon /> Ver
            </button>
            <button onClick={handleDownload} className="flex items-center justify-center gap-2 w-full bg-slate-600 hover:bg-slate-500 text-white py-2 px-3 rounded text-sm transition-colors">
                <DownloadIcon /> Baixar
            </button>
            <button onClick={() => onEdit(spec)} className="flex items-center justify-center gap-2 w-full bg-slate-600 hover:bg-slate-500 text-white py-2 px-3 rounded text-sm transition-colors">
                <EditIcon /> Editar
            </button>
            <button onClick={() => onDelete(spec.id)} className="flex items-center justify-center gap-2 w-full bg-red-700 hover:bg-red-600 text-white py-2 px-3 rounded text-sm transition-colors">
                <DeleteIcon /> Deletar
            </button>
        </div>
      </div>
    </div>
  );
};

export default DocumentCard;
