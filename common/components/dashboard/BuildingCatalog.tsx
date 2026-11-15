"use client"
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useBuildingList } from '@/features/mission/hooks';

interface Building {
  id: string;
  name: string;
  description: string;
  cost: number;
  credits: number;
  icon?: string;
  category: 'energy' | 'life-support' | 'resource' | 'habitation';
}

export default function BuildingCatalog() {
  const params = useParams();
  const missionId = params.missionId as string | undefined;
  
  const { data: buildings, isLoading, isError, error } = useBuildingList(missionId);
  
  // Map API building data to our Building interface
  const buildingCatalog = buildings ? buildings.map(building => ({
    id: building.id.toString(),
    name: building.building_type,
    description: `Level ${building.level} ${building.building_type} - Status: ${building.status}`,
    cost: building.quantity || 10,
    credits: 100,
    category: building.building_type.toLowerCase().includes('energy') ? 'energy' as const : 
              building.building_type.toLowerCase().includes('oxygen') || building.building_type.toLowerCase().includes('food') || building.building_type.toLowerCase().includes('water') ? 'life-support' as const : 
              building.building_type.toLowerCase().includes('storage') ? 'resource' as const : 'habitation' as const
  })) : [];
  
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null);
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-400">Loading building catalog...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 text-2xl mb-2">❌</div>
          <p className="text-gray-400 mb-2">Failed to load building catalog</p>
          <p className="text-sm text-gray-500">{error?.message}</p>
          <button 
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!buildings) {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400">No building data available</p>
          <p className="text-sm text-gray-500 mt-2">Please check if a valid mission ID is provided in the URL</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold">ORBITIQUE</h1>
            <p className="text-gray-400">BUILDING CATALOG</p>
          </div>
          <button 
            onClick={() => window.history.back()}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
          >
            BACK
          </button>
        </div>
        

        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {buildingCatalog.map((building) => (
            <div 
              key={building.id} 
              className={`bg-gray-800 rounded-xl p-6 border-2 transition-all cursor-pointer ${selectedBuilding?.id === building.id ? 'border-blue-500 bg-gray-750' : 'border-gray-700 hover:border-gray-600'}`}
              onClick={() => setSelectedBuilding(building)}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold">{building.name}</h3>
                <span className="bg-blue-600 text-white px-2 py-1 rounded text-sm font-semibold">
                  {building.cost} CREDITS
                </span>
              </div>
              
              <p className="text-gray-400 mb-4">{building.description}</p>
              
                <div className="flex justify-between items-center">
                <span className="text-sm text-gray-400 capitalize">{building.category}</span>
                <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
                  VIEW DETAILS
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Building Details Modal */}
        {selectedBuilding && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold">{selectedBuilding.name}</h2>
                  <button 
                    onClick={() => setSelectedBuilding(null)}
                    className="text-gray-400 hover:text-white"
                  >
                    ✕
                  </button>
                </div>
                
                <p className="text-gray-300 mb-6">{selectedBuilding.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-700 rounded-lg p-4">
                    <h3 className="font-semibold mb-2">COST</h3>
                    <p className="text-2xl font-bold text-blue-400">{selectedBuilding.cost} CREDITS</p>
                  </div>
                  <div className="bg-gray-700 rounded-lg p-4">
                    <h3 className="font-semibold mb-2">CATEGORY</h3>
                    <p className="text-xl capitalize">{selectedBuilding.category}</p>
                  </div>
                </div>
                
                <div className="flex justify-center space-x-4">
                  <button 
                    onClick={() => setSelectedBuilding(null)}
                    className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition-colors"
                  >
                    CANCEL
                  </button>
                  <button 
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors"
                  >
                    CONFIRM BUILD
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}