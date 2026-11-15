import { ReactNode } from 'react';

interface ResourceCardProps {
  title: string;
  value: string;
  unit?: string;
  consumption?: string;
  icon?: ReactNode;
  color?: 'blue' | 'green' | 'red' | 'yellow';
}

export default function ResourceCard({ 
  title, 
  value, 
  unit = '',
  consumption,
  icon,
  color = 'blue' 
}: ResourceCardProps) {
  const colorClasses = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    yellow: 'bg-yellow-500'
  };
  
  return (
    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-gray-600 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-300">{title}</h3>
        {icon && <div className={`${colorClasses[color]} w-6 h-6 rounded flex items-center justify-center text-white text-xs`}>{icon}</div>}
      </div>
      
      <div className="text-2xl font-bold mb-1">
        {value} <span className="text-sm font-normal text-gray-400">{unit}</span>
      </div>
      
      {consumption && (
        <div className="text-xs text-gray-400">
          {consumption}
        </div>
      )}
    </div>
  );
}