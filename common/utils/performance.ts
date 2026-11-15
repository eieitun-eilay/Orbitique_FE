export function measurePerformance<T>(
  operation: () => T,
  label: string = 'Operation'
): { result: T; duration: number } {
  const start = performance.now();
  const result = operation();
  const end = performance.now();
  
  console.log(`${label} completed in ${end - start}ms`);
  
  return {
    result,
    duration: end - start
  };
}

export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): T {
  let inThrottle: boolean;
  return function(this: any, ...args: any[]) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  } as T;
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): T {
  let timeoutId: ReturnType<typeof setTimeout>;
  return function(this: any, ...args: any[]) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  } as T;
}