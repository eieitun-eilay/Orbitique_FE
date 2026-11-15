import { useState } from 'react';

interface NavigationItem {
  id: string;
  label: string;
  href: string;
}

interface NavigationProps {
  items: NavigationItem[];
  activeId?: string;
}

export default function Navigation({ items, activeId }: NavigationProps) {
  return (
    <nav className="flex space-x-6">
      {items.map((item) => (
        <a
          key={item.id}
          href={item.href}
          className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeId === item.id ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}