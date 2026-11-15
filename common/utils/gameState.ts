import { useState, useEffect } from 'react';

interface GameState {
  missionId: string;
  day: number;
  crew: number;
  resources: {
    water: number;
    oxygen: number;
    food: number;
    energy: number;
  };
  buildings: Array<{
    id: string;
    type: string;
    status: 'active' | 'inactive' | 'building' | 'damaged';
  }>
  events: Array<{
    id: string;
    type: string;
    resolved: boolean;
  }>
}

export function useGameState() {
  const [state, setState] = useState<GameState>({
    missionId: '',
    day: 1,
    crew: 3,
    resources: {
      water: 300,
      oxygen: 90,
      food: 90,
      energy: 180
    },
    buildings: [
      { id: 'solar-001', type: 'solar-panels', status: 'active' },
      { id: 'greenhouse-001', type: 'greenhouse', status: 'active' }
    ],
    events: []
  });
  
  const updateResources = (updates: Partial<GameState['resources']>) => {
    setState(prev => ({
      ...prev,
      resources: {
        ...prev.resources,
        ...updates
      }
    }));
  };
  
  const addBuilding = (building: GameState['buildings'][0]) => {
    setState(prev => ({
      ...prev,
      buildings: [...prev.buildings, building]
    }));
  };
  
  const advanceDay = () => {
    setState(prev => ({
      ...prev,
      day: prev.day + 1,
      resources: {
        ...prev.resources,
        water: Math.max(0, prev.resources.water - 7),
        oxygen: Math.max(0, prev.resources.oxygen - 2),
        food: Math.max(0, prev.resources.food - 2.5),
        energy: prev.resources.energy + 7
      }
    }));
  };
  
  return {
    state,
    updateResources,
    addBuilding,
    advanceDay
  };
}