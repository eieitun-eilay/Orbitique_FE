export const API_ENDPOINTS = {
  ROOT: '/',
  HEALTH: '/health',
  MISSIONS: '/api/v1/missions',
  MISSION_DETAILS: '/api/v1/missions/{mission_id}',
  MISSION_BUILD: '/api/v1/missions/{mission_id}/build',
  MISSION_ADVANCE_DAY: '/api/v1/missions/{mission_id}/advance-day',
  MISSION_EVENTS_DECISION: '/api/v1/missions/{mission_id}/events/decision',
  MISSION_CONFIG: '/api/v1/missions/config',
  MISSION_DASHBOARD: '/api/v1/missions/{mission_id}/dashboard',
  MISSION_BASE: '/api/v1/missions/{mission_id}/base',
  MISSION_BUILDINGS: '/api/v1/missions/{mission_id}/buildings',
  MISSION_BUILDING_UPGRADE: '/api/v1/missions/{mission_id}/buildings/{building_id}',
  MISSION_BUILDING_REPAIR: '/api/v1/missions/{mission_id}/buildings/{building_id}/repair',
  MISSION_BUILDING_DETAIL: '/api/v1/missions/{mission_id}/buildings/{building_id}',
  MISSION_LOGS: '/api/v1/missions/{mission_id}/logs',
  // Greenhouse endpoints (with /api/v1/missions prefix)
  GREENHOUSE_PLANT: '/api/v1/missions/{mission_id}/buildings/{building_id}/greenhouse/plant',
  GREENHOUSE_HARVEST: '/api/v1/missions/{mission_id}/buildings/{building_id}/greenhouse/harvest',
  GREENHOUSE_STATUS: '/api/v1/missions/{mission_id}/buildings/{building_id}/greenhouse/status',
} as const;

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

export const API_CONFIG = {
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
  DEFAULT_HEADERS: {
    'Content-Type': 'application/json',
  }
};