export function getEventImpactColor(impact: string): string {
  switch (impact) {
    case 'positive':
      return 'bg-green-500 text-green-100';
    case 'negative':
      return 'bg-red-500 text-red-100';
    case 'neutral':
      return 'bg-yellow-500 text-yellow-100';
    default:
      return 'bg-gray-500 text-gray-200';
  }
}

export function getEventImpactText(impact: string): string {
  switch (impact) {
    case 'positive':
      return 'POSITIVE';
    case 'negative':
      return 'NEGATIVE';
    case 'neutral':
      return 'NEUTRAL';
    default:
      return 'UNKNOWN';
  }
}

export function getEventOutcomeColor(outcome: string): string {
  if (outcome.toLowerCase().includes('success') || outcome.toLowerCase().includes('completed')) {
    return 'text-green-400';
  }
  if (outcome.toLowerCase().includes('failed') || outcome.toLowerCase().includes('error')) {
    return 'text-red-400';
  }
  return 'text-blue-400';
}