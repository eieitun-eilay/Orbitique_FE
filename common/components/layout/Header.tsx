import { useState } from 'react';

interface HeaderProps {
  missionName?: string;
  missionDay?: string;
  crewCount?: number;
  onTogglePause?: () => void;
}

export default function Header({ 
  missionName = "LUNAR-001", 
  missionDay = "DAY 01 / 30", 
  crewCount = 3,
  onTogglePause 
}: HeaderProps) {
  return (
    <header className="bg-gray-900 text-white p-4 flex items-center justify-between border-b border-gray-700">
      <div>
        <h1 className="text-xl font-bold">ORBITIQUE</h1>
        <div className="flex items-center space-x-4 text-sm text-gray-300">
          <span>MISSION: {missionName}</span>
          <span>{missionDay}</span>
          <span>CREW: {crewCount} ASTRONAUTS</span>
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <button 
          onClick={onTogglePause}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
        >
          {onTogglePause ? "PAUSE" : "RESUME"}
        </button>
      </div>
    </header>
  );
}