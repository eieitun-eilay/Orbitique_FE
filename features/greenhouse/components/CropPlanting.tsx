import { useState, useEffect } from 'react';
import { CROP_TYPES } from '../utils/constants';
import { getInsufficientResources } from '../utils';

interface CropPlantingProps {
  selectedCrop: 'lettuce' | 'potato';
  onConfirm: () => void;
  onCancel: () => void;
  water: number;
  energy: number;
}

export default function CropPlanting({ 
  selectedCrop, 
  onConfirm, 
  onCancel,
  water,
  energy
}: CropPlantingProps & { water: number; energy: number }) {
  const cropDetails = selectedCrop === 'lettuce' ? CROP_TYPES.LETTUCE : CROP_TYPES.POTATO;
  
  const insufficientResources = getInsufficientResources({ water, energy, crop: selectedCrop });
  
  return (
    <div className="space-y-6">
      <div className="bg-gray-700 rounded-lg p-4">
        <h3 className="font-semibold mb-2">PLANT {cropDetails.name.toUpperCase()}</h3>
        <p className="text-gray-400 mb-4">Growing Time: {cropDetails.growingTime} Days</p>
        
        <div className="mb-4">
          <h4 className="font-semibold mb-2">Required Resources:</h4>
          <div className="space-y-1">
            <div className="flex justify-between">
              <span>Water:</span>
              <span>{cropDetails.plantingWater} L</span>
            </div>
            <div className="flex justify-between">
              <span>Energy:</span>
              <span>{cropDetails.plantingEnergy} kWh</span>
            </div>
          </div>
        </div>
        
        <div className="mb-4">
          <h4 className="font-semibold mb-2">Harvest Reward:</h4>
          <div className="space-y-1">
            <div className="flex justify-between">
              <span>Food:</span>
              <span>{cropDetails.harvestFood} kg</span>
            </div>
            <div className="flex justify-between">
              <span>Score:</span>
              <span>{cropDetails.harvestScore} Points</span>
            </div>
          </div>
        </div>
        
        {insufficientResources.length > 0 && (
          <div className="mb-4 p-3 bg-red-900/30 border border-red-700 rounded-lg">
            <p className="text-red-300 font-semibold mb-2">Insufficient Resources:</p>
            <ul className="text-red-400 text-sm list-disc pl-5 space-y-1">
              {insufficientResources.map((resource, index) => (
                <li key={index}>{resource}</li>
              ))}
            </ul>
          </div>
        )}
        
        <div className="flex gap-4">
          <button 
            onClick={onCancel}
            className="px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded-lg font-semibold transition-colors"
          >
            CANCEL
          </button>
          <button 
            onClick={onConfirm}
            disabled={insufficientResources.length > 0}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${insufficientResources.length > 0 ? 'bg-gray-700 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            CONFIRM PLANT
          </button>
        </div>
      </div>
    </div>
  );
}