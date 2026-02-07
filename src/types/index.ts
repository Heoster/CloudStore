// src/types/index.ts
export interface User {
  id: string;
  email: string;
  created_at: string;
}

export interface FileObject {
  id: string;
  name: string;
  path: string;
  size: number;
  mimeType: string;
  isFolder: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface StorageStats {
  totalFiles: number;
  totalSize: number;
  folderCount: number;
}

export interface UploadProgress {
  fileName: string;
  progress: number;
  status: 'uploading' | 'completed' | 'error';
  error?: string;
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}