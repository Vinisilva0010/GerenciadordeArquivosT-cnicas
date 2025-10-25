
import React from 'react';
import { Category } from '../types';
import { SearchIcon, FilterIcon, TagIcon } from './Icons';

interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  filterCategory: Category | 'all';
  setFilterCategory: (category: Category | 'all') => void;
  filterTags: string;
  setFilterTags: (tags: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchTerm,
  setSearchTerm,
  filterCategory,
  setFilterCategory,
  filterTags,
  setFilterTags,
}) => {
  return (
    <div className="bg-zanvexis-primary rounded-lg p-4 mb-6 flex flex-col md:flex-row gap-4 items-center shadow-lg">
      <div className="relative w-full md:flex-1">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3">
          <SearchIcon />
        </span>
        <input
          type="text"
          placeholder="Buscar por nome ou descrição..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-slate-700 text-white placeholder-gray-400 border border-slate-600 rounded-md py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-zanvexis-accent"
        />
      </div>
      <div className="relative w-full md:w-auto">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3">
          <TagIcon />
        </span>
        <input
          type="text"
          placeholder="Tags (ex: motor, v2)"
          value={filterTags}
          onChange={(e) => setFilterTags(e.target.value)}
          className="w-full bg-slate-700 text-white placeholder-gray-400 border border-slate-600 rounded-md py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-zanvexis-accent"
        />
      </div>
      <div className="relative w-full md:w-auto">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3">
          <FilterIcon />
        </span>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value as Category | 'all')}
          className="w-full bg-slate-700 text-white border border-slate-600 rounded-md py-2 pl-10 pr-4 appearance-none focus:outline-none focus:ring-2 focus:ring-zanvexis-accent"
        >
          <option value="all">Todas as Categorias</option>
          {Object.values(Category).map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default SearchBar;
