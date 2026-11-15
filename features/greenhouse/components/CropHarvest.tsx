import { useState, useEffect } from 'react';
import { CROP_TYPES } from '../utils/constants';

interface CropHarvestProps {
  selectedCrop: 'lettuce' | 'potato';
  onHarvest: () => void;
}

export default function CropHarvest({ 
  selectedCrop, 
  onHarvest 
}: CropHarvestProps) {
  const cropDetails = selectedCrop === 'lettuce' ? CROP_TYPES.LETTUCE : CROP_TYPES.POTATO;
  
  return (
    <div className="space-y-6">
      <div className="bg-gray-700 rounded-lg p-4">
        <h3 className="font-semibold mb-2">Crop: {cropDetails.name}</h3>
        <h3 className="font-semibold mb-2">Status: READY TO HARVEST</h3>
        
        <div className="mb-4">
          <h4 className="font-semibold mb-2">Harvest Reward:</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="flex items-center">
                <span className="mr-2">🥬</span>
                +{cropDetails.harvestFood} kg Food
              </span>
              <span className="text-green-400 font-bold">+{cropDetails.harvestFood} kg</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center">
                <span className="mr-2">⭐</span>
                +{cropDetails.harvestScore} Points
              </span>
              <span className="text-yellow-400 font-bold">+{cropDetails.harvestScore} pts</span>
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <button 
            onClick={onHarvest}
            className="px-8 py-4 bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 rounded-lg font-semibold text-xl transition-all transform hover:scale-105 shadow-lg"
          >
            🌟 HARVEST
          </button>
        </div>
      </div>
    </div>
  );
}