import { INITIAL_RESOURCES } from '@/common/constants/resources';

export function calculateMissionScore(
  day: number,
  resources: { water: number; oxygen: number; food: number; energy: number },
  buildings: Array<{ type: string; status: string }>,
  events: Array<{ id: string; outcome: string }>
): {
  score: number;
  rating: 'excellent' | 'good' | 'fair' | 'poor';
  summary: string;
} {
  let score = 0;
  
  // Base score for surviving
  if (day >= 30) {
    score += 1000;
  }
  
  // Resource bonus
  const resourceBonus = (
    Math.min(100, Math.round((resources.water / 300) * 100)) +
    Math.min(100, Math.round((resources.oxygen / 90) * 100)) +
    Math.min(100, Math.round((resources.food / 90) * 100)) +
    Math.min(100, Math.round((resources.energy / 180) * 100))
  ) / 4;
  
  score += resourceBonus * 5;
  
  // Building bonus
  const activeBuildings = buildings.filter(b => b.status === 'active').length;
  score += activeBuildings * 50;
  
  // Event bonus/penalty
  const successfulEvents = events.filter(e => 
    e.outcome.toLowerCase().includes('success') ||
    e.outcome.toLowerCase().includes('completed')
  ).length;
  
  const failedEvents = events.filter(e => 
    e.outcome.toLowerCase().includes('failed') ||
    e.outcome.toLowerCase().includes('error')
  ).length;
  
  score += successfulEvents * 100;
  score -= failedEvents * 50;
  
  // Rating
  let rating: 'excellent' | 'good' | 'fair' | 'poor';
  if (score >= 2500) {
    rating = 'excellent';
  } else if (score >= 2000) {
    rating = 'good';
  } else if (score >= 1500) {
    rating = 'fair';
  } else {
    rating = 'poor';
  }
  
  // Summary
  let summary = `Survived ${day} days with ${activeBuildings} active buildings.`;
  if (day >= 30) {
    summary += ' Mission completed successfully!';
  }
  
  return {
    score: Math.max(0, Math.round(score)),
    rating,
    summary
  };
}

export function getMissionRatingColor(rating: string): string {
  switch (rating) {
    case 'excellent':
      return 'text-green-400';
    case 'good':
      return 'text-blue-400';
    case 'fair':
      return 'text-yellow-400';
    case 'poor':
      return 'text-red-400';
    default:
      return 'text-gray-400';
  }
}