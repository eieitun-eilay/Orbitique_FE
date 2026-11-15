export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

export function formatResourceValue(value: number, unit: string): string {
  return `${formatNumber(value)} ${unit}`;
}

export function formatResourceChange(change: number): string {
  const sign = change >= 0 ? '+' : '';
  return `${sign}${change}`;
}

export function getDayLabel(day: number, totalDays: number = 30): string {
  return `DAY ${day} / ${totalDays}`;
}

export function getMissionStatus(day: number, totalDays: number = 30): 'active' | 'completed' | 'failed' {
  if (day >= totalDays) return 'completed';
  if (day <= 0) return 'failed';
  return 'active';
}