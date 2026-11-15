export function generateAriaLabel(label: string, context?: string): string {
  return context ? `${label} ${context}` : label;
}

export function generateAriaDescription(description: string, context?: string): string {
  return context ? `${description} ${context}` : description;
}

export function getAccessibleRole(role: string): string {
  const roles = ['button', 'link', 'navigation', 'main', 'header', 'footer', 'article', 'section'];
  return roles.includes(role) ? role : 'region';
}

export function getFocusableElements(selector: string = '[tabindex], a, button, input, select, textarea, [contenteditable]'): string {
  return selector;
}

export function isElementFocusable(element: HTMLElement): boolean {
  const tabIndex = element.getAttribute('tabindex');
  if (tabIndex === '-1') return true;
  if (tabIndex && parseInt(tabIndex) >= 0) return true;
  
  const focusableElements = 'a[href], button, input, select, textarea, [contenteditable]';
  return element.matches(focusableElements);
}