"use client"

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import BuildingCard from '@/common/components/ui/BuildingCard';
import EnhancedResourceCard from '@/common/components/ui/EnhancedResourceCard';
import { getResourceState } from '@/common/utils/resourceState';
import { useBuildingList } from '@/features/mission/hooks';
import { GreenhouseModal } from '@/features/greenhouse/components';

export default function BaseManagement() {
  const [selectedBuilding, setSelectedBuilding] = useState<string | null>(null);
  
  // Current resource values - these would come from game state in production
  const resources = {
    water: 500,
    energy: 800,
    food: 450,
    oxygen: 300
  };
  
  const params = useParams();
  const [missionId, setMissionId] = useState<string | undefined>(undefined);

  useEffect(() => {
    // Get missionId from URL search parameters
    const urlParams = new URLSearchParams(window.location.search);
    const searchMissionId = urlParams.get('missionId');
    
    if (typeof params.missionId === 'string') {
      setMissionId(params.missionId);
    } else if (typeof searchMissionId === 'string') {
      setMissionId(searchMissionId);
    }
  }, [params.missionId]);
  
  const { data: buildings, isLoading, isError, error } = useBuildingList(missionId);
  
  // Find greenhouse building from the API response
  const greenhouseBuilding = buildings?.find(
    (building) => building.building_type.toLowerCase() === 'greenhouse'
  );
  
  // Mock base map buildings - these would come from a separate endpoint in production
  const baseMapBuildings = [
    { id: 'solar', name: 'SOLAR', position: 'top-left' },
    { id: 'greenhouse', name: 'GREENHOUSE', position: 'top-right' },
    { id: 'oxygen', name: 'OXYGEN', position: 'middle-left' },
    { id: 'water', name: 'WATER RECYCLER', position: 'middle-right' },
    { id: 'storage', name: 'STORAGE', position: 'bottom-center' }
  ];
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-400">Loading building list...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 text-2xl mb-2">❌</div>
          <p className="text-gray-400 mb-2">Failed to load building list</p>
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
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold">ORBITIQUE</h1>
            <p className="text-gray-400">Day 01 / 30</p>
          </div>
          <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
            ⚙
          </button>
        </div>
        
        <h2 className="text-3xl font-bold mb-12 text-center">BASE MANAGEMENT</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 h-full">
              <h2 className="text-xl font-bold mb-4">NAVIGATION</h2>
              
              <nav className="space-y-2">
                <a href="/mission-control" className="block px-4 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                  Overview
                </a>
                <a href="/base-management" className="block px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold transition-colors">
                  Base
                </a>
                <a href="/resources" className="block px-4 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                  Resources
                </a>
                <a href="/events" className="block px-4 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                  Events
                </a>
                <a href="/reports" className="block px-4 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                  Reports
                </a>
                <a href="/rewards" className="block px-4 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                  Rewards
                </a>
              </nav>
              
              <div className="mt-6 pt-4 border-t border-gray-700">
                <h3 className="font-semibold mb-2">MISSION STATUS</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Day</span>
                    <span>01 / 30</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Crew</span>
                    <span>3 Astronauts</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Status</span>
                    <span className="text-green-400">ACTIVE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h3 className="text-xl font-semibold mb-6">BASE STATUS</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <h4 className="font-semibold mb-2">Operational Status</h4>
                  <div className="text-2xl font-bold">5 / 5</div>
                  <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                    <div className="bg-green-500 h-2 rounded-full w-full"></div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Damaged Buildings</h4>
                  <div className="text-2xl font-bold">0 / 5</div>
                  <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                    <div className="bg-green-500 h-2 rounded-full w-full"></div>
                  </div>
                </div>
              </div>
              
              {/* Base Map */}
              <div className="mb-8">
                <h4 className="font-semibold mb-4">BASE MAP</h4>
                <div className="bg-gray-700 rounded-lg p-6 border border-gray-600 relative">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-1">
                      <div className="text-center">
                        <button 
                          onClick={() => setSelectedBuilding('solar')}
                          className="inline-block bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-semibold mb-2 hover:bg-blue-700 transition-colors"
                        >
                          SOLAR
                        </button>
                        <div className="text-xs text-gray-400">Panel</div>
                      </div>
                    </div>
                    <div className="col-span-1">
                      <div className="text-center">
                        <button 
                          onClick={() => setSelectedBuilding('greenhouse')}
                          className="inline-block bg-green-600 text-white px-3 py-2 rounded-lg text-sm font-semibold mb-2 hover:bg-green-700 transition-colors"
                        >
                          GREENHOUSE
                        </button>
                        <div className="text-xs text-gray-400">Farm</div>
                      </div>
                    </div>
                    <div className="col-span-1"></div>
                    
                    <div className="col-span-1">
                      <div className="text-center">
                        <button 
                          onClick={() => setSelectedBuilding('oxygen')}
                          className="inline-block bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-semibold mb-2 hover:bg-red-700 transition-colors"
                        >
                          OXYGEN
                        </button>
                        <div className="text-xs text-gray-400">Generator</div>
                      </div>
                    </div>
                    <div className="col-span-1">
                      <div className="text-center">
                        <button 
                          onClick={() => setSelectedBuilding('water')}
                          className="inline-block bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-semibold mb-2 hover:bg-blue-700 transition-colors"
                        >
                          WATER RECYCLER
                        </button>
                        <div className="text-xs text-gray-400">System</div>
                      </div>
                    </div>
                    <div className="col-span-1"></div>
                    
                    <div className="col-span-1"></div>
                    <div className="col-span-1">
                      <div className="text-center">
                        <button 
                          onClick={() => setSelectedBuilding('storage')}
                          className="inline-block bg-purple-600 text-white px-3 py-2 rounded-lg text-sm font-semibold mb-2 hover:bg-purple-700 transition-colors"
                        >
                          STORAGE
                        </button>
                        <div className="text-xs text-gray-400">Facility</div>
                      </div>
                    </div>
                    <div className="col-span-1"></div>
                  </div>
                </div>
              </div>
              
              {/* Buildings List */}
              <div className="mb-8">
                <h4 className="font-semibold mb-4">BUILDINGS</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {buildings && buildings.map((building) => (
                    <BuildingCard 
                      key={building.id} 
                      name={building.building_type} 
                      status={building.status as any} 
                      description={`Level ${building.level} • Status: ${building.status}`} 
                      onClick={() => setSelectedBuilding(building.id.toString())}
                    />
                  ))}
                </div>
              </div>
                              
              {/* Resource Status */}
              <div className="mb-8">
                <h4 className="font-semibold mb-4">RESOURCE STATUS</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <EnhancedResourceCard 
                    title="WATER" 
                    value={resources.water} 
                    unit="L" 
                    consumption={-15} 
                    state={getResourceState(resources.water, 'water')} 
                  />
                  <EnhancedResourceCard 
                    title="OXYGEN" 
                    value={resources.oxygen} 
                    unit="kg" 
                    consumption={-10} 
                    state={getResourceState(resources.oxygen, 'oxygen')} 
                  />
                  <EnhancedResourceCard 
                    title="FOOD" 
                    value={resources.food} 
                    unit="kg" 
                    consumption={-12} 
                    state={getResourceState(resources.food, 'food')} 
                  />
                  <EnhancedResourceCard 
                    title="ENERGY" 
                    value={resources.energy} 
                    unit="kW" 
                    consumption={+20} 
                    state={getResourceState(resources.energy, 'energy')} 
                  />
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors">
                  + BUILD NEW FACILITY
                </button>
                <button className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-semibold transition-colors">
                  PREPARE NEXT DAY
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Building Details Modal */}
        {selectedBuilding && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold">{buildings.find(b => b.id.toString() === selectedBuilding)?.building_type}</h2>
                  <button 
                    onClick={() => setSelectedBuilding(null)}
                    className="text-gray-400 hover:text-white"
                  >
                    ✕
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="bg-gray-700 rounded-lg p-4">
                    <h3 className="font-semibold mb-2">STATUS</h3>
                    <div className="text-lg">{buildings.find(b => b.id.toString() === selectedBuilding)?.status || 'Unknown'}</div>
                    <div className="text-sm text-gray-400 mt-1">Level {buildings.find(b => b.id.toString() === selectedBuilding)?.level || '1'} • Status: {buildings.find(b => b.id.toString() === selectedBuilding)?.status || 'Unknown'}</div>
                  </div>
                  
                  <div className="bg-gray-700 rounded-lg p-4">
                    <h3 className="font-semibold mb-2">EFFECT</h3>
                    <div className="text-lg">Reduces net water consumption</div>
                    <div className="text-sm text-gray-400 mt-1">Daily impact: -15 L</div>
                  </div>
                  
                  <div className="bg-gray-700 rounded-lg p-4">
                    <h3 className="font-semibold mb-2">LEVEL</h3>
                    <div className="text-lg">{buildings.find(b => b.id.toString() === selectedBuilding)?.level || '1'}</div>
                    <div className="text-sm text-gray-400 mt-1">Upgrade available</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-gray-700 rounded-lg p-4">
                    <h3 className="font-semibold mb-2">UPGRADE</h3>
                    <div className="text-lg text-blue-400">15 Credits</div>
                    <div className="text-sm text-gray-400 mt-1">+10 L/day reduction</div>
                    <button className="mt-3 w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-semibold transition-colors">
                      UPGRADE
                    </button>
                  </div>
                  
                  <div className="bg-gray-700 rounded-lg p-4">
                    <h3 className="font-semibold mb-2">REPAIR</h3>
                    <div className="text-lg text-green-400">Not required</div>
                    <div className="text-sm text-gray-400 mt-1">All systems operational</div>
                    <button className="mt-3 w-full px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm font-semibold transition-colors">
                      REPAIR
                    </button>
                  </div>
                  
                  <div className="bg-gray-700 rounded-lg p-4">
                    <h3 className="font-semibold mb-2">CLOSE</h3>
                    <div className="text-lg text-gray-400">Exit details</div>
                    <div className="text-sm text-gray-400 mt-1">Return to base management</div>
                    <button 
                      onClick={() => setSelectedBuilding(null)}
                      className="mt-3 w-full px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded-lg text-sm font-semibold transition-colors"
                    >
                      CLOSE
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Greenhouse Modal */}
        {selectedBuilding === 'greenhouse' && greenhouseBuilding && (
          <GreenhouseModal 
            isOpen={true} 
            onClose={() => setSelectedBuilding(null)} 
            missionId={missionId}
            buildingId={`${greenhouseBuilding.id}`}
            water={resources.water}
            energy={resources.energy}
          />
        )}
      </div>
    </div>
  );
}