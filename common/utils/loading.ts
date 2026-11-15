export function createLoadingState<T>(initialValue: T): {
  value: T;
  isLoading: boolean;
  error: string | null;
} {
  return {
    value: initialValue,
    isLoading: false,
    error: null
  };
}

export function setLoadingState<T>(
  state: { value: T; isLoading: boolean; error: string | null },
  isLoading: boolean = true,
  error: string | null = null
): { value: T; isLoading: boolean; error: string | null } {
  return {
    ...state,
    isLoading,
    error
  };
}

export function setLoadedState<T>(
  state: { value: T; isLoading: boolean; error: string | null },
  value: T
): { value: T; isLoading: boolean; error: string | null } {
  return {
    ...state,
    value,
    isLoading: false,
    error: null
  };
}

export function setErrorState<T>(
  state: { value: T; isLoading: boolean; error: string | null },
  error: string
): { value: T; isLoading: boolean; error: string | null } {
  return {
    ...state,
    isLoading: false,
    error
  };
}