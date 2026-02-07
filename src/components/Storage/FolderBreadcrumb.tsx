// src/components/Storage/FolderBreadcrumb.tsx
import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { useStorage } from '../../contexts/StorageContext';

export const FolderBreadcrumb: React.FC = () => {
  const { currentPath, navigateTo } = useStorage();

  const pathParts = currentPath ? currentPath.split('/').filter(Boolean) : [];

  const handleNavigate = (index: number) => {
    if (index === -1) {
      navigateTo('');
    } else {
      const newPath = pathParts.slice(0, index + 1).join('/');
      navigateTo(newPath);
    }
  };

  return (
    <nav className="flex items-center gap-1 text-sm mb-6 bg-white/60 backdrop-blur-sm rounded-lg p-2 border border-gray-200/50">
      <button
        onClick={() => handleNavigate(-1)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-all text-gray-600 hover:text-blue-700 font-medium"
      >
        <Home className="w-4 h-4" />
        <span>Home</span>
      </button>

      {pathParts.map((part, index) => (
        <React.Fragment key={index}>
          <ChevronRight className="w-4 h-4 text-gray-400 mx-1" />
          <button
            onClick={() => handleNavigate(index)}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              index === pathParts.length - 1
                ? 'text-blue-700 font-semibold bg-blue-50'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`}
          >
            {part}
          </button>
        </React.Fragment>
      ))}
    </nav>
  );
};