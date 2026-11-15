# Orbitique FE Navigation Structure Implementation

## Overview
This document describes the implementation of the navigation structure and screens for the Orbitique FE project based on the detailed requirements provided.

## Navigation Flow

The overall navigation structure follows this flow:

```
START MISSION
     |
     v
MISSION CONTROL
     |
+----+----+
|    |    |
v    v    v
OVERVIEW BASE REPORTS
     |
+----+----+
|    |    |
v    v    v
Resources Buildings Alerts
     |
+----+----+
|    |    |
v    v    v
Build Upgrade Repair
     |
     v
CONFIRM ACTION
     |
     v
UPDATE BASE DATA
     |
     v
PREPARE DAY
     |
     v
NEXT DAY
     |
     v
DAILY SIMULATION
     |
     v
DAILY REPORT
     |
     v
MISSION CONTROL (New Day)
```

## Implemented Screens

### 1. Mission Control Overview (Screen 1)
- **Purpose**: First screen after entering an active mission
- **Layout**: Two-column layout with sidebar navigation and main content
- **Features**:
  - Mission day counter (Day 01 / 30)
  - Crew count display (3 Astronauts)
  - Resource cards with visual states (green/yellow/red/grey)
  - Resource trends and daily forecast
  - Active alerts section
  - Base condition status
  - "MANAGE BASE" action button

### 2. Base Management (Screen 2)
- **Purpose**: Most important gameplay screen
- **Layout**: Three-section layout (Base Overview, Building Management, Resource Status)
- **Features**:
  - Base status summary (Operational: 5 / 5)
  - Interactive base map showing building locations
  - Building management grid with status indicators
  - Resource status section with enhanced resource cards
  - "+ BUILD NEW FACILITY" and "PREPARE NEXT DAY" action buttons
  - Building details modal with STATUS/EFFECT/LEVEL tabs and AVAILABLE ACTIONS

### 3. Build New Facility (Screen 3)
- **Purpose**: Building selection and confirmation screen
- **Layout**: Building selection grid and confirmation modal
- **Features**:
  - Building selection grid with cost information
  - Building confirmation modal showing required resources
  - Current resources display
  - After construction resource calculation
  - Insufficient resources state with disabled "CONFIRM BUILD" button
  - Visual state indicators for resource availability

## Component Architecture

### Reusable Components
- `EnhancedResourceCard`: Resource card component with visual states (healthy/warning/critical/unavailable)
- `getResourceState()`: Utility function to determine resource states based on thresholds
- `UpdatedSidebar`: Sidebar navigation component matching the recommended structure
- `UpdatedAppLayout`: App layout component supporting the new navigation structure

### Page Routes
- `/mission-control`: Mission Control Overview screen
- `/base-management`: Base Management screen
- `/build-facility`: Build New Facility screen

## Resource State Logic

Resource states are determined by the following thresholds:

| Resource | Healthy | Warning | Critical | Unavailable |
|----------|---------|---------|----------|-------------|
| Water    | > 200L  | > 100L  | > 0L     | ≤ 0L        |
| Oxygen   | > 150kg | > 75kg  | > 0kg    | ≤ 0kg       |
| Food     | > 225kg | > 112kg | > 0kg    | ≤ 0kg       |
| Energy   | > 400kW | > 200kW | > 0kW    | ≤ 0kW       |

## Integration Notes

- The existing `MissionDashboard` component has been updated to serve as the `MissionControl` screen
- Navigation links have been updated across all relevant components to point to the new routes
- All resource displays now use the consistent `EnhancedResourceCard` component with proper state handling
- The resource state logic is centralized in `getResourceState()` utility function for maintainability

## Future Enhancements

- Backend integration for real-time resource data
- Dynamic building effects based on backend calculations
- Persistent state management for mission progress
- Responsive design improvements for mobile devices
- Accessibility enhancements for screen readers