// src/components/Storage/FilePreviewModal.tsx
import React, { useEffect, useState } from 'react';
import { X, Download, ExternalLink } from 'lucide-react';
import { FileObject } from '../../types';
import { useStorage } from '../../contexts/StorageContext';
import { formatFileSize } from '../../utils/helpers';
import { Button } from '../UI/Button';

interface FilePreviewModalProps {
  file: FileObject | null;
  onClose: () => void;
  onDownload: () => void;
}

export const FilePreviewModal: React.FC<FilePreviewModalProps> = ({
  file,
  onClose,
  onDownload,
}) => {
  const { getSignedUrl } = useStorage();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (file && !file.isFolder) {
      setLoading(true);
      getSignedUrl(file.path)
        .then(url => {
          setPreviewUrl(url);
          setLoading(false);
        })
        .catch(() => {
          setLoading(false);
        });
    } else {
      setPreviewUrl(null);
    }
  }, [file, getSignedUrl]);

  if (!file) return null;

  const isImage = file.mimeType.startsWith('image/');
  const isVideo = file.mimeType.startsWith('video/');
  const isAudio = file.mimeType.startsWith('audio/');
  const isPDF = file.mimeType.includes('pdf');

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-90" onClick={onClose} />
      
      <div className="relative h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-black/50">
          <div className="text-white">
            <h3 className="font-medium">{file.name}</h3>
            <p className="text-sm text-gray-400">{formatFileSize(file.size)}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={onDownload}>
              <Download className="w-5 h-5 text-white" />
            </Button>
            {previewUrl && (
              <a
                href={previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <ExternalLink className="w-5 h-5 text-white" />
              </a>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex items-center justify-center p-4 overflow-auto">
          {loading ? (
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white" />
          ) : previewUrl ? (
            <>
              {isImage && (
                <img
                  src={previewUrl}
                  alt={file.name}
                  className="max-w-full max-h-full object-contain"
                />
              )}
              {isVideo && (
                <video
                  src={previewUrl}
                  controls
                  className="max-w-full max-h-full"
                />
              )}
              {isAudio && (
                <div className="bg-white/10 rounded-xl p-8">
                  <audio src={previewUrl} controls className="w-80" />
                </div>
              )}
              {isPDF && (
                <iframe
                  src={previewUrl}
                  className="w-full h-full bg-white rounded-lg"
                  title={file.name}
                />
              )}
              {!isImage && !isVideo && !isAudio && !isPDF && (
                <div className="text-center text-white">
                  <p className="text-lg mb-4">Preview not available for this file type</p>
                  <Button onClick={onDownload}>
                    <Download className="w-5 h-5 mr-2" />
                    Download File
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center text-white">
              <p>Unable to load preview</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};