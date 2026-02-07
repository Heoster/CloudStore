// src/App.tsx
import React from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { StorageProvider } from './contexts/StorageContext';
import { ProtectedRoute } from './components/Auth/ProtectedRoutes';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { DropZone } from './components/Storage/DropZone';
import { FolderBreadcrumb } from './components/Storage/FolderBreadcrumb';
import { StorageStats } from './components/Storage/StorageStats';
import { FileGrid } from './components/Storage/FileGrid';
import { ToastContainer } from './components/UI/Toast';
import { useToast } from './hooks/useToast';

const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { toasts, removeToast } = useToast();
  return (
    <>
      {children}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </>
  );
};

const Dashboard: React.FC = () => {
  const hasSupabaseConfig = !!(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY);

  return (
    <StorageProvider>
      <ToastProvider>
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/20">
          {!hasSupabaseConfig && (
            <div className="bg-yellow-50 border-b border-yellow-200 px-4 py-3">
              <div className="max-w-7xl mx-auto flex items-center gap-2 text-yellow-800">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <p className="text-sm font-medium">
                  Supabase not configured. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file.
                </p>
              </div>
            </div>
          )}
          <Header />
          <div className="flex">
            <Sidebar />
            <main className="flex-1 p-4 sm:p-6 lg:p-8">
              <div className="max-w-7xl mx-auto">
                <div className="mb-6">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">My Files</h1>
                  <p className="text-gray-600">Manage and organize your files in the cloud</p>
                </div>
                <StorageStats />
                <DropZone />
                <FolderBreadcrumb />
                <FileGrid />
              </div>
            </main>
          </div>
        </div>
      </ToastProvider>
    </StorageProvider>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    </AuthProvider>
  );
};

export default App;