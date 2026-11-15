"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useMissionDashboard } from '@/features/mission/hooks';

interface Event {
  id: string;
  title: string;
  description: string;
  impact: 'positive' | 'negative' | 'neutral';
  options: Array<{
    id: string;
    label: string;
    description: string;
  }>
}

export default function EventPanel() {
  const params = useParams();
  const missionId = params.missionId as string | undefined;
  
  const { data: dashboardData, isLoading, isError, error } = useMissionDashboard(missionId);
  
  // Convert dashboard upcoming events to our Event interface
  const events = dashboardData && dashboardData.last_event && 'id' in dashboardData.last_event
    ? [dashboardData.last_event].map(event => ({
        id: event.id,
        title: event.name,
        description: `Probability: ${(event.probability * 100).toFixed(1)}% - Severity: ${event.severity}`,
        impact: event.severity === 'high' ? 'negative' as const : event.severity === 'low' ? 'positive' as const : 'neutral' as const,
        options: [] // Options would come from a separate endpoint or be hardcoded for now
      }))
    : [];
  
  const [activeEvent, setActiveEvent] = useState<Event | null>(null);
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-400">Loading events...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 text-2xl mb-2">❌</div>
          <p className="text-gray-400 mb-2">Failed to load events</p>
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
          <p className="text-gray-400">No event data available</p>
          <p className="text-sm text-gray-500 mt-2">Please check if a valid mission ID is provided in the URL</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">ACTIVE EVENTS</h1>
        <p className="text-gray-400 mb-6">Monitor and respond to critical events affecting your mission</p>
        

        
        {events.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-xl font-semibold mb-4">No Active Events</h2>
            <p className="text-gray-400 max-w-md mx-auto">
              Your base is operating normally. Check back later for new challenges and opportunities.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {events.map((event) => (
              <div 
                key={event.id} 
                className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-colors cursor-pointer"
                onClick={() => setActiveEvent(event)}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold">{event.title}</h2>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${event.impact === 'positive' ? 'bg-green-500 text-green-100' : event.impact === 'negative' ? 'bg-red-500 text-red-100' : 'bg-yellow-500 text-yellow-100'}`}>
                    {event.impact.toUpperCase()}
                  </span>
                </div>
                
                <p className="text-gray-300 mb-4">{event.description}</p>
                
                <div className="flex items-center text-sm text-gray-400">
                  <span>Available options: {event.options.length}</span>
                  <span className="mx-2">•</span>
                  <span>Click to view details and make a decision</span>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* Event Details Modal */}
        {activeEvent && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold">{activeEvent.title}</h2>
                  <button 
                    onClick={() => setActiveEvent(null)}
                    className="text-gray-400 hover:text-white"
                  >
                    ✕
                  </button>
                </div>
                
                <p className="text-gray-300 mb-6">{activeEvent.description}</p>
                
                <h2 className="text-xl font-semibold mb-4">DECISION OPTIONS</h2>
                
                <div className="space-y-4 mb-6">
                  {activeEvent.options.map((option) => (
                    <div key={option.id} className="bg-gray-700 rounded-lg p-4">
                      <h3 className="font-semibold mb-2">{option.label}</h3>
                      <p className="text-gray-400">{option.description}</p>
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-center space-x-4">
                  <button 
                    onClick={() => setActiveEvent(null)}
                    className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition-colors"
                  >
                    CANCEL
                  </button>
                  <button 
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors"
                  >
                    MAKE DECISION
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