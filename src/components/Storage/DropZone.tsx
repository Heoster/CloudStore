// src/components/Storage/DropZone.tsx
import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Cloud } from 'lucide-react';
import { useStorage } from '../../contexts/StorageContext';

export const DropZone: React.FC = () => {
  const { uploadFiles, uploading, uploadProgress } = useStorage();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      uploadFiles(acceptedFiles);
    }
  }, [uploadFiles]);

  const { getRootProps, getInputProps, isDragActive, isDragAccept } = useDropzone({
    onDrop,
    disabled: uploading,
  });

  return (
    <div className="mb-6">
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-xl p-8 text-center cursor-pointer
          transition-all duration-300 ease-in-out
          ${isDragActive 
            ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-lg scale-[1.02]' 
            : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
          }
          ${isDragAccept ? 'border-green-500 bg-green-50' : ''}
          ${uploading ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-3">
          <div className={`
            p-4 rounded-full transition-all duration-300
            ${isDragActive 
              ? 'bg-gradient-to-br from-blue-100 to-indigo-100 scale-110' 
              : 'bg-gray-100 group-hover:bg-gray-200'
            }
          `}>
            {isDragActive ? (
              <Cloud className="w-8 h-8 text-blue-600 animate-pulse" />
            ) : (
              <Upload className="w-8 h-8 text-gray-500" />
            )}
          </div>
          <div>
            <p className="text-lg font-medium text-gray-700">
              {isDragActive ? 'Drop files here' : 'Drag & drop files here'}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              or click to browse from your computer
            </p>
          </div>
        </div>
      </div>

      {/* Upload Progress */}
      {uploadProgress.length > 0 && (
        <div className="mt-4 space-y-2">
          {uploadProgress.map((progress, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-700 truncate">
                  {progress.fileName}
                </span>
                <span className={`text-xs font-medium ${
                  progress.status === 'completed' ? 'text-green-600' :
                  progress.status === 'error' ? 'text-red-600' :
                  'text-blue-600'
                }`}>
                  {progress.status === 'completed' ? 'Complete' :
                   progress.status === 'error' ? 'Failed' :
                   `${progress.progress}%`}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    progress.status === 'completed' ? 'bg-green-500' :
                    progress.status === 'error' ? 'bg-red-500' :
                    'bg-blue-500'
                  }`}
                  style={{ width: `${progress.progress}%` }}
                />
              </div>
              {progress.error && (
                <p className="text-xs text-red-600 mt-1">{progress.error}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};