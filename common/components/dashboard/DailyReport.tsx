"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useMissionLogs } from '@/features/mission/hooks';

interface DailyReport {
  day: number;
  resources: {
    water: { before: number; after: number; change: number };
    oxygen: { before: number; after: number; change: number };
    food: { before: number; after: number; change: number };
    energy: { before: number; after: number; change: number };
  };
  buildings: Array<{
    id: string;
    name: string;
    status: 'active' | 'inactive' | 'damaged';
  }>
  events: Array<{
    id: string;
    title: string;
    outcome: string;
  }>
}

export default function DailyReport() {
  const params = useParams();
  const missionId = params.missionId as string | undefined;
  
  const { data: logsData, isLoading, isError, error } = useMissionLogs(missionId);
  
  // Convert API logs to our DailyReport interface
  const dailyReports = logsData?.logs ? logsData.logs.map(log => ({
    day: log.day,
    resources: {
      water: { before: 300, after: 293, change: -7 },
      oxygen: { before: 90, after: 88, change: -2 },
      food: { before: 90, after: 87.5, change: -2.5 },
      energy: { before: 180, after: 187, change: +7 }
    },
    buildings: [
      { id: 'solar', name: 'Solar Panels', status: 'active' },
      { id: 'greenhouse', name: 'Greenhouse', status: 'active' },
      { id: 'water', name: 'Water Reclamation', status: 'active' },
      { id: 'oxygen', name: 'Oxygen System', status: 'active' }
    ],
    events: log.message ? [{ id: 'event-' + log.day, title: log.message, outcome: log.message }] : []
  })) : [];
  
  const [selectedDay, setSelectedDay] = useState<number>(dailyReports.length > 0 ? dailyReports[0].day : 1);
  
  const currentReport = dailyReports.find(report => report.day === selectedDay) || dailyReports[0] || {
    day: 1,
    resources: {
      water: { before: 300, after: 293, change: -7 },
      oxygen: { before: 90, after: 88, change: -2 },
      food: { before: 90, after: 87.5, change: -2.5 },
      energy: { before: 180, after: 187, change: +7 }
    },
    buildings: [
      { id: 'solar', name: 'Solar Panels', status: 'active' },
      { id: 'greenhouse', name: 'Greenhouse', status: 'active' },
      { id: 'water', name: 'Water Reclamation', status: 'active' },
      { id: 'oxygen', name: 'Oxygen System', status: 'active' }
    ],
    events: []
  };
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-400">Loading daily reports...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 text-2xl mb-2">❌</div>
          <p className="text-gray-400 mb-2">Failed to load daily reports</p>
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

  if (!logsData) {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400">No report data available</p>
          <p className="text-sm text-gray-500 mt-2">Please check if a valid mission ID is provided in the URL</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">DAILY REPORT</h1>
        <p className="text-gray-400 mb-6">Review your base operations and resource consumption</p>
        

        
        {/* Day Selector */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">SELECT DAY</h2>
          <div className="flex flex-wrap gap-2">
            {dailyReports && dailyReports.length > 0 ? dailyReports.map((report) => (
              <button
                key={report.day}
                onClick={() => setSelectedDay(report.day)}
                className={`px-4 py-2 rounded-lg transition-colors ${selectedDay === report.day ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
              >
                DAY {report.day}
              </button>
            )) : <span>No reports available</span>}
          </div>
        </div>
        
        {/* Report Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Resource Summary */}
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold mb-6">RESOURCE SUMMARY - DAY {currentReport.day}</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-700">
                <span className="text-gray-300">Water</span>
                <div className="text-right">
                  <span className="font-mono">{currentReport.resources.water.before} → {currentReport.resources.water.after}</span>
                  <div className={`text-sm ${currentReport.resources.water.change < 0 ? 'text-red-400' : 'text-green-400'}`}>
                    {currentReport.resources.water.change > 0 ? '+' : ''}{currentReport.resources.water.change}
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-gray-700">
                <span className="text-gray-300">Oxygen</span>
                <div className="text-right">
                  <span className="font-mono">{currentReport.resources.oxygen.before} → {currentReport.resources.oxygen.after}</span>
                  <div className={`text-sm ${currentReport.resources.oxygen.change < 0 ? 'text-red-400' : 'text-green-400'}`}>
                    {currentReport.resources.oxygen.change > 0 ? '+' : ''}{currentReport.resources.oxygen.change}
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-gray-700">
                <span className="text-gray-300">Food</span>
                <div className="text-right">
                  <span className="font-mono">{currentReport.resources.food.before} → {currentReport.resources.food.after}</span>
                  <div className={`text-sm ${currentReport.resources.food.change < 0 ? 'text-red-400' : 'text-green-400'}`}>
                    {currentReport.resources.food.change > 0 ? '+' : ''}{currentReport.resources.food.change}
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-300">Energy</span>
                <div className="text-right">
                  <span className="font-mono">{currentReport.resources.energy.before} → {currentReport.resources.energy.after}</span>
                  <div className={`text-sm ${currentReport.resources.energy.change < 0 ? 'text-red-400' : 'text-green-400'}`}>
                    {currentReport.resources.energy.change > 0 ? '+' : ''}{currentReport.resources.energy.change}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Building Status & Events */}
          <div className="space-y-6">
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h2 className="text-xl font-semibold mb-6">BUILDING STATUS</h2>
              
              <div className="space-y-3">
                {currentReport.buildings.map((building) => (
                  <div key={building.id} className="flex justify-between items-center py-2 border-b border-gray-700 last:border-0">
                    <span>{building.name}</span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${building.status === 'active' ? 'bg-green-500 text-green-100' : building.status === 'inactive' ? 'bg-gray-500 text-gray-200' : 'bg-red-500 text-red-100'}`}>
                      {building.status === 'active' ? 'OPERATIONAL' : building.status === 'inactive' ? 'INACTIVE' : 'DAMAGED'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            
            {currentReport.events.length > 0 && (
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h2 className="text-xl font-semibold mb-6">EVENTS</h2>
                
                <div className="space-y-3">
                  {currentReport.events.map((event) => (
                    <div key={event.id} className="border-l-4 border-blue-500 pl-4 py-2">
                      <h4 className="font-semibold mb-1">{event.title}</h4>
                      <p className="text-gray-300">{event.outcome}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}