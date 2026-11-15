# Greenhouse Gameplay Feature

## Overview
This feature implements the Simple Farming gameplay for the Greenhouse building in the Orbitique game. Players can plant crops (Lettuce or Potato), wait for them to grow through daily simulation, and harvest them for Food and score points.

## Game Mechanics

### Crop Types
| Crop | Growing Time | Planting Water | Planting Energy | Harvest Food | Harvest Score |
|------|--------------|----------------|-----------------|--------------|---------------|
| Lettuce | 2 days | 10 L | 5 kWh | 30 kg | 20 pts |
| Potato | 3 days | 15 L | 8 kWh | 45 kg | 30 pts |

### Rules
- One Greenhouse can grow only one crop at a time
- Crops must be planted with sufficient resources
- Growth progresses each day during mission simulation
- Harvest is only available when crop is fully grown

## UI States

### State A - Empty Greenhouse
- Shows operational status
- Displays crop selection buttons (Lettuce/Potato)

### State B - Select Crop
- Shows crop details (growing time, resource requirements, harvest rewards)
- Enables planting only when resources are sufficient
- Cancel option to return to empty state

### State C - Crop Growing
- Shows current growth progress as percentage
- Displays expected harvest day
- Shows "HARVEST NOT READY" message

### State D - Ready to Harvest
- Shows harvest reward details
- Enables harvest button
- After harvest, returns to empty state

## Components

### Core Components
- `GreenhouseModal` - Main modal component that manages all states
- `CropSelection` - Reusable component for selecting crops
- `CropPlanting` - Reusable component for planting confirmation
- `CropHarvest` - Reusable component for harvest confirmation
- `GreenhouseStatus` - Reusable component for displaying greenhouse status
- `ResourceDisplay` - Reusable component for displaying resource levels

### Hooks
- `useGreenhouseStatus` - Fetches greenhouse status from API
- `usePlantCrop` - Mutates to plant a crop
- `useHarvestCrop` - Mutates to harvest a crop

## API Integration
- Uses `greenhouseService` for API communication
- Follows REST conventions with GET, PATCH, and POST requests
- Integrates with existing mission and building endpoints

## Dependencies
- React hooks (useState, useEffect, useCallback)
- Zod for schema validation
- Axios for HTTP requests
- TypeScript for type safety

## Future Enhancements
- Add multiple farming plots
- Implement fertilizer system
- Add temperature control mechanics
- Include pest management system
- Add crop variety expansion
- Implement storage capacity limits
- Add weather effects on growth rate

## Testing Notes
- All components are designed to be unit testable
- Mock data patterns are established for testing
- Resource checking logic is isolated for easy testing
- State transitions are clearly defined and testable

## Implementation Status
✅ MVP completed with Simple Farming mechanics
✅ All four UI states implemented
✅ Resource checking integrated
✅ API integration complete
✅ Reusable component architecture established
✅ TypeScript type safety implemented
✅ Responsive design maintained