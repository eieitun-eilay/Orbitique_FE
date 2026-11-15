export function validateRequired(value: string | number | null | undefined, message: string = 'This field is required'): string | null {
  if (value == null || value === '' || (typeof value === 'string' && value.trim() === '')) {
    return message;
  }
  return null;
}

export function validateNumber(value: string | number, min?: number, max?: number, message?: string): string | null {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  
  if (isNaN(num)) {
    return message || 'This field must be a number';
  }
  
  if (min !== undefined && num < min) {
    return message || `This field must be greater than or equal to ${min}`;
  }
  
  if (max !== undefined && num > max) {
    return message || `This field must be less than or equal to ${max}`;
  }
  
  return null;
}

export function validateEmail(value: string, message: string = 'Please enter a valid email address'): string | null {
  const emailRegex = /^[^s@]+@[^s@]+.[^s@]+$/;
  if (!emailRegex.test(value)) {
    return message;
  }
  return null;
}

export function validatePassword(value: string, minLength: number = 8, message?: string): string | null {
  if (value.length < minLength) {
    return message || `Password must be at least ${minLength} characters long`;
  }
  return null;
}

export function validateUrl(value: string, message: string = 'Please enter a valid URL'): string | null {
  try {
    new URL(value);
    return null;
  } catch {
    return message;
  }
}