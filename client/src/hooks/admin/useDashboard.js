import { useQuery } from "@tanstack/react-query";
import { fetchDashboardSummary, fetchDivisions } from "../../api/adminApi";
import { adminKeys } from "../../lib/adminQueryKeys";
import { normalizeContactInquiry } from "../../lib/adminNormalizers";

const selectSummary = (data) => {
  const s = data?.summary;
  if (!s) return null;
  return {
    divisions: s.divisions,
    blogs: s.blogs,
    inquiries: {
      total: s.inquiries.total,
      open: s.inquiries.open,
      recent: (s.inquiries.recent || []).map(normalizeContactInquiry),
    },
  };
};

/** One request for every Overview number + 4 recent inquiries. */
export const useDashboardSummary = () =>
  useQuery({
    queryKey: adminKeys.dashboard,
    queryFn: ({ signal }) => fetchDashboardSummary(signal),
    staleTime: 60 * 1000,
    select: selectSummary,
  });

/** Division catalog changes only with a deploy, so cache it for an hour. */
export const useDivisions = () =>
  useQuery({
    queryKey: adminKeys.divisions,
    queryFn: ({ signal }) => fetchDivisions(signal),
    staleTime: 60 * 60 * 1000,
    select: (data) => data?.divisions || [],
  });
