'use client'
import { ReactNode, useState } from 'react';
import UpdatedSidebar from './UpdatedSidebar';

interface AppLayoutProps {
  children: ReactNode;
}

export default function UpdatedAppLayout({ children }: AppLayoutProps) {
  const [activeSidebarItem, setActiveSidebarItem] = useState('overview');
  
  const sidebarItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'base', label: 'Base' },
    { id: 'resources', label: 'Resources' },
    { id: 'events', label: 'Events' },
    { id: 'reports', label: 'Reports' },
    { id: 'rewards', label: 'Rewards' }
  ];
  
  const handleSidebarSelect = (id: string) => {
    setActiveSidebarItem(id);
  };
  
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      {/* Header */}
      <header className="bg-gray-900 text-white p-4 flex items-center justify-between border-b border-gray-700">
        <div>
          <h1 className="text-xl font-bold">ORBITIQUE</h1>
          <div className="flex items-center space-x-4 text-sm text-gray-300">
            <span>MISSION: LUNAR-001</span>
            <span>DAY 01 / 30</span>
            <span>CREW: 3 ASTRONAUTS</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
            PAUSE
          </button>
        </div>
      </header>
      
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <UpdatedSidebar 
          items={sidebarItems} 
          activeItem={activeSidebarItem} 
          onItemSelect={handleSidebarSelect} 
        />
        
        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}