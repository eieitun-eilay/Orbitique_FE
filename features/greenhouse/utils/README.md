# Greenhouse Feature

This feature implements the Simple Farming gameplay for the Greenhouse building.

## Features

- **Crop Selection**: Lettuce and Potato options
- **Planting**: Spend Water and Energy resources to plant crops
- **Growing**: Track growth progress over mission days
- **Harvesting**: Collect Food and Score points when crops are ready

## Game Rules

| Mechanic | Lettuce | Potato |
|----------|---------|--------|
| Growing time | 2 days | 3 days |
| Planting Water | 10 L | 15 L |
| Planting Energy | 5 kWh | 8 kWh |
| Harvest Food | 30 kg | 45 kg |
| Harvest Score | 20 pts | 30 pts |

## Implementation Details

- Uses React hooks for state management
- Integrates with existing API service pattern
- Follows the same styling and UI patterns as other components
- Includes proper TypeScript type definitions
- Reusable component architecture