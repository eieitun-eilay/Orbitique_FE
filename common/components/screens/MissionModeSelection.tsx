"use client"

import { useState } from 'react';

export default function MissionModeSelection() {
  const [selectedMode, setSelectedMode] = useState<'guided' | 'custom' | null>(null);
  
  const guidedMission = {
    title: "GUIDED MISSION",
    description: "Beginner",
    crew: "3 Crew Members",
    duration: "30 Days",
    features: [
      "Fixed starting resources",
      "Beginner difficulty",
      "Recommended for first-time players"
    ]
  };
  
  const customMission = {
    title: "CUSTOM MISSION",
    description: "Customize",
    crew: "1-6 Crew Members",
    duration: "Choose Duration",
    features: [
      "Customize starting resources",
      "Select difficulty",
      "Select mission duration"
    ]
  };
  
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold">ORBITIQUE</h1>
            <p className="text-gray-400">STEP 01 / 04</p>
          </div>
          <button 
            onClick={() => window.location.href = '/'}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
          >
            BACK
          </button>
        </div>
        
        <h2 className="text-3xl font-bold mb-12 text-center">SELECT YOUR MISSION</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Guided Mission Card */}
          <div 
            className={`bg-gray-800 rounded-xl p-6 border-2 transition-all cursor-pointer ${selectedMode === 'guided' ? 'border-blue-500 bg-gray-750' : 'border-gray-700 hover:border-gray-600'}`}
            onClick={() => setSelectedMode('guided')}
          >
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold mb-2">{guidedMission.title}</h3>
              <p className="text-gray-400 mb-4">{guidedMission.description}</p>
            </div>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-400">CREW MEMBERS</span>
                <span>{guidedMission.crew}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">MISSION DURATION</span>
                <span>{guidedMission.duration}</span>
              </div>
            </div>
            
            <div className="mb-6">
              <h4 className="font-semibold mb-2">FEATURES:</h4>
              <ul className="space-y-1 text-sm text-gray-400">
                {guidedMission.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-blue-400 mr-2">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <button 
              onClick={() => window.location.href = '/mission-briefing'}
              className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors"
            >
              SELECT
            </button>
          </div>
          
          {/* Custom Mission Card */}
          <div 
            className={`bg-gray-800 rounded-xl p-6 border-2 transition-all cursor-pointer ${selectedMode === 'custom' ? 'border-blue-500 bg-gray-750' : 'border-gray-700 hover:border-gray-600'}`}
            onClick={() => setSelectedMode('custom')}
          >
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold mb-2">{customMission.title}</h3>
              <p className="text-gray-400 mb-4">{customMission.description}</p>
            </div>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-400">CREW MEMBERS</span>
                <span>{customMission.crew}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">MISSION DURATION</span>
                <span>{customMission.duration}</span>
              </div>
            </div>
            
            <div className="mb-6">
              <h4 className="font-semibold mb-2">FEATURES:</h4>
              <ul className="space-y-1 text-sm text-gray-400">
                {customMission.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-blue-400 mr-2">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <button 
              onClick={() => window.location.href = '/mission-setup'}
              className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors"
            >
              SELECT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}