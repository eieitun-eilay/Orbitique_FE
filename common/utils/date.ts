export function formatDate(date: Date | string | number, options: Intl.DateTimeFormatOptions = {}): string {
  const d = new Date(date);
  if (isNaN(d.getTime())) {
    return 'Invalid Date';
  }
  
  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  };
  
  return d.toLocaleDateString(undefined, { ...defaultOptions, ...options });
}

export function formatTime(date: Date | string | number, options: Intl.DateTimeFormatOptions = {}): string {
  const d = new Date(date);
  if (isNaN(d.getTime())) {
    return 'Invalid Time';
  }
  
  const defaultOptions: Intl.DateTimeFormatOptions = {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  };
  
  return d.toLocaleTimeString(undefined, { ...defaultOptions, ...options });
}

export function formatDateTime(date: Date | string | number, options: Intl.DateTimeFormatOptions = {}): string {
  const d = new Date(date);
  if (isNaN(d.getTime())) {
    return 'Invalid Date';
  }
  
  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  };
  
  return d.toLocaleString(undefined, { ...defaultOptions, ...options });
}

export function getDaysSince(date: Date | string | number): number {
  const d = new Date(date);
  if (isNaN(d.getTime())) {
    return 0;
  }
  
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - d.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays;
}