import { useQuery } from "@tanstack/react-query";
import { fetchSession } from "../../api/adminApi";
import { adminKeys } from "../../lib/adminQueryKeys";

/**
 * Verifies the admin cookie once and caches the result for 5 minutes, so
 * moving between admin routes does not call /auth/me again.
 * If the cookie expires meanwhile, the next admin request returns 401 and the
 * axios interceptor signals AdminLayout (see AUTH_EXPIRED_EVENT).
 */
export const useAdminSession = ({ enabled = true } = {}) =>
  useQuery({
    queryKey: adminKeys.session,
    queryFn: ({ signal }) => fetchSession(signal),
    enabled,
    staleTime: 5 * 60 * 1000,
    retry: false,
    select: (data) => (data?.success && data.admin ? data.admin : null),
  });
