import { useState, useEffect, useCallback } from 'react';
import { CROP_TYPES, CropType } from '../utils/constants';
import { usePlantCrop } from '../hooks';
import { useHarvestCrop } from '../hooks';
import CropSelection from './CropSelection';
import CropPlanting from './CropPlanting';
import CropHarvest from './CropHarvest';
import { getInsufficientResources } from '../utils';

interface GreenhouseModalProps {
  isOpen: boolean;
  onClose: () => void;
  missionId: string | undefined;
  buildingId: string;
  // Resource data for checking availability
  water: number;
  energy: number;
}

export default function GreenhouseModal({ 
  isOpen, 
  onClose, 
  missionId, 
  buildingId,
  water,
  energy 
}: GreenhouseModalProps) {

  const [selectedCrop, setSelectedCrop] = useState<'lettuce' | 'potato' | null>(null);
  const [cropState, setCropState] = useState<'empty' | 'selecting' | 'growing' | 'ready'>('empty');
  

  

  
  // Plant crop mutation
  const { 
    mutate: plantCrop, 
    isPending: isPlanting 
  } = usePlantCrop(missionId, buildingId);
  
  // Harvest crop mutation
  const { 
    mutate: harvestCrop, 
    isPending: isHarvesting 
  } = useHarvestCrop(missionId, buildingId);
  
  // Initialize crop state to empty by default
  useEffect(() => {
    if (isOpen) {
      setCropState('empty');
    }
  }, [isOpen]);
  
  const handleSelectCrop = (crop: 'lettuce' | 'potato') => {
    setSelectedCrop(crop);
    setCropState('selecting');
  };
  
  const handleConfirmPlant = useCallback(() => {
    console.log('[DEBUG] handleConfirmPlant called');
    console.log('[DEBUG] selectedCrop:', selectedCrop);
    console.log('[DEBUG] missionId:', missionId);
    console.log('[DEBUG] buildingId:', buildingId);
    console.log('[DEBUG] water:', water);
    console.log('[DEBUG] energy:', energy);
    
    if (!selectedCrop || !missionId) {
      console.warn('[DEBUG] handleConfirmPlant aborted: missing required parameters');
      return;
    }
    
    // Check resources before planting
    const cropDetails = selectedCrop === 'lettuce' ? CROP_TYPES.LETTUCE : CROP_TYPES.POTATO;
    
    if (water < cropDetails.plantingWater || energy < cropDetails.plantingEnergy) {
      // Show error or handle insufficient resources
      console.warn('[DEBUG] Insufficient resources to plant crop');
      console.log('[DEBUG] Required water:', cropDetails.plantingWater, 'available:', water);
      console.log('[DEBUG] Required energy:', cropDetails.plantingEnergy, 'available:', energy);
      return;
    }
    
    console.log('[DEBUG] Calling plantCrop API with:', { crop_type: selectedCrop });
    
    // Call API to plant crop
    plantCrop({ crop_type: selectedCrop });
    
    // Reset state
    setSelectedCrop(null);
    setCropState('selecting');
  }, [selectedCrop, water, energy, missionId, buildingId, plantCrop]);
  
  const handleHarvest = useCallback(() => {
    if (!missionId || !buildingId) return;
    
    // Call API to harvest crop
    harvestCrop();
  }, [missionId, buildingId, harvestCrop]);
  
  const handleCancel = () => {
    if (cropState === 'selecting') {
      setCropState('empty');
      setSelectedCrop(null);
    }
  };
  
  // Get crop details
  const getCropDetails = () => {
    if (!selectedCrop) return null;
    
    if (selectedCrop === 'lettuce') {
      return CROP_TYPES.LETTUCE;
    } else if (selectedCrop === 'potato') {
      return CROP_TYPES.POTATO;
    }
    
    return null;
  };
  
  const cropDetails = getCropDetails();
  
  if (!isOpen) return null;
  

  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">GREENHOUSE</h2>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-white"
            >
              ✕
            </button>
          </div>
          
          {/* State A - Empty Greenhouse */}
          {cropState === 'empty' && (
            <CropSelection onSelectCrop={handleSelectCrop} />
          )}
          
          {/* State B - Select Crop */}
          {cropState === 'selecting' && cropDetails && (
            <CropPlanting 
              selectedCrop={selectedCrop!} 
              onConfirm={handleConfirmPlant} 
              onCancel={handleCancel} 
              water={water}
              energy={energy}
            />
          )}
          
          {/* State C - Crop Growing (simplified) */}
          {cropState === 'growing' && (
            <div className="space-y-6">
              <div className="bg-gray-700 rounded-lg p-4">
                <h3 className="font-semibold mb-2">Crop: {cropDetails?.name}</h3>
                <h3 className="font-semibold mb-2">Status: GROWING</h3>
                
                <div className="text-center py-4">
                  <p className="text-red-400 font-semibold">HARVEST NOT READY</p>
                </div>
              </div>
            </div>
          )}
          
          {/* State D - Ready to Harvest */}
          {cropState === 'ready' && (
            <CropHarvest 
              selectedCrop={selectedCrop!}
              onHarvest={handleHarvest} 
            />
          )}
        </div>
      </div>
    </div>
  );
}