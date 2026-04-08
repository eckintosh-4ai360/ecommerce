'use client';

import { useState, useEffect, useCallback } from 'react';
import { ApiError } from '@/lib/api-client';

export interface UseApiOptions {
  skip?: boolean;
  refetchInterval?: number;
  onSuccess?: (data: any) => void;
  onError?: (error: ApiError) => void;
}

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: ApiError | null;
}

/**
 * Custom hook for fetching data from API with caching and error handling
 */
export function useApi<T>(
  fetcher: () => Promise<any>,
  options: UseApiOptions = {}
): UseApiState<T> & { refetch: () => Promise<void> } {
  const { skip = false, refetchInterval, onSuccess, onError } = options;
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetch = useCallback(async () => {
    if (skip) {
      setState((prev) => ({ ...prev, loading: false }));
      return;
    }

    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));
      const result = await fetcher();
      const data = result.data || result;

      setState({
        data,
        loading: false,
        error: null,
      });

      onSuccess?.(data);
    } catch (error) {
      const apiError: ApiError = {
        message: error instanceof Error ? error.message : 'Unknown error',
        status: 500,
      };

      setState({
        data: null,
        loading: false,
        error: apiError,
      });

      onError?.(apiError);
    }
  }, [skip, fetcher, onSuccess, onError]);

  useEffect(() => {
    fetch();

    if (refetchInterval) {
      const interval = setInterval(fetch, refetchInterval);
      return () => clearInterval(interval);
    }
  }, [fetch, refetchInterval]);

  return {
    ...state,
    refetch: fetch,
  };
}
