import { useState } from 'react';
import { CROP_TYPES } from '../utils/constants';

interface CropSelectionProps {
  onSelectCrop: (crop: 'lettuce' | 'potato') => void;
}

export default function CropSelection({ 
  onSelectCrop 
}: CropSelectionProps) {
  return (
    <div className="space-y-6">
      <div className="bg-gray-700 rounded-lg p-4">
        <h3 className="font-semibold mb-2">Status: Operational</h3>
        <p className="text-gray-400 mb-4">No crops planted yet.</p>
        <p className="text-gray-400 mb-6">Select a crop to start farming.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button 
            onClick={() => onSelectCrop('lettuce')}
            className="px-6 py-4 bg-green-600 hover:bg-green-700 rounded-lg font-semibold transition-colors text-center flex items-center justify-center"
          >
            <span className="mr-2">🥬</span>
            LETTUCE
          </button>
          <button 
            onClick={() => onSelectCrop('potato')}
            className="px-6 py-4 bg-orange-600 hover:bg-orange-700 rounded-lg font-semibold transition-colors text-center flex items-center justify-center"
          >
            <span className="mr-2">🥔</span>
            POTATO
          </button>
        </div>
      </div>
    </div>
  );
}