// src/contexts/StorageContext.tsx
import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { supabase, STORAGE_BUCKET } from '../lib/supabase';
import { useAuth } from './AuthContext';
import { FileObject, StorageStats, UploadProgress } from '../types';

interface StorageContextType {
  files: FileObject[];
  currentPath: string;
  loading: boolean;
  uploading: boolean;
  uploadProgress: UploadProgress[];
  stats: StorageStats;
  fetchFiles: (path?: string) => Promise<void>;
  uploadFiles: (files: File[]) => Promise<void>;
  deleteFile: (path: string) => Promise<void>;
  deleteMultiple: (paths: string[]) => Promise<void>;
  downloadFile: (path: string, fileName: string) => Promise<void>;
  createFolder: (folderName: string) => Promise<void>;
  navigateTo: (path: string) => void;
  navigateUp: () => void;
  moveFile: (fromPath: string, toPath: string) => Promise<void>;
  renameFile: (oldPath: string, newName: string) => Promise<void>;
  getPublicUrl: (path: string) => string;
  getSignedUrl: (path: string) => Promise<string>;
}

const StorageContext = createContext<StorageContextType | undefined>(undefined);

export const StorageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [files, setFiles] = useState<FileObject[]>([]);
  const [currentPath, setCurrentPath] = useState('');
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<UploadProgress[]>([]);
  const [stats, setStats] = useState<StorageStats>({
    totalFiles: 0,
    totalSize: 0,
    folderCount: 0,
  });

  const getUserPath = useCallback((subPath: string = '') => {
    if (!user) return '';
    return subPath ? `${user.id}/${subPath}` : user.id;
  }, [user]);

  const fetchFiles = useCallback(async (path: string = '') => {
    if (!user) return;
    
    setLoading(true);
    try {
      const fullPath = getUserPath(path);
      
      const { data, error } = await supabase.storage
        .from(STORAGE_BUCKET)
        .list(fullPath, {
          limit: 100,
          offset: 0,
          sortBy: { column: 'name', order: 'asc' },
        });

      if (error) throw error;

      const fileObjects: FileObject[] = (data || [])
        .filter(item => item.name !== '.emptyFolderPlaceholder')
        .map(item => ({
          id: item.id || item.name,
          name: item.name,
          path: path ? `${path}/${item.name}` : item.name,
          size: item.metadata?.size || 0,
          mimeType: item.metadata?.mimetype || 'folder',
          isFolder: !item.metadata?.mimetype,
          createdAt: new Date(item.created_at || Date.now()),
          updatedAt: new Date(item.updated_at || Date.now()),
        }));

      setFiles(fileObjects);
      setCurrentPath(path);

      // Calculate stats
      const totalSize = fileObjects.reduce((acc, file) => acc + file.size, 0);
      const folderCount = fileObjects.filter(f => f.isFolder).length;
      setStats({
        totalFiles: fileObjects.length - folderCount,
        totalSize,
        folderCount,
      });
    } catch (error) {
      console.error('Error fetching files:', error);
    } finally {
      setLoading(false);
    }
  }, [user, getUserPath]);

  // Auto-fetch files when user is available
  useEffect(() => {
    if (user) {
      fetchFiles('');
    }
  }, [user, fetchFiles]);

  const uploadFiles = useCallback(async (filesToUpload: File[]) => {
    if (!user) return;

    setUploading(true);
    const progress: UploadProgress[] = filesToUpload.map(file => ({
      fileName: file.name,
      progress: 0,
      status: 'uploading',
    }));
    setUploadProgress(progress);

    try {
      for (let i = 0; i < filesToUpload.length; i++) {
        const file = filesToUpload[i];
        const filePath = getUserPath(currentPath ? `${currentPath}/${file.name}` : file.name);

        try {
          const { error } = await supabase.storage
            .from(STORAGE_BUCKET)
            .upload(filePath, file, {
              cacheControl: '3600',
              upsert: false,
            });

          if (error) throw error;

          setUploadProgress(prev => 
            prev.map((p, idx) => 
              idx === i ? { ...p, progress: 100, status: 'completed' } : p
            )
          );
        } catch (error: any) {
          setUploadProgress(prev =>
            prev.map((p, idx) =>
              idx === i ? { ...p, status: 'error', error: error.message } : p
            )
          );
        }
      }

      // Refresh files after upload
      await fetchFiles(currentPath);
    } finally {
      setUploading(false);
      setTimeout(() => setUploadProgress([]), 3000);
    }
  }, [user, currentPath, getUserPath, fetchFiles]);

  const deleteFile = useCallback(async (path: string) => {
    if (!user) return;

    try {
      const fullPath = getUserPath(path);
      const { error } = await supabase.storage
        .from(STORAGE_BUCKET)
        .remove([fullPath]);

      if (error) throw error;

      await fetchFiles(currentPath);
    } catch (error) {
      console.error('Error deleting file:', error);
      throw error;
    }
  }, [user, currentPath, getUserPath, fetchFiles]);

  const deleteMultiple = useCallback(async (paths: string[]) => {
    if (!user) return;

    try {
      const fullPaths = paths.map(path => getUserPath(path));
      const { error } = await supabase.storage
        .from(STORAGE_BUCKET)
        .remove(fullPaths);

      if (error) throw error;

      await fetchFiles(currentPath);
    } catch (error) {
      console.error('Error deleting files:', error);
      throw error;
    }
  }, [user, currentPath, getUserPath, fetchFiles]);

  const downloadFile = useCallback(async (path: string, fileName: string) => {
    if (!user) return;

    try {
      const fullPath = getUserPath(path);
      const { data, error } = await supabase.storage
        .from(STORAGE_BUCKET)
        .download(fullPath);

      if (error) throw error;

      // Create download link
      const url = URL.createObjectURL(data);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading file:', error);
      throw error;
    }
  }, [user, getUserPath]);

  const createFolder = useCallback(async (folderName: string) => {
    if (!user) return;

    try {
      const folderPath = currentPath 
        ? `${currentPath}/${folderName}/.emptyFolderPlaceholder`
        : `${folderName}/.emptyFolderPlaceholder`;
      
      const fullPath = getUserPath(folderPath);
      
      const { error } = await supabase.storage
        .from(STORAGE_BUCKET)
        .upload(fullPath, new Blob(['']));

      if (error) throw error;

      await fetchFiles(currentPath);
    } catch (error) {
      console.error('Error creating folder:', error);
      throw error;
    }
  }, [user, currentPath, getUserPath, fetchFiles]);

  const navigateTo = useCallback((path: string) => {
    fetchFiles(path);
  }, [fetchFiles]);

  const navigateUp = useCallback(() => {
    const parentPath = currentPath.split('/').slice(0, -1).join('/');
    fetchFiles(parentPath);
  }, [currentPath, fetchFiles]);

  const moveFile = useCallback(async (fromPath: string, toPath: string) => {
    if (!user) return;

    try {
      const fullFromPath = getUserPath(fromPath);
      const fullToPath = getUserPath(toPath);

      const { error } = await supabase.storage
        .from(STORAGE_BUCKET)
        .move(fullFromPath, fullToPath);

      if (error) throw error;

      await fetchFiles(currentPath);
    } catch (error) {
      console.error('Error moving file:', error);
      throw error;
    }
  }, [user, currentPath, getUserPath, fetchFiles]);

  const renameFile = useCallback(async (oldPath: string, newName: string) => {
    if (!user) return;

    try {
      const pathParts = oldPath.split('/');
      pathParts[pathParts.length - 1] = newName;
      const newPath = pathParts.join('/');

      await moveFile(oldPath, newPath);
    } catch (error) {
      console.error('Error renaming file:', error);
      throw error;
    }
  }, [user, moveFile]);

  const getPublicUrl = useCallback((path: string) => {
    const fullPath = getUserPath(path);
    const { data } = supabase.storage
      .from(STORAGE_BUCKET)
      .getPublicUrl(fullPath);
    return data.publicUrl;
  }, [getUserPath]);

  const getSignedUrl = useCallback(async (path: string) => {
    const fullPath = getUserPath(path);
    const { data, error } = await supabase.storage
      .from(STORAGE_BUCKET)
      .createSignedUrl(fullPath, 3600);

    if (error) throw error;
    return data.signedUrl;
  }, [getUserPath]);

  return (
    <StorageContext.Provider
      value={{
        files,
        currentPath,
        loading,
        uploading,
        uploadProgress,
        stats,
        fetchFiles,
        uploadFiles,
        deleteFile,
        deleteMultiple,
        downloadFile,
        createFolder,
        navigateTo,
        navigateUp,
        moveFile,
        renameFile,
        getPublicUrl,
        getSignedUrl,
      }}
    >
      {children}
    </StorageContext.Provider>
  );
};

export const useStorage = () => {
  const context = useContext(StorageContext);
  if (context === undefined) {
    throw new Error('useStorage must be used within a StorageProvider');
  }
  return context;
};