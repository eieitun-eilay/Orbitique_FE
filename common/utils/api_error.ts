export class ApiError extends Error {
  constructor(
    public message: string,
    public status: number,
    public statusText: string,
    public details?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export function handleApiError(error: any): ApiError {
  if (error instanceof ApiError) return error;
  
  if (error?.response?.data?.message) {
    return new ApiError(
      error.response.data.message,
      error.response.status,
      error.response.statusText,
      error.response.data
    );
  }
  
  if (error?.message) {
    return new ApiError(
      error.message,
      error.status || 500,
      error.statusText || 'Unknown Error',
      error
    );
  }
  
  return new ApiError(
    'An unknown error occurred',
    500,
    'Unknown Error',
    error
  );
}

export function isApiError(error: any): error is ApiError {
  return error instanceof ApiError;
}