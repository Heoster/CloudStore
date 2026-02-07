// src/components/Layout/Sidebar.tsx
import React, { useState } from 'react';
import { 
  Home, 
  Image, 
  Video, 
  Music, 
  FileText,
  Star,
  Trash2,
  Settings,
  ChevronRight
} from 'lucide-react';

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
  badge?: number;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, label, active, onClick, badge }) => (
  <button
    onClick={onClick}
    className={`
      w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left
      transition-all duration-200 group
      ${active 
        ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 shadow-sm' 
        : 'text-gray-700 hover:bg-gray-50'
      }
    `}
  >
    <div className="flex items-center gap-3">
      <div className={`
        ${active ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-700'}
        transition-colors
      `}>
        {icon}
      </div>
      <span className={`font-medium ${active ? 'text-blue-700' : 'text-gray-700'}`}>
        {label}
      </span>
    </div>
    {badge !== undefined && badge > 0 && (
      <span className="px-2 py-0.5 text-xs font-semibold bg-blue-100 text-blue-700 rounded-full">
        {badge}
      </span>
    )}
    {active && (
      <ChevronRight className="w-4 h-4 text-blue-600" />
    )}
  </button>
);

export const Sidebar: React.FC = () => {
  const [activeItem, setActiveItem] = useState('all');

  return (
    <aside className="hidden md:block w-64 bg-white/60 backdrop-blur-sm border-r border-gray-200/50 h-[calc(100vh-64px)] sticky top-16 overflow-y-auto">
      <nav className="p-4 space-y-1">
        <SidebarItem 
          icon={<Home className="w-5 h-5" />} 
          label="All Files" 
          active={activeItem === 'all'}
          onClick={() => setActiveItem('all')}
        />
        
        <div className="pt-2 pb-1">
          <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            File Types
          </p>
        </div>
        
        <SidebarItem 
          icon={<Image className="w-5 h-5" />} 
          label="Images" 
          active={activeItem === 'images'}
          onClick={() => setActiveItem('images')}
          badge={0}
        />
        <SidebarItem 
          icon={<Video className="w-5 h-5" />} 
          label="Videos" 
          active={activeItem === 'videos'}
          onClick={() => setActiveItem('videos')}
          badge={0}
        />
        <SidebarItem 
          icon={<Music className="w-5 h-5" />} 
          label="Audio" 
          active={activeItem === 'audio'}
          onClick={() => setActiveItem('audio')}
          badge={0}
        />
        <SidebarItem 
          icon={<FileText className="w-5 h-5" />} 
          label="Documents" 
          active={activeItem === 'documents'}
          onClick={() => setActiveItem('documents')}
          badge={0}
        />
        
        <div className="border-t border-gray-200 my-3" />
        
        <SidebarItem 
          icon={<Star className="w-5 h-5" />} 
          label="Starred" 
          active={activeItem === 'starred'}
          onClick={() => setActiveItem('starred')}
        />
        <SidebarItem 
          icon={<Trash2 className="w-5 h-5" />} 
          label="Trash" 
          active={activeItem === 'trash'}
          onClick={() => setActiveItem('trash')}
        />
        
        <div className="border-t border-gray-200 my-3" />
        
        <SidebarItem 
          icon={<Settings className="w-5 h-5" />} 
          label="Settings" 
          active={activeItem === 'settings'}
          onClick={() => setActiveItem('settings')}
        />
      </nav>
    </aside>
  );
};