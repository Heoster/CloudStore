// src/components/Storage/StorageStats.tsx
import React from 'react';
import { useStorage } from '../../contexts/StorageContext';
import { formatFileSize } from '../../utils/helpers';
import { Files, Folder, HardDrive } from 'lucide-react';

export const StorageStats: React.FC = () => {
  const { stats } = useStorage();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200/50 p-5 shadow-sm hover:shadow-md transition-all duration-200">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl">
            <Files className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-3xl font-bold text-gray-900">{stats.totalFiles}</p>
            <p className="text-sm text-gray-600 font-medium">Files</p>
          </div>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200/50 p-5 shadow-sm hover:shadow-md transition-all duration-200">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl">
            <Folder className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="text-3xl font-bold text-gray-900">{stats.folderCount}</p>
            <p className="text-sm text-gray-600 font-medium">Folders</p>
          </div>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200/50 p-5 shadow-sm hover:shadow-md transition-all duration-200">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-br from-green-100 to-green-200 rounded-xl">
            <HardDrive className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-3xl font-bold text-gray-900">{formatFileSize(stats.totalSize)}</p>
            <p className="text-sm text-gray-600 font-medium">Storage Used</p>
          </div>
        </div>
      </div>
    </div>
  );
};