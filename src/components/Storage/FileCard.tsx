// src/components/Storage/FileCard.tsx
import React, { useState } from 'react';
import { 
  Folder, 
  File, 
  Image, 
  Video, 
  Music, 
  FileText,
  Download,
  Trash2,
  MoreVertical,
  Edit2,
  Eye
} from 'lucide-react';
import { FileObject } from '../../types';
import { formatFileSize } from '../../utils/helpers';
import { format } from 'date-fns';

interface FileCardProps {
  file: FileObject;
  isSelected: boolean;
  onSelect: () => void;
  onOpen: () => void;
  onDownload: () => void;
  onDelete: () => void;
  onRename: () => void;
  onPreview: () => void;
}

export const FileCard: React.FC<FileCardProps> = ({
  file,
  isSelected,
  onSelect,
  onOpen,
  onDownload,
  onDelete,
  onRename,
  onPreview,
}) => {
  const [showMenu, setShowMenu] = useState(false);

  const getIcon = () => {
    if (file.isFolder) return <Folder className="w-12 h-12 text-blue-500" />;
    
    if (file.mimeType.startsWith('image/')) {
      return <Image className="w-12 h-12 text-purple-500" />;
    }
    if (file.mimeType.startsWith('video/')) {
      return <Video className="w-12 h-12 text-red-500" />;
    }
    if (file.mimeType.startsWith('audio/')) {
      return <Music className="w-12 h-12 text-green-500" />;
    }
    if (file.mimeType.includes('pdf') || file.mimeType.includes('document')) {
      return <FileText className="w-12 h-12 text-orange-500" />;
    }
    
    return <File className="w-12 h-12 text-gray-500" />;
  };

  return (
    <div
      className={`
        relative group bg-white rounded-xl border-2 p-4 cursor-pointer
        transition-all duration-300 hover:shadow-xl hover:-translate-y-1
        ${isSelected 
          ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-md ring-2 ring-blue-200' 
          : 'border-gray-200 hover:border-blue-300'
        }
      `}
      onClick={onSelect}
      onDoubleClick={file.isFolder ? onOpen : onPreview}
    >
      {/* Selection indicator */}
      <div className="absolute top-2 left-2">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={onSelect}
          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          onClick={(e) => e.stopPropagation()}
        />
      </div>

      {/* Menu button */}
      <div className="absolute top-2 right-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowMenu(!showMenu);
          }}
          className="p-1 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-gray-100 transition-all"
        >
          <MoreVertical className="w-5 h-5 text-gray-500" />
        </button>

        {/* Dropdown menu */}
        {showMenu && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setShowMenu(false)}
            />
            <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
              {!file.isFolder && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onPreview();
                      setShowMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    Preview
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDownload();
                      setShowMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                </>
              )}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRename();
                  setShowMenu(false);
                }}
                className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
              >
                <Edit2 className="w-4 h-4" />
                Rename
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete();
                  setShowMenu(false);
                }}
                className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </>
        )}
      </div>

      {/* File icon */}
      <div className="flex justify-center mb-3 mt-4 transform group-hover:scale-110 transition-transform duration-300">
        {getIcon()}
      </div>

      {/* File name */}
      <p className="text-sm font-medium text-gray-900 text-center truncate" title={file.name}>
        {file.name}
      </p>

      {/* File meta */}
      <div className="mt-2 text-center">
        {!file.isFolder && (
          <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
        )}
        <p className="text-xs text-gray-400">
          {format(file.createdAt, 'MMM d, yyyy')}
        </p>
      </div>
    </div>
  );
};