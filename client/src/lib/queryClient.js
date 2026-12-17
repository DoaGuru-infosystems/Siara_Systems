import { QueryClient } from "@tanstack/react-query";

const NO_RETRY_STATUS = [401, 403, 404];

/**
 * Single QueryClient for the whole admin panel.
 *
 * - staleTime 30s: navigating between admin pages reuses cached data and does
 *   not refetch. Individual queries override this (dashboard 60s, divisions 1h).
 * - gcTime 10min: unused data stays in memory so going back is instant.
 * - Auth / not-found errors are never retried.
 * - No refetch on window focus: avoids surprise requests when switching tabs.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30 * 1000,
      gcTime: 10 * 60 * 1000,
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => {
        const status = error?.response?.status;
        if (NO_RETRY_STATUS.includes(status)) return false;
        return failureCount < 1;
      },
    },
    mutations: {
      retry: false,
    },
  },
});

/** Remove every cached admin response (logout / expired session / new login). */
export const clearAdminCache = async () => {
  await queryClient.cancelQueries();
  queryClient.clear();
};
