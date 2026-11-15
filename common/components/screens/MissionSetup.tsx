"use client"
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCreateMission } from '@/features/mission/hooks';
import { MissionCreate } from '@/types/api';

interface ResourceConsumption {
  water: number;
  oxygen: number;
  food: number;
}

export default function MissionSetup() {
  const router = useRouter();
  const { mutateAsync: createMission, isPending, isError, error } = useCreateMission();
  
  const [crewMembers, setCrewMembers] = useState<number>(3);
  const [difficulty, setDifficulty] = useState<'beginner' | 'intermediate' | 'advanced'>('intermediate');
  const [duration, setDuration] = useState<number>(30);
  const [resources, setResources] = useState({
    water: 300,
    oxygen: 90,
    food: 90,
    energy: 180,
    credits: 100
  });
  
  const [consumption, setConsumption] = useState<ResourceConsumption>({
    water: 7,
    oxygen: 2,
    food: 2.5
  });
  
  // Calculate consumption based on crew size
  useEffect(() => {
    const baseConsumption = {
      water: 7,
      oxygen: 2,
      food: 2.5
    };
    
    const multiplier = crewMembers / 3;
    
    setConsumption({
      water: Math.round(baseConsumption.water * multiplier),
      oxygen: Math.round(baseConsumption.oxygen * multiplier),
      food: Math.round(baseConsumption.food * multiplier * 10) / 10
    });
  }, [crewMembers]);
  
  const handleResourceChange = (resource: keyof typeof resources, value: number) => {
    setResources(prev => ({
      ...prev,
      [resource]: value
    }));
  };
  
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold">ORBITIQUE</h1>
            <p className="text-gray-400">STEP 02 / 04</p>
          </div>
          <button 
            onClick={() => window.location.href = '/mission-mode'}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
          >
            BACK
          </button>
        </div>
        
        <h2 className="text-3xl font-bold mb-12 text-center">MISSION SETUP</h2>
        
        <div className="space-y-8">
          {/* Crew Members */}
          <div>
            <h3 className="text-xl font-semibold mb-4">CREW MEMBERS</h3>
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setCrewMembers(Math.max(1, crewMembers - 1))}
                className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center hover:bg-gray-600 transition-colors"
              >
                −
              </button>
              <span className="text-3xl font-bold w-12 text-center">{crewMembers}</span>
              <button 
                onClick={() => setCrewMembers(Math.min(6, crewMembers + 1))}
                className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center hover:bg-gray-600 transition-colors"
              >
                +
              </button>
            </div>
          </div>
          
          {/* Difficulty */}
          <div>
            <h3 className="text-xl font-semibold mb-4">DIFFICULTY</h3>
            <div className="grid grid-cols-3 gap-4">
              <button 
                onClick={() => setDifficulty('beginner')}
                className={`py-3 px-4 rounded-lg transition-colors ${difficulty === 'beginner' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
              >
                BEGINNER
              </button>
              <button 
                onClick={() => setDifficulty('intermediate')}
                className={`py-3 px-4 rounded-lg transition-colors ${difficulty === 'intermediate' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
              >
                INTERMEDIATE
              </button>
              <button 
                onClick={() => setDifficulty('advanced')}
                className={`py-3 px-4 rounded-lg transition-colors ${difficulty === 'advanced' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
              >
                ADVANCED
              </button>
            </div>
          </div>
          
          {/* Mission Duration */}
          <div>
            <h3 className="text-xl font-semibold mb-4">MISSION DURATION</h3>
            <div className="grid grid-cols-3 gap-4">
              <button 
                onClick={() => setDuration(15)}
                className={`py-3 px-4 rounded-lg transition-colors ${duration === 15 ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
              >
                15 DAYS
              </button>
              <button 
                onClick={() => setDuration(30)}
                className={`py-3 px-4 rounded-lg transition-colors ${duration === 30 ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
              >
                30 DAYS
              </button>
              <button 
                onClick={() => setDuration(45)}
                className={`py-3 px-4 rounded-lg transition-colors ${duration === 45 ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
              >
                45 DAYS
              </button>
            </div>
          </div>
          
          {/* Starting Resources */}
          <div>
            <h3 className="text-xl font-semibold mb-4">STARTING RESOURCES</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Water</span>
                <div className="flex items-center space-x-2">
                  <input 
                    type="number" 
                    value={resources.water} 
                    onChange={(e) => handleResourceChange('water', parseInt(e.target.value) || 0)}
                    className="w-20 bg-gray-700 text-white px-2 py-1 rounded text-center"
                  />
                  <span className="text-gray-400">L</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Oxygen</span>
                <div className="flex items-center space-x-2">
                  <input 
                    type="number" 
                    value={resources.oxygen} 
                    onChange={(e) => handleResourceChange('oxygen', parseInt(e.target.value) || 0)}
                    className="w-20 bg-gray-700 text-white px-2 py-1 rounded text-center"
                  />
                  <span className="text-gray-400">kg</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Food</span>
                <div className="flex items-center space-x-2">
                  <input 
                    type="number" 
                    value={resources.food} 
                    onChange={(e) => handleResourceChange('food', parseInt(e.target.value) || 0)}
                    className="w-20 bg-gray-700 text-white px-2 py-1 rounded text-center"
                  />
                  <span className="text-gray-400">kg</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Energy</span>
                <div className="flex items-center space-x-2">
                  <input 
                    type="number" 
                    value={resources.energy} 
                    onChange={(e) => handleResourceChange('energy', parseInt(e.target.value) || 0)}
                    className="w-20 bg-gray-700 text-white px-2 py-1 rounded text-center"
                  />
                  <span className="text-gray-400">kWh</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Building Credits</span>
                <div className="flex items-center space-x-2">
                  <input 
                    type="number" 
                    value={resources.credits} 
                    onChange={(e) => handleResourceChange('credits', parseInt(e.target.value) || 0)}
                    className="w-20 bg-gray-700 text-white px-2 py-1 rounded text-center"
                  />
                </div>
              </div>
            </div>
          </div>
          
          {/* Daily Consumption Preview */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className="text-xl font-semibold mb-4">DAILY CONSUMPTION PREVIEW</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-300">Water</span>
                <span>{consumption.water} L/day</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Oxygen</span>
                <span>{consumption.oxygen} kg/day</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Food</span>
                <span>{consumption.food} kg/day</span>
              </div>
            </div>
          </div>
          
          {/* Start Mission Button */}
          <div className="text-center">
            <button 
              onClick={async () => {
                try {
                  const missionData: MissionCreate = {
                    name: 'Custom Mission',
                    game_mode: 'custom',
                    difficulty,
                    total_days: duration,
                    crew_count: crewMembers,
                    starting_water: resources.water,
                    starting_oxygen: resources.oxygen,
                    starting_food: resources.food,
                    starting_energy: resources.energy,
                    starting_credits: resources.credits,
                  };
                  
                  const result = await createMission(missionData);
                  
                  // Navigate to Mission Control with the created mission ID
                  router.push(`/mission-control/${result.id}`);
                } catch (err) {
                  console.error('Failed to create mission:', err);
                }
              }}
              disabled={isPending}
              className={`px-8 py-4 rounded-lg text-lg font-semibold transition-colors ${isPending ? 'bg-gray-600 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
            >
              {isPending ? 'CREATING MISSION...' : 'START MISSION'}
            </button>
            
            {isError && (
              <div className="mt-4 p-3 bg-red-900/30 border-l-4 border-red-500 text-red-400 rounded">
                Error creating mission: {error?.message || 'Unknown error'}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}