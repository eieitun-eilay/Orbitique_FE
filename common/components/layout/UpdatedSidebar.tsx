"use client"
import { useState, useEffect } from 'react';

interface SidebarItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

interface SidebarProps {
  items: SidebarItem[];
  activeItem: string;
  onItemSelect: (id: string) => void;
}

export default function UpdatedSidebar({ items, activeItem, onItemSelect }: SidebarProps) {
  return (
    <div className="w-64 bg-gray-900 text-white h-full flex flex-col">
      <div className="p-4 border-b border-gray-700">
        <h2 className="text-xl font-bold">ORBITIQUE</h2>
        <p className="text-sm text-gray-400">Mission Control</p>
      </div>
      
      <nav className="flex-1 p-2">
        <ul className="space-y-1">
          {items.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onItemSelect(item.id)}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${activeItem === item.id ? 'bg-blue-600 text-white' : 'hover:bg-gray-800 text-gray-300'}`}
              >
                {item.icon && <span className="mr-3">{item.icon}</span>}
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-400">Mission Day</span>
          <span className="text-sm font-mono bg-gray-800 px-2 py-1 rounded">DAY 01 / 30</span>
        </div>
      </div>
    </div>
  );
}