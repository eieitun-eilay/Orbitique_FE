import { useState, useEffect } from 'react';
import { useGreenhouseStatus } from '../hooks';
import { GreenhouseResponse } from '@/types/api';
import { CROP_TYPES } from '../utils/constants';

interface GreenhouseStatusProps {
  missionId: string | undefined;
  buildingId: string | undefined;
}

export default function GreenhouseStatus({ 
  missionId, 
  buildingId 
}: GreenhouseStatusProps) {
  const { data: greenhouseData, isLoading, isError } = useGreenhouseStatus(missionId, buildingId);
  
  // Calculate progress percentage
  const getProgressPercentage = () => {
    if (!greenhouseData || !greenhouseData.greenhouse_status || !greenhouseData.greenhouse_status.crop_type || !greenhouseData.greenhouse_status.total_growth_days || greenhouseData.greenhouse_status.total_growth_days === 0 || greenhouseData.greenhouse_status.growth_progress === undefined) return 0;
    return Math.min(100, Math.round((greenhouseData.greenhouse_status.growth_progress / greenhouseData.greenhouse_status.total_growth_days) * 100));
  };
  
  // Get crop details
  const getCropDetails = () => {
    if (!greenhouseData || !greenhouseData.greenhouse_status || !greenhouseData.greenhouse_status.crop_type) return null;
    
    const cropType = greenhouseData.greenhouse_status.crop_type;
    
    if (cropType === 'lettuce') {
      return CROP_TYPES.LETTUCE;
    } else if (cropType === 'potato') {
      return CROP_TYPES.POTATO;
    }
    
    return null;
  };
  
  const cropDetails = getCropDetails();
  
  if (isLoading) {
    return (
      <div className="bg-gray-700 rounded-lg p-4">
        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500 mx-auto"></div>
      </div>
    );
  }
  
  if (isError || !greenhouseData) {
    return (
      <div className="bg-gray-700 rounded-lg p-4">
        <p className="text-red-400">Error loading greenhouse status</p>
      </div>
    );
  }
  
  // State A - Empty Greenhouse
  if (!greenhouseData.greenhouse_status || !greenhouseData.greenhouse_status.crop_type) {
    return (
      <div className="bg-gray-700 rounded-lg p-4">
        <h3 className="font-semibold mb-2">Status: Operational</h3>
        <p className="text-gray-400 mb-4">No crops planted yet.</p>
        <p className="text-gray-400 mb-6">Select a crop to start farming.</p>
      </div>
    );
  }
  
  // State C - Crop Growing
  if (greenhouseData.greenhouse_status?.crop_type && greenhouseData.greenhouse_status.growth_progress !== undefined && greenhouseData.greenhouse_status.total_growth_days !== undefined && greenhouseData.greenhouse_status.growth_progress < greenhouseData.greenhouse_status.total_growth_days) {
    return (
      <div className="bg-gray-700 rounded-lg p-4">
        <h3 className="font-semibold mb-2">Crop: {cropDetails?.name}</h3>
        <h3 className="font-semibold mb-2">Status: GROWING</h3>
        
        <div className="mb-4">
          <p className="text-gray-400 mb-2">Growth Progress: {greenhouseData.greenhouse_status?.growth_progress} / {greenhouseData.greenhouse_status?.total_growth_days} Days</p>
          
          <div className="w-full bg-gray-600 rounded-full h-3 mt-2">
            <div 
              className="bg-green-500 h-3 rounded-full" 
              style={{ width: `${getProgressPercentage()}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-400 mt-1">{getProgressPercentage()}%</p>
        </div>
        
        <p className="text-gray-400 mb-2">Expected Harvest: Day {greenhouseData.greenhouse_status?.expected_harvest_day}</p>
        
        <div className="text-center py-4">
          <p className="text-red-400 font-semibold">HARVEST NOT READY</p>
        </div>
      </div>
    );
  }
  
  // State D - Ready to Harvest
  if (greenhouseData.greenhouse_status?.crop_type && greenhouseData.greenhouse_status.growth_progress !== undefined && greenhouseData.greenhouse_status.total_growth_days !== undefined && greenhouseData.greenhouse_status.growth_progress >= greenhouseData.greenhouse_status.total_growth_days) {
    return (
      <div className="bg-gray-700 rounded-lg p-4">
        <h3 className="font-semibold mb-2">Crop: {cropDetails?.name}</h3>
        <h3 className="font-semibold mb-2">Status: READY TO HARVEST</h3>
        
        <div className="mb-4">
          <h4 className="font-semibold mb-2">Harvest Reward:</h4>
          <div className="space-y-1">
            <div className="flex justify-between">
              <span>+{cropDetails?.harvestFood} kg Food</span>
            </div>
            <div className="flex justify-between">
              <span>+{cropDetails?.harvestScore} Points</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  return null;
}