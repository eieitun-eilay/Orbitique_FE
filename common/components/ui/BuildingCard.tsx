import { ReactNode } from 'react';

interface BuildingCardProps {
  name: string;
  status: 'active' | 'inactive' | 'building' | 'damaged';
  description?: string;
  icon?: ReactNode;
  onClick?: () => void;
}

export default function BuildingCard({ 
  name, 
  status, 
  description,
  icon,
  onClick 
}: BuildingCardProps) {
  const statusClasses = {
    active: 'bg-green-500 text-green-100',
    inactive: 'bg-gray-500 text-gray-200',
    building: 'bg-blue-500 text-blue-100',
    damaged: 'bg-red-500 text-red-100'
  };
  
  const statusText = {
    active: 'OPERATIONAL',
    inactive: 'INACTIVE',
    building: 'BUILDING...',
    damaged: 'DAMAGED'
  };
  
  return (
    <div 
      className={`bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-gray-600 transition-colors cursor-pointer ${onClick ? 'hover:bg-gray-750' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold">{name}</h3>
        <span className={`px-2 py-1 rounded text-xs font-medium ${statusClasses[status]}`}>
          {statusText[status]}
        </span>
      </div>
      
      {description && (
        <p className="text-sm text-gray-400 mb-3">{description}</p>
      )}
      
      {icon && (
        <div className="flex justify-center mt-2">
          {icon}
        </div>
      )}
    </div>
  );
}