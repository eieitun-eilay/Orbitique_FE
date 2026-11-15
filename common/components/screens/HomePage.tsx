"use client"

import { useState } from 'react';

export default function HomePage() {
  const [isTutorialOpen, setIsTutorialOpen] = useState(false);
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white flex flex-col">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto w-full">
        <div className="text-2xl font-bold">ORBITIQUE</div>
        <div className="flex space-x-4">
          <button className="text-gray-300 hover:text-white transition-colors">ABOUT</button>
          <button className="text-gray-300 hover:text-white transition-colors">LEARN</button>
        </div>
      </nav>
      
      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-4">ORBITIQUE</h1>
          <h2 className="text-2xl text-gray-300 mb-6">JUNIOR ASTRONAUT TRAINER</h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Your mission. Your decisions. Your Moon.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button 
              onClick={() => window.location.href = '/mission-mode'}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg text-lg font-semibold transition-colors"
            >
              START MISSION
            </button>
            <button 
              onClick={() => setIsTutorialOpen(true)}
              className="px-8 py-4 bg-gray-700 hover:bg-gray-600 rounded-lg text-lg font-semibold transition-colors"
            >
              HOW TO PLAY
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h3 className="text-xl font-semibold mb-2">SURVIVE</h3>
              <p className="text-gray-400">Keep your crew alive through lunar challenges</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h3 className="text-xl font-semibold mb-2">BUILD</h3>
              <p className="text-gray-400">Construct and maintain your lunar base</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h3 className="text-xl font-semibold mb-2">EXPLORE</h3>
              <p className="text-gray-400">Discover resources and opportunities on the Moon</p>
            </div>
          </div>
        </div>
      </main>
      
      {/* Tutorial Modal */}
      {isTutorialOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">HOW TO PLAY</h2>
                <button 
                  onClick={() => setIsTutorialOpen(false)}
                  className="text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </div>
              <div className="space-y-4 text-gray-300">
                <p>Your mission is to survive on the Moon for 30 days with your crew.</p>
                <p>Manage essential resources: Water, Oxygen, Food, and Energy.</p>
                <p>Build structures to support your crew and generate resources.</p>
                <p>Respond to random events that challenge your survival.</p>
                <p>Make strategic decisions each day to ensure your crew's survival.</p>
              </div>
              <div className="mt-6">
                <button 
                  onClick={() => setIsTutorialOpen(false)}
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