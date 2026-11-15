export function animateValue(
  from: number,
  to: number,
  duration: number,
  callback: (value: number) => void,
  easing: (t: number) => number = t => t
): () => void {
  const start = performance.now();
  
  const animate = (timestamp: number) => {
    const elapsed = timestamp - start;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easing(progress);
    const value = from + (to - from) * easedProgress;
    
    callback(value);
    
    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  };
  
  requestAnimationFrame(animate);
  
  return () => {
    // Cancel animation if needed
  };
}

export function easeIn(t: number): number {
  return t * t;
}

export function easeOut(t: number): number {
  return t * (2 - t);
}

export function easeInOut(t: number): number {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

export function animateElement(
  element: HTMLElement,
  properties: Record<string, number>,
  duration: number = 300,
  easing: (t: number) => number = easeInOut
): () => void {
  const startValues: Record<string, number> = {};
  
  for (const prop in properties) {
    const value = element.style[prop as any];
    startValues[prop] = value ? parseFloat(value) : 0;
  }
  
  const animate = (timestamp: number) => {
    const start = performance.now();
    const elapsed = timestamp - start;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easing(progress);
    
    for (const prop in properties) {
      const startValue = startValues[prop];
      const endValue = properties[prop];
      const value = startValue + (endValue - startValue) * easedProgress;
      element.style[prop as any] = `${value}px`;
    }
    
    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  };
  
  requestAnimationFrame(animate);
  
  return () => {
    // Cancel animation if needed
  };
}