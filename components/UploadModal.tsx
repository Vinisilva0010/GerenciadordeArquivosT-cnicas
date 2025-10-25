
import React, { useState, useEffect } from 'react';
import { TechnicalSpecification, Category } from '../types';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (specData: Omit<TechnicalSpecification, 'id' | 'uploadDate' | 'file' | 'fileName' | 'fileType'>, file: File | null) => void;
  existingSpec: TechnicalSpecification | null;
}

const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose, onSave, existingSpec }) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Category>(Category.Materials);
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState('Nenhum arquivo selecionado');

  useEffect(() => {
    if (existingSpec) {
      setName(existingSpec.name);
      setCategory(existingSpec.category);
      setDescription(existingSpec.description);
      setTags(existingSpec.tags.join(', '));
      setFileName(existingSpec.fileName);
      setFile(null); // Do not pre-fill file input for security reasons
    } else {
      // Reset form when opening for a new entry
      setName('');
      setCategory(Category.Materials);
      setDescription('');
      setTags('');
      setFile(null);
      setFileName('Nenhum arquivo selecionado');
    }
  }, [existingSpec, isOpen]);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Please provide a name for the specification.");
      return;
    }
    if (!existingSpec && !file) {
      alert("Please select a file to upload.");
      return;
    }
    const specData = {
      name,
      category,
      description,
      tags: tags.split(',').map(tag => tag.trim()).filter(Boolean),
    };
    onSave(specData, file);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-zanvexis-primary rounded-lg shadow-xl w-full max-w-2xl max-h-full overflow-y-auto">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-white mb-4">{existingSpec ? 'Editar Especificação' : 'Upload de Nova Especificação'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              {/* File Input */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Arquivo</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md">
                  <div className="space-y-1 text-center">
                    <svg className="mx-auto h-12 w-12 text-gray-500" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div className="flex text-sm text-gray-500">
                      <label htmlFor="file-upload" className="relative cursor-pointer bg-slate-700 rounded-md font-medium text-zanvexis-accent hover:text-cyan-400 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-slate-800 focus-within:ring-zanvexis-accent px-1">
                        <span>Carregar um arquivo</span>
                        <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} />
                      </label>
                      <p className="pl-1">ou arraste e solte</p>
                    </div>
                    <p className="text-xs text-gray-500">{fileName}</p>
                  </div>
                </div>
              </div>
              
              {/* Name Input */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300">Nome da Especificação *</label>
                <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-zanvexis-accent focus:border-zanvexis-accent" />
              </div>

              {/* Category Select */}
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-300">Categoria</label>
                <select id="category" value={category} onChange={(e) => setCategory(e.target.value as Category)} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-zanvexis-accent focus:border-zanvexis-accent">
                  {Object.values(Category).map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Description Textarea */}
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-300">Descrição / Notas</label>
                <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-zanvexis-accent focus:border-zanvexis-accent"></textarea>
              </div>

              {/* Tags Input */}
              <div>
                <label htmlFor="tags" className="block text-sm font-medium text-gray-300">Tags (separadas por vírgula)</label>
                <input type="text" id="tags" value={tags} onChange={(e) => setTags(e.target.value)} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-zanvexis-accent focus:border-zanvexis-accent" />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={onClose} className="py-2 px-4 bg-slate-600 hover:bg-slate-500 text-white font-semibold rounded-lg shadow-md transition-colors">
                Cancelar
              </button>
              <button type="submit" className="py-2 px-4 bg-zanvexis-accent hover:bg-cyan-500 text-white font-semibold rounded-lg shadow-md transition-colors">
                {existingSpec ? 'Salvar Alterações' : 'Salvar'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UploadModal;
