# Orbitique FE Service Architecture

## Overview
This document describes the service architecture for the Orbitique FE application, following a modular, feature-based approach.

## Service Structure

The services are organized by feature domain:

### Core Services
- `core.service.ts`: Root endpoint and health check
- Endpoints: `GET /`, `GET /health`

### Mission Services
- `mission.service.ts`: All mission-related endpoints
- Endpoints: 
  - Mission management: `POST /api/v1/missions`, `GET /api/v1/missions/{id}`
  - Game configuration: `GET /api/v1/missions/config`
  - Mission dashboard: `GET /api/v1/missions/{id}/dashboard`
  - Base overview: `GET /api/v1/missions/{id}/base`
  - Mission logs: `GET /api/v1/missions/{id}/logs`
  - Day advancement: `POST /api/v1/missions/{id}/advance-day`
  - Event decisions: `POST /api/v1/missions/{id}/events/decision`

### Building Services
- `building.service.ts`: All building-related endpoints
- Endpoints:
  - Building list: `GET /api/v1/missions/{id}/buildings`
  - Build structure: `POST /api/v1/missions/{id}/build`
  - Upgrade building: `PATCH /api/v1/missions/{id}/buildings/{bid}`
  - Repair building: `POST /api/v1/missions/{id}/buildings/{bid}/repair`
  - Building detail: `GET /api/v1/missions/{id}/buildings/{bid}`

## Usage Pattern

Services follow the pattern: `APIURL.{Resource}.{HTTPMethod}`

Example usage:
```ts
// Get mission details
const mission = await missionService.getMissionDetails('mission-123');

// Build a structure
const result = await buildingService.buildStructure('mission-123', {
  building_type: 'Water Recycler',
  level: 1,
});

// Advance day
const dayResult = await missionService.advanceDay('mission-123');
```

## Integration with Components

Components should import and use the services directly:

```tsx
import { missionService } from '@/services';

const MissionDashboard = ({ missionId }) => {
  const [mission, setMission] = useState(null);
  
  useEffect(() => {
    const fetchMission = async () => {
      try {
        const data = await missionService.getMissionDashboard(missionId);
        setMission(data);
      } catch (error) {
        console.error('Failed to fetch mission dashboard:', error);
      }
    };
    
    fetchMission();
  }, [missionId]);
  
  // ... render component
};
```

## Best Practices
- Always use the service layer instead of direct axios calls
- Services handle all HTTP concerns (headers, authentication, error handling)
- Type safety is enforced through Zod schemas
- Each service file contains only related endpoints
- The index.ts file provides convenient imports for all services

---
*Generated on November 14, 2026*