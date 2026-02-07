// src/components/Storage/FileGrid.tsx
import React, { useState, useEffect } from 'react';
import { useStorage } from '../../contexts/StorageContext';
import { FileCard } from './FileCard';
import { FilePreviewModal } from './FilePreviewModal';
import { Modal } from '../UI/Modal';
import { Button } from '../UI/Button';
import { FileObject } from '../../types';
import { Trash2, FolderPlus } from 'lucide-react';

export const FileGrid: React.FC = () => {
  const {
    files,
    loading,
    fetchFiles,
    currentPath,
    navigateTo,
    deleteFile,
    deleteMultiple,
    downloadFile,
    createFolder,
    renameFile,
  } = useStorage();

  const [selectedFiles, setSelectedFiles] = useState<Set<string>>(new Set());
  const [previewFile, setPreviewFile] = useState<FileObject | null>(null);
  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [renameModal, setRenameModal] = useState<{ file: FileObject; newName: string } | null>(null);
  const [deleteModal, setDeleteModal] = useState<FileObject | null>(null);

  useEffect(() => {
    fetchFiles(currentPath);
  }, [currentPath, fetchFiles]);

  const toggleSelect = (fileId: string) => {
    const newSelected = new Set(selectedFiles);
    if (newSelected.has(fileId)) {
      newSelected.delete(fileId);
    } else {
      newSelected.add(fileId);
    }
    setSelectedFiles(newSelected);
  };

  const selectAll = () => {
    if (selectedFiles.size === files.length) {
      setSelectedFiles(new Set());
    } else {
      setSelectedFiles(new Set(files.map(f => f.id)));
    }
  };

  const handleBulkDelete = async () => {
    const paths = files
      .filter(f => selectedFiles.has(f.id))
      .map(f => f.path);
    await deleteMultiple(paths);
    setSelectedFiles(new Set());
  };

  const handleCreateFolder = async () => {
    if (newFolderName.trim()) {
      await createFolder(newFolderName.trim());
      setNewFolderName('');
      setShowCreateFolder(false);
    }
  };

  const handleRename = async () => {
    if (renameModal && renameModal.newName.trim()) {
      await renameFile(renameModal.file.path, renameModal.newName.trim());
      setRenameModal(null);
    }
  };

  const handleDelete = async () => {
    if (deleteModal) {
      await deleteFile(deleteModal.path);
      setDeleteModal(null);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 animate-fade-in">
        <div className="relative">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600" />
          <div className="absolute inset-0 animate-ping rounded-full h-12 w-12 border-2 border-blue-400 opacity-20" />
        </div>
        <p className="mt-4 text-gray-600 font-medium">Loading files...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {files.length > 0 && (
            <button
              onClick={selectAll}
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              {selectedFiles.size === files.length ? 'Deselect all' : 'Select all'}
            </button>
          )}
          {selectedFiles.size > 0 && (
            <span className="text-sm text-gray-500">
              ({selectedFiles.size} selected)
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setShowCreateFolder(true)}
          >
            <FolderPlus className="w-4 h-4 mr-1" />
            New Folder
          </Button>

          {selectedFiles.size > 0 && (
            <Button
              variant="danger"
              size="sm"
              onClick={handleBulkDelete}
            >
              <Trash2 className="w-4 h-4 mr-1" />
              Delete ({selectedFiles.size})
            </Button>
          )}
        </div>
      </div>

      {/* File grid */}
      {files.length === 0 ? (
        <div className="text-center py-16 animate-fade-in">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center shadow-inner">
            <FolderPlus className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900 mb-2">No files yet</h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Upload files or create a folder to get started. Drag and drop files above to upload them instantly.
          </p>
          <Button
            onClick={() => setShowCreateFolder(true)}
            variant="secondary"
          >
            <FolderPlus className="w-4 h-4 mr-2" />
            Create Your First Folder
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 animate-fade-in">
          {files.map((file) => (
            <FileCard
              key={file.id}
              file={file}
              isSelected={selectedFiles.has(file.id)}
              onSelect={() => toggleSelect(file.id)}
              onOpen={() => navigateTo(file.path)}
              onDownload={() => downloadFile(file.path, file.name)}
              onDelete={() => setDeleteModal(file)}
              onRename={() => setRenameModal({ file, newName: file.name })}
              onPreview={() => setPreviewFile(file)}
            />
          ))}
        </div>
      )}

      {/* Create Folder Modal */}
      <Modal
        isOpen={showCreateFolder}
        onClose={() => setShowCreateFolder(false)}
        title="Create New Folder"
      >
        <div className="space-y-4">
          <input
            type="text"
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            placeholder="Folder name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            autoFocus
          />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setShowCreateFolder(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateFolder} disabled={!newFolderName.trim()}>
              Create
            </Button>
          </div>
        </div>
      </Modal>

      {/* Rename Modal */}
      <Modal
        isOpen={!!renameModal}
        onClose={() => setRenameModal(null)}
        title="Rename"
      >
        <div className="space-y-4">
          <input
            type="text"
            value={renameModal?.newName || ''}
            onChange={(e) => renameModal && setRenameModal({ ...renameModal, newName: e.target.value })}
            placeholder="New name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            autoFocus
          />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setRenameModal(null)}>
              Cancel
            </Button>
            <Button onClick={handleRename} disabled={!renameModal?.newName.trim()}>
              Rename
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteModal}
        onClose={() => setDeleteModal(null)}
        title="Delete File"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Are you sure you want to delete "{deleteModal?.name}"? This action cannot be undone.
          </p>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setDeleteModal(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        </div>
      </Modal>

      {/* File Preview Modal */}
      <FilePreviewModal
        file={previewFile}
        onClose={() => setPreviewFile(null)}
        onDownload={() => previewFile && downloadFile(previewFile.path, previewFile.name)}
      />
    </div>
  );
};