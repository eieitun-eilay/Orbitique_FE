export function getResourceState(value: number, type: string): 'healthy' | 'warning' | 'critical' | 'unavailable' {
  switch (type) {
    case 'water':
      if (value <= 0) return 'unavailable';
      if (value > 200) return 'healthy';
      if (value > 100) return 'warning';
      return 'critical';
    
    case 'oxygen':
      if (value <= 0) return 'unavailable';
      if (value > 150) return 'healthy';
      if (value > 75) return 'warning';
      return 'critical';
    
    case 'food':
      if (value <= 0) return 'unavailable';
      if (value > 225) return 'healthy';
      if (value > 112) return 'warning';
      return 'critical';
    
    case 'energy':
      if (value <= 0) return 'unavailable';
      if (value > 400) return 'healthy';
      if (value > 200) return 'warning';
      return 'critical';
    
    default:
      return 'unavailable';
  }
}