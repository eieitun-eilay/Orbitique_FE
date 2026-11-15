import { useState, useEffect } from 'react';

interface ResourceDisplayProps {
  title: string;
  value: number;
  unit: string;
  consumption?: number;
}

export default function ResourceDisplay({ 
  title, 
  value, 
  unit, 
  consumption 
}: ResourceDisplayProps) {
  return (
    <div className="bg-gray-700 rounded-lg p-4">
      <h3 className="font-semibold mb-2">{title}</h3>
      <div className="text-2xl font-bold mb-1">{value} {unit}</div>
      {consumption !== undefined && (
        <div className="text-sm text-gray-400">
          {consumption > 0 ? '+' : ''}{consumption} {unit}/day
        </div>
      )}
    </div>
  );
}