"use client"
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { INITIAL_RESOURCES } from '@/common/constants/resources';
import { calculateDailyConsumption } from '@/common/utils/resourceCalculation';
import { formatResourceDisplay } from '@/common/utils/resourceDisplay';
import { getResourceColor } from '@/common/utils/resourceDisplay';
import ResourceCard from '@/common/components/ui/ResourceCard';
import { useMissionDashboard } from '@/features/mission/hooks';

interface ResourceStatus {
  name: 'WATER' | 'OXYGEN' | 'FOOD' | 'ENERGY';
  value: number;
  unit: string;
  consumption: number;
  color: string;
  state: 'healthy' | 'warning' | 'critical' | 'unavailable';
}

// Mock building data
const initialBuildings = [
  { id: 'solar', name: 'Solar Panel', status: 'active', level: 1, condition: '100%', effect: 'Increases Energy production' },
  { id: 'greenhouse', name: 'Greenhouse', status: 'active', level: 1, condition: '100%', effect: 'Produces Food and Oxygen' },
  { id: 'oxygen', name: 'Oxygen Generator', status: 'active', level: 1, condition: '100%', effect: 'Produces Oxygen' },
  { id: 'water', name: 'Water Recycler', status: 'active', level: 1, condition: '100%', effect: 'Reduces net water consumption' },
  { id: 'storage', name: 'Storage Facility', status: 'active', level: 1, condition: '100%', effect: 'Increases storage capacity' }
];

export default function MissionDashboard() {
  const params = useParams();
  const missionId = params.missionId as string | undefined;
  
  const { data: dashboardData, isLoading, isError, error } = useMissionDashboard(missionId);
  
  // Calculate daily consumption
  const consumption = dashboardData ? calculateDailyConsumption(dashboardData.mission.crew_count) : { water: 0, oxygen: 0, food: 0, energy: 0 };
  
  // Calculate resource states
  const resourceStatuses: ResourceStatus[] = dashboardData ? [
    {
      name: 'WATER' as const,
      value: dashboardData.resources.water || 0,
      unit: 'L',
      consumption: consumption.water,
      color: 'blue',
      state: dashboardData.resources.water > 200 ? 'healthy' : dashboardData.resources.water > 100 ? 'warning' : dashboardData.resources.water > 0 ? 'critical' : 'unavailable'
    },
    {
      name: 'OXYGEN' as const,
      value: dashboardData.resources.oxygen || 0,
      unit: 'kg',
      consumption: consumption.oxygen,
      color: 'green',
      state: dashboardData.resources.oxygen > 150 ? 'healthy' : dashboardData.resources.oxygen > 75 ? 'warning' : dashboardData.resources.oxygen > 0 ? 'critical' : 'unavailable'
    },
    {
      name: 'FOOD' as const,
      value: dashboardData.resources.food || 0,
      unit: 'kg',
      consumption: consumption.food,
      color: 'yellow',
      state: dashboardData.resources.food > 225 ? 'healthy' : dashboardData.resources.food > 112 ? 'warning' : dashboardData.resources.food > 0 ? 'critical' : 'unavailable'
    },
    {
      name: 'ENERGY' as const,
      value: dashboardData.resources.energy || 0,
      unit: 'kW',
      consumption: 0, // Energy is produced, not consumed
      color: 'purple',
      state: dashboardData.resources.energy > 400 ? 'healthy' : dashboardData.resources.energy > 200 ? 'warning' : dashboardData.resources.energy > 0 ? 'critical' : 'unavailable'
    }
  ] : [];
  
  // Daily forecast
  const forecast = {
    water: -15,
    oxygen: -10,
    food: -12,
    energy: +20
  };
  
  // Active alerts
  const alerts = dashboardData && dashboardData.last_event && 'name' in dashboardData.last_event
    ? [`${(dashboardData.last_event as any).name} may occur soon`] 
    : ['No active alerts'];
  
  const sidebarItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'base', label: 'Base' },
    { id: 'resources', label: 'Resources' },
    { id: 'events', label: 'Events' },
    { id: 'reports', label: 'Reports' },
    { id: 'rewards', label: 'Rewards' }
  ];
  
  const [activeSidebarItem, setActiveSidebarItem] = useState('overview');
  
  const handleSidebarSelect = (id: string) => {
    setActiveSidebarItem(id);
  };
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-400">Loading mission data...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 text-2xl mb-2">❌</div>
          <p className="text-gray-400 mb-2">Failed to load mission data</p>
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

  if (!dashboardData) {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400">No mission data available</p>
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
            <p className="text-gray-400">Mission: {dashboardData.mission.name}</p>
          </div>
          <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
            ⚙
          </button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 h-full">
              <h2 className="text-xl font-bold mb-4">NAVIGATION</h2>
              
              <nav className="space-y-2">
                <a href="/mission-control" className={`block px-4 py-3 rounded-lg font-semibold transition-colors ${activeSidebarItem === 'overview' ? 'bg-blue-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>
                  Overview
                </a>
                <a href="/base-management" className={`block px-4 py-3 rounded-lg font-semibold transition-colors ${activeSidebarItem === 'base' ? 'bg-blue-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>
                  Base
                </a>
                <a href="/resources" className={`block px-4 py-3 rounded-lg font-semibold transition-colors ${activeSidebarItem === 'resources' ? 'bg-blue-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>
                  Resources
                </a>
                <a href="/events" className={`block px-4 py-3 rounded-lg font-semibold transition-colors ${activeSidebarItem === 'events' ? 'bg-blue-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>
                  Events
                </a>
                <a href="/reports" className={`block px-4 py-3 rounded-lg font-semibold transition-colors ${activeSidebarItem === 'reports' ? 'bg-blue-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>
                  Reports
                </a>
                <a href="/rewards" className={`block px-4 py-3 rounded-lg font-semibold transition-colors ${activeSidebarItem === 'rewards' ? 'bg-blue-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>
                  Rewards
                </a>
              </nav>
              
              <div className="mt-6 pt-4 border-t border-gray-700">
                <h3 className="font-semibold mb-2">MISSION STATUS</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Day</span>
                    <span>{dashboardData.mission.current_day} / {dashboardData.mission.total_days}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Crew</span>
                    <span>{dashboardData.mission.crew_count} Astronauts</span>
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
              <h2 className="text-2xl font-bold mb-6">MISSION CONTROL</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Mission Stats */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">MISSION STATUS</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Day</span>
                      <span className="font-mono">{dashboardData.mission.current_day} / {dashboardData.mission.total_days}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Crew</span>
                      <span>{dashboardData.mission.crew_count} Astronauts</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Status</span>
                      <span className="text-green-400">ACTIVE</span>
                    </div>
                  </div>
                </div>
                
                {/* Base Condition */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">BASE CONDITION</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Operational</span>
                      <span>{dashboardData.buildings.filter((b: { status: string }) => b.status === 'active').length} / {dashboardData.buildings.length}</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full" 
                        style={{ width: `${(dashboardData.buildings.filter((b: { status: string }) => b.status === 'active').length / dashboardData.buildings.length) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Resource Cards */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4">RESOURCES</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {resourceStatuses.map((resource, index) => (
                    <div key={index} className="bg-gray-700 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-semibold text-lg">{resource.name}</h4>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${resource.state === 'healthy' ? 'bg-green-500 text-green-100' : resource.state === 'warning' ? 'bg-yellow-500 text-yellow-100' : resource.state === 'critical' ? 'bg-red-500 text-red-100' : 'bg-gray-500 text-gray-200'}`}>
                          {resource.state.toUpperCase()}
                        </span>
                      </div>
                      <div className="text-2xl font-bold mb-1">
                        {formatResourceDisplay(
                          resource.value,
                          resource.name.toLowerCase() as keyof typeof INITIAL_RESOURCES,
                          resource.unit
                        )}
                      </div>
                      <div className="text-sm text-gray-400">
                        {resource.consumption !== 0 ? `${resource.consumption > 0 ? '+' : ''}${resource.consumption} ${resource.unit}/day` : `+${Math.abs(resource.consumption)} ${resource.unit}/day`}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Active Alerts */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4">ACTIVE ALERTS</h3>
                <div className="bg-red-900/30 border-l-4 border-red-500 pl-4 py-3 rounded">
                  <div className="flex items-center">
                    <span className="text-red-400 mr-2">!</span>
                    <span>{alerts[0]}</span>
                  </div>
                </div>
              </div>
              
              {/* Daily Forecast */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4">DAILY FORECAST</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-300">Water:</span>
                    <span className={forecast.water < 0 ? 'text-red-400' : 'text-green-400'}>{forecast.water > 0 ? '+' : ''}{forecast.water} L</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Oxygen:</span>
                    <span className={forecast.oxygen < 0 ? 'text-red-400' : 'text-green-400'}>{forecast.oxygen > 0 ? '+' : ''}{forecast.oxygen} kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Food:</span>
                    <span className={forecast.food < 0 ? 'text-red-400' : 'text-green-400'}>{forecast.food > 0 ? '+' : ''}{forecast.food} kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Energy:</span>
                    <span className={forecast.energy < 0 ? 'text-red-400' : 'text-green-400'}>{forecast.energy > 0 ? '+' : ''}{forecast.energy} kW</span>
                  </div>
                </div>
              </div>
              
              {/* Action Button */}
              <div className="text-center">
                <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg text-lg font-semibold transition-colors">
                  MANAGE BASE
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}