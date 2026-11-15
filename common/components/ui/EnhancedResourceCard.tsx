import { ReactNode } from 'react';

interface EnhancedResourceCardProps {
  title: string;
  value: number;
  unit: string;
  consumption?: number;
  icon?: ReactNode;
  state: 'healthy' | 'warning' | 'critical' | 'unavailable';
}

export default function EnhancedResourceCard({ 
  title, 
  value, 
  unit, 
  consumption,
  icon,
  state 
}: EnhancedResourceCardProps) {
  // Determine color classes based on state
  const stateClasses = {
    healthy: 'bg-green-500 text-green-100',
    warning: 'bg-yellow-500 text-yellow-100',
    critical: 'bg-red-500 text-red-100',
    unavailable: 'bg-gray-500 text-gray-200'
  };
  
  const stateText = {
    healthy: 'HEALTHY',
    warning: 'WARNING',
    critical: 'CRITICAL',
    unavailable: 'UNAVAILABLE'
  };
  
  // Format value for display
  const formatValue = (val: number): string => {
    if (val >= 1000) {
      return `${Math.round(val / 100) / 10} ${unit}`;
    }
    return `${Math.round(val)} ${unit}`;
  };
  
  return (
    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-gray-600 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-300">{title}</h3>
        {icon && (
          <div className={`${stateClasses[state]} w-6 h-6 rounded flex items-center justify-center text-white text-xs`}>
            {icon}
          </div>
        )}
      </div>
      
      <div className="text-2xl font-bold mb-1">
        {formatValue(value)}
      </div>
      
      {consumption !== undefined && (
        <div className="text-xs text-gray-400">
          {consumption > 0 ? '+' : ''}{consumption} {unit}/day
        </div>
      )}
      
      <div className="mt-3">
        <span className={`px-2 py-1 rounded text-xs font-medium ${stateClasses[state]}`}>
          {stateText[state]}
        </span>
      </div>
    </div>
  );
}