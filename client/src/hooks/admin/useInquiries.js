import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  fetchInquiries,
  patchInquiryStatus,
  removeInquiry,
} from "../../api/adminApi";
import { adminKeys } from "../../lib/adminQueryKeys";
import { normalizeContactInquiry } from "../../lib/adminNormalizers";

const EMPTY_COUNTS = { all: 0, new: 0, read: 0, replied: 0 };

// Module-level so the reference is stable and `select` only re-runs on new data.
const selectInquiries = (data) => ({
  inquiries: (data?.contacts || []).map(normalizeContactInquiry),
  pagination: data?.pagination || { page: 1, limit: 5, total: 0, totalPages: 1 },
  counts: data?.counts || EMPTY_COUNTS,
});

/**
 * params: { page, limit, status, search }  ("all"/"" are dropped from the URL)
 * The previous page stays on screen while the next one loads.
 */
export const useInquiriesList = ({ page, limit, status, search }) => {
  const params = { page, limit };
  if (status && status !== "all") params.status = status;
  if (search) params.search = search;

  return useQuery({
    queryKey: adminKeys.inquiryList(params),
    queryFn: ({ signal }) => fetchInquiries(params, signal),
    placeholderData: keepPreviousData,
    select: selectInquiries,
  });
};

const useInvalidateInquiries = () => {
  const queryClient = useQueryClient();
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: adminKeys.inquiries }),
      // "Open inquiries" / "recent inquiries" on the dashboard changed too.
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard }),
    ]);
};

export const useUpdateInquiryStatus = () => {
  const invalidate = useInvalidateInquiries();
  return useMutation({ mutationFn: patchInquiryStatus, onSuccess: invalidate });
};

export const useDeleteInquiry = () => {
  const invalidate = useInvalidateInquiries();
  return useMutation({ mutationFn: removeInquiry, onSuccess: invalidate });
};
