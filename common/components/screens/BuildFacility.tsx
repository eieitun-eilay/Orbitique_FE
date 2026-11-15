"use client"

import { useState } from 'react';
import EnhancedResourceCard from '@/common/components/ui/EnhancedResourceCard';
import { getResourceState } from '@/common/utils/resourceState';

interface Building {
  id: string;
  name: string;
  description: string;
  effect: string;
  cost: {
    water: number;
    energy: number;
    food: number;
  };
}

export default function BuildFacility() {
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  
  // Mock building data
  const buildings: Building[] = [
    {
      id: 'solar',
      name: 'Solar Panel',
      description: 'Increases Energy production',
      effect: 'Generates energy from sunlight',
      cost: { water: 0, energy: 150, food: 0 }
    },
    {
      id: 'water',
      name: 'Water Recycler',
      description: 'Reduces Water consumption',
      effect: 'Reduces net water consumption',
      cost: { water: 100, energy: 150, food: 20 }
    },
    {
      id: 'oxygen',
      name: 'Oxygen Generator',
      description: 'Produces Oxygen',
      effect: 'Produces oxygen for crew breathing',
      cost: { water: 50, energy: 200, food: 10 }
    },
    {
      id: 'greenhouse',
      name: 'Greenhouse',
      description: 'Produces Food',
      effect: 'Produces food and oxygen through plant cultivation',
      cost: { water: 80, energy: 120, food: 0 }
    },
    {
      id: 'storage',
      name: 'Storage Facility',
      description: 'Increases storage capacity',
      effect: 'Increases resource storage capacity',
      cost: { water: 60, energy: 100, food: 30 }
    }
  ];
  
  // Mock current resources
  const currentResources = {
    water: 500,
    energy: 800,
    food: 450
  };
  
  const calculateAfterConstruction = (building: Building) => {
    return {
      water: currentResources.water - building.cost.water,
      energy: currentResources.energy - building.cost.energy,
      food: currentResources.food - building.cost.food
    };
  };
  
  const isSufficient = (building: Building) => {
    return (
      currentResources.water >= building.cost.water &&
      currentResources.energy >= building.cost.energy &&
      currentResources.food >= building.cost.food
    );
  };
  
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold">ORBITIQUE</h1>
            <p className="text-gray-400">Day 01 / 30</p>
          </div>
          <button 
            onClick={() => window.history.back()}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
          >
            ⚙
          </button>
        </div>
        
        <h2 className="text-3xl font-bold mb-12 text-center">CONSTRUCT NEW FACILITY</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 h-full">
              <h2 className="text-xl font-bold mb-4">NAVIGATION</h2>
              
              <nav className="space-y-2">
                <a href="/mission-control" className="block px-4 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                  Overview
                </a>
                <a href="/base-management" className="block px-4 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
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
              <h3 className="text-xl font-semibold mb-6">SELECT A BUILDING</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {buildings.map((building) => (
                  <div 
                    key={building.id} 
                    className="bg-gray-700 rounded-lg p-6 border border-gray-600 hover:border-gray-500 transition-colors cursor-pointer"
                    onClick={() => {
                      setSelectedBuilding(building);
                      setShowConfirmation(true);
                    }}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h4 className="text-xl font-bold">{building.name}</h4>
                      <div className="text-right">
                        <div className="text-blue-400 font-semibold">{building.cost.energy} kW</div>
                        <div className="text-xs text-gray-400">Energy</div>
                      </div>
                    </div>
                    
                    <p className="text-gray-300 mb-4">{building.description}</p>
                    
                    <div className="text-sm text-gray-400 mb-4">
                      <div className="font-semibold mb-1">Effect:</div>
                      <div>{building.effect}</div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="text-sm text-gray-400">Cost:</div>
                      <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
                        VIEW DETAILS
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="text-center">
                <button 
                  onClick={() => window.history.back()}
                  className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition-colors"
                >
                  CLOSE
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Confirmation Modal */}
        {showConfirmation && selectedBuilding && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold">BUILD {selectedBuilding.name.toUpperCase()}</h2>
                  <button 
                    onClick={() => setShowConfirmation(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    ✕
                  </button>
                </div>
                
                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-4">Building Effect</h3>
                  <p className="text-gray-300">{selectedBuilding.effect}</p>
                </div>
                
                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-4">REQUIRED RESOURCES</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-gray-700 rounded-lg p-4">
                      <div className="text-sm text-gray-400 mb-1">WATER</div>
                      <div className="text-2xl font-bold text-blue-400">{selectedBuilding.cost.water} L</div>
                      <div className="text-sm text-gray-400 mt-1">Available: {currentResources.water} L</div>
                    </div>
                    <div className="bg-gray-700 rounded-lg p-4">
                      <div className="text-sm text-gray-400 mb-1">ENERGY</div>
                      <div className="text-2xl font-bold text-purple-400">{selectedBuilding.cost.energy} kW</div>
                      <div className="text-sm text-gray-400 mt-1">Available: {currentResources.energy} kW</div>
                    </div>
                    <div className="bg-gray-700 rounded-lg p-4">
                      <div className="text-sm text-gray-400 mb-1">FOOD</div>
                      <div className="text-2xl font-bold text-yellow-400">{selectedBuilding.cost.food} kg</div>
                      <div className="text-sm text-gray-400 mt-1">Available: {currentResources.food} kg</div>
                    </div>
                  </div>
                  
                  {!isSufficient(selectedBuilding) && (
                    <div className="mt-4 bg-red-900/30 border-l-4 border-red-500 pl-4 py-3 rounded">
                      <div className="flex items-center">
                        <span className="text-red-400 mr-2">!</span>
                        <span className="font-semibold">INSUFFICIENT RESOURCES</span>
                      </div>
                      <p className="text-red-400 mt-2">
                        You need {Math.max(0, selectedBuilding.cost.water - currentResources.water)} L more Water.
                      </p>
                    </div>
                  )}
                </div>
                
                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-4">YOUR RESOURCES</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <EnhancedResourceCard 
                      title="WATER" 
                      value={currentResources.water} 
                      unit="L" 
                      state={getResourceState(currentResources.water, 'water')} 
                    />
                    <EnhancedResourceCard 
                      title="ENERGY" 
                      value={currentResources.energy} 
                      unit="kW" 
                      state={getResourceState(currentResources.energy, 'energy')} 
                    />
                    <EnhancedResourceCard 
                      title="FOOD" 
                      value={currentResources.food} 
                      unit="kg" 
                      state={getResourceState(currentResources.food, 'food')} 
                    />
                  </div>
                </div>
                
                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-4">AFTER CONSTRUCTION</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <EnhancedResourceCard 
                      title="WATER" 
                      value={calculateAfterConstruction(selectedBuilding).water} 
                      unit="L" 
                      state={getResourceState(calculateAfterConstruction(selectedBuilding).water, 'water')} 
                    />
                    <EnhancedResourceCard 
                      title="ENERGY" 
                      value={calculateAfterConstruction(selectedBuilding).energy} 
                      unit="kW" 
                      state={getResourceState(calculateAfterConstruction(selectedBuilding).energy, 'energy')} 
                    />
                    <EnhancedResourceCard 
                      title="FOOD" 
                      value={calculateAfterConstruction(selectedBuilding).food} 
                      unit="kg" 
                      state={getResourceState(calculateAfterConstruction(selectedBuilding).food, 'food')} 
                    />
                  </div>
                </div>
                
                <div className="text-center mb-6">
                  <div className={`text-lg font-semibold ${isSufficient(selectedBuilding) ? 'text-green-400' : 'text-red-400'}`}>
                    {isSufficient(selectedBuilding) ? 'Status: Sufficient Resources' : 'Status: Insufficient Resources'}
                  </div>
                </div>
                
                <div className="flex justify-center space-x-4">
                  <button 
                    onClick={() => setShowConfirmation(false)}
                    className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition-colors"
                  >
                    CANCEL
                  </button>
                  <button 
                    disabled={!isSufficient(selectedBuilding)}
                    className={`px-6 py-3 rounded-lg font-semibold transition-colors ${isSufficient(selectedBuilding) ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-600 cursor-not-allowed'}`}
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