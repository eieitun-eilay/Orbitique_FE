"use client"

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCreateMission } from '@/features/mission/hooks';

export default function MissionBriefing() {
  const router = useRouter();
  const { mutateAsync: createMission, isPending, isError, error } = useCreateMission();
  
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  
  const handleBeginMission = async () => {
    try {
      const missionData = {
        name: 'Guided Mission',
        game_mode: 'guided',
        total_days: 30,
        crew_count: 3,
      };
      
      const result = await createMission(missionData);
      
      // Navigate to Mission Control with the created mission ID
      router.push(`/mission-control/${result.id}`);
    } catch (err) {
      console.error('Failed to create guided mission:', err);
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold">ORBITIQUE</h1>
            <p className="text-gray-400">STEP 03 / 04</p>
          </div>
          <button 
            onClick={() => window.location.href = '/mission-mode'}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
          >
            BACK
          </button>
        </div>
        
        <h2 className="text-3xl font-bold mb-12 text-center">MISSION BRIEFING</h2>
        
        <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold mb-6 text-center">LUNAR SURVIVAL</h3>
          
          <div className="space-y-4 mb-8">
            <div className="flex">
              <span className="text-blue-400 mr-3">•</span>
              <span className="text-gray-300">LOCATION: MOON</span>
            </div>
            <div className="flex">
              <span className="text-blue-400 mr-3">•</span>
              <span className="text-gray-300">CREW: 3 ASTRONAUTS</span>
            </div>
            <div className="flex">
              <span className="text-blue-400 mr-3">•</span>
              <span className="text-gray-300">DURATION: 30 DAYS</span>
            </div>
          </div>
          
          <h4 className="text-xl font-semibold mb-4">PRIMARY OBJECTIVES</h4>
          
          <div className="space-y-3 mb-8">
            <div className="flex">
              <span className="text-blue-400 mr-3">01.</span>
              <span className="text-gray-300">Keep your crew alive.</span>
            </div>
            <div className="flex">
              <span className="text-blue-400 mr-3">02.</span>
              <span className="text-gray-300">Manage essential resources.</span>
            </div>
            <div className="flex">
              <span className="text-blue-400 mr-3">03.</span>
              <span className="text-gray-300">Maintain your lunar base.</span>
            </div>
            <div className="flex">
              <span className="text-blue-400 mr-3">04.</span>
              <span className="text-gray-300">Survive until Day 30.</span>
            </div>
          </div>
          
          <div className="text-center mb-8">
            <button 
              onClick={() => setIsGuideOpen(true)}
              className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition-colors"
            >
              RESOURCE MANAGEMENT GUIDE
            </button>
          </div>
          
          <div className="text-center">
            <button 
              onClick={handleBeginMission}
              disabled={isPending}
              className={`px-8 py-4 rounded-lg text-lg font-semibold transition-colors ${isPending ? 'bg-gray-600 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
            >
              {isPending ? 'CREATING MISSION...' : 'BEGIN MISSION'}
            </button>
            
            {isError && (
              <div className="mt-4 p-3 bg-red-900/30 border-l-4 border-red-500 text-red-400 rounded">
                Error creating mission: {error?.message || 'Unknown error'}
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Resource Guide Modal */}
      {isGuideOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">RESOURCE MANAGEMENT GUIDE</h2>
                <button 
                  onClick={() => setIsGuideOpen(false)}
                  className="text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </div>
              
              <div className="space-y-4 text-gray-300">
                <div>
                  <h3 className="font-semibold text-blue-400 mb-2">Water</h3>
                  <p>Essential for drinking and hygiene. Depletes daily based on crew size.</p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-green-400 mb-2">Oxygen</h3>
                  <p>Necessary for breathing. Generated by oxygen systems and consumed daily.</p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-yellow-400 mb-2">Food</h3>
                  <p>Required for crew sustenance. Consumed daily at a fixed rate per astronaut.</p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-purple-400 mb-2">Energy</h3>
                  <p>Power source for all systems. Generated by solar panels and consumed by buildings.</p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-red-400 mb-2">Building Credits</h3>
                  <p>Used to construct new buildings. Earned through resource management and mission success.</p>
                </div>
              </div>
              
              <div className="mt-6">
                <button 
                  onClick={() => setIsGuideOpen(false)}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg"
                >
                  CLOSE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}