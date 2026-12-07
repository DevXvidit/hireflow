import { QueryClient } from '@tanstack/react-query';

import { AppError } from '@/lib/api-client';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: (failureCount, error) => {
        if (error instanceof AppError && error.status && error.status < 500) return false;
        return failureCount < 2;
      },
    },
  },
});
