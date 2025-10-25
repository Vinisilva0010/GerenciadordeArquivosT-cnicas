
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { db } from './services/db';
import { TechnicalSpecification, Category } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import SearchBar from './components/SearchBar';
import DocumentCard from './components/DocumentCard';
import UploadModal from './components/UploadModal';
import PreviewModal from './components/PreviewModal';
import { PlusIcon, DownloadIcon } from './components/Icons';

// Main Application Component
const App: React.FC = () => {
  // State for storing all specifications
  const [specs, setSpecs] = useState<TechnicalSpecification[]>([]);
  // State for the specification being edited or viewed
  const [currentSpec, setCurrentSpec] = useState<TechnicalSpecification | null>(null);
  // State for managing modal visibility
  const [isUploadModalOpen, setUploadModalOpen] = useState(false);
  const [isPreviewModalOpen, setPreviewModalOpen] = useState(false);
  // State for search and filter values
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<Category | 'all'>('all');
  const [filterTags, setFilterTags] = useState('');
  // State for loading status
  const [isLoading, setIsLoading] = useState(true);

  // Memoized fetch function to get all specs from IndexedDB
  const fetchSpecs = useCallback(async () => {
    setIsLoading(true);
    try {
      const allSpecs = await db.getAllSpecs();
      // Sort by upload date, newest first
      allSpecs.sort((a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime());
      setSpecs(allSpecs);
    } catch (error) {
      console.error("Failed to fetch specifications:", error);
      alert("Error: Could not load specifications from the local database.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Effect to fetch specs on initial component mount
  useEffect(() => {
    fetchSpecs();
  }, [fetchSpecs]);

  // Handler to open the upload/edit modal
  const handleOpenUploadModal = (spec: TechnicalSpecification | null) => {
    setCurrentSpec(spec);
    setUploadModalOpen(true);
  };

  // Handler to open the preview modal
  const handlePreview = (spec: TechnicalSpecification) => {
    setCurrentSpec(spec);
    setPreviewModalOpen(true);
  };

  // Handler for saving a new or updated specification
  const handleSaveSpec = async (specData: Omit<TechnicalSpecification, 'id' | 'uploadDate'>, file: File | null) => {
    try {
      if (currentSpec) { // Editing existing spec
        const updatedSpec: TechnicalSpecification = {
            ...currentSpec,
            ...specData,
            file: file || currentSpec.file, // Keep old file if new one isn't provided
            fileName: file ? file.name : currentSpec.fileName,
            fileType: file ? file.type : currentSpec.fileType,
        };
        await db.updateSpec(updatedSpec);
      } else { // Adding new spec
        if (!file) {
          alert("A file is required to create a new specification.");
          return;
        }
        const newSpec: Omit<TechnicalSpecification, 'id'> = {
            ...specData,
            file,
            fileName: file.name,
            fileType: file.type,
            uploadDate: new Date().toISOString(),
        };
        await db.addSpec(newSpec);
      }
      setUploadModalOpen(false);
      setCurrentSpec(null);
      await fetchSpecs(); // Refresh the list
    } catch (error) {
      console.error("Failed to save specification:", error);
      alert("Error: Could not save the specification.");
    }
  };

  // Handler for deleting a specification
  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this specification? This action cannot be undone.')) {
      try {
        await db.deleteSpec(id);
        await fetchSpecs(); // Refresh the list
      } catch (error) {
        console.error("Failed to delete specification:", error);
        alert("Error: Could not delete the specification.");
      }
    }
  };

  // Memoized filtering logic
  const filteredSpecs = useMemo(() => {
    const lowercasedSearchTerm = searchTerm.toLowerCase();
    const tagsToFilter = filterTags.toLowerCase().split(',').map(tag => tag.trim()).filter(Boolean);

    return specs.filter(spec => {
      // Filter by category
      const categoryMatch = filterCategory === 'all' || spec.category === filterCategory;
      // Filter by search term (name and description)
      const searchMatch = spec.name.toLowerCase().includes(lowercasedSearchTerm) || spec.description.toLowerCase().includes(lowercasedSearchTerm);
      // Filter by tags
      const tagsMatch = tagsToFilter.length === 0 || tagsToFilter.every(filterTag =>
        spec.tags.some(specTag => specTag.toLowerCase().includes(filterTag))
      );
      return categoryMatch && searchMatch && tagsMatch;
    });
  }, [specs, searchTerm, filterCategory, filterTags]);

  // Handler to export document list to CSV
  const handleExportCSV = () => {
    const headers = ['ID', 'Name', 'Category', 'Description', 'Tags', 'File Name', 'File Type', 'Upload Date'];
    const rows = specs.map(spec => [
      spec.id,
      `"${spec.name.replace(/"/g, '""')}"`,
      spec.category,
      `"${spec.description.replace(/"/g, '""')}"`,
      `"${spec.tags.join(', ')}"`,
      spec.fileName,
      spec.fileType,
      new Date(spec.uploadDate).toLocaleString(),
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "zanvexis_specifications_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-zanvexis-light tracking-tight">Gerenciador de Especificações Técnicas</h1>
          <p className="text-lg text-gray-400 mt-2">Upload, organize e acesse sua documentação técnica com facilidade.</p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
            <button
              onClick={() => handleOpenUploadModal(null)}
              className="w-full md:w-auto flex items-center justify-center gap-2 bg-zanvexis-accent hover:bg-cyan-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-transform transform hover:scale-105"
            >
              <PlusIcon />
              Upload Specification
            </button>
            {specs.length > 0 && (
              <button
                onClick={handleExportCSV}
                className="w-full md:w-auto flex items-center justify-center gap-2 bg-zanvexis-secondary hover:bg-cyan-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-transform transform hover:scale-105"
              >
                <DownloadIcon />
                Exportar Lista (CSV)
              </button>
            )}
        </div>
        
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filterCategory={filterCategory}
          setFilterCategory={setFilterCategory}
          filterTags={filterTags}
          setFilterTags={setFilterTags}
        />
        
        {isLoading ? (
          <div className="text-center py-10">
            <p className="text-xl text-gray-400">Loading specifications...</p>
          </div>
        ) : filteredSpecs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSpecs.map(spec => (
              <DocumentCard
                key={spec.id}
                spec={spec}
                onPreview={handlePreview}
                onEdit={() => handleOpenUploadModal(spec)}
                onDelete={() => handleDelete(spec.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center bg-zanvexis-primary rounded-lg p-10 mt-6">
            <h3 className="text-2xl font-semibold text-white">Nenhuma especificação encontrada.</h3>
            <p className="text-gray-400 mt-2">Tente ajustar seus filtros ou faça o upload de um novo documento.</p>
          </div>
        )}

      </main>
      <Footer />

      {isUploadModalOpen && (
        <UploadModal
          isOpen={isUploadModalOpen}
          onClose={() => { setUploadModalOpen(false); setCurrentSpec(null); }}
          onSave={handleSaveSpec}
          existingSpec={currentSpec}
        />
      )}

      {isPreviewModalOpen && currentSpec && (
        <PreviewModal
          isOpen={isPreviewModalOpen}
          onClose={() => setPreviewModalOpen(false)}
          spec={currentSpec}
        />
      )}
    </div>
  );
};

export default App;
