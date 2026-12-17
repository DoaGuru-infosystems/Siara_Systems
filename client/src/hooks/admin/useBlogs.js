import { useCallback } from "react";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  fetchBlogById,
  fetchBlogs,
  patchBlogFeatured,
  patchBlogStatus,
  removeBlog,
  saveBlog,
} from "../../api/adminApi";
import { adminKeys } from "../../lib/adminQueryKeys";
import { normalizeBlogPost } from "../../lib/adminNormalizers";

const EMPTY_COUNTS = { all: 0, published: 0, draft: 0 };

const selectBlogs = (data) => ({
  posts: (data?.blogs || []).map(normalizeBlogPost),
  pagination: data?.pagination || { page: 1, limit: 5, total: 0, totalPages: 1 },
  counts: data?.counts || EMPTY_COUNTS,
});

/** params: { page, limit, search } */
export const useBlogsList = ({ page, limit, search }) => {
  const params = { page, limit };
  if (search) params.search = search;

  return useQuery({
    queryKey: adminKeys.blogList(params),
    queryFn: ({ signal }) => fetchBlogs(params, signal),
    placeholderData: keepPreviousData,
    select: selectBlogs,
  });
};

/**
 * Full post for the edit form. Always fresh (staleTime 0) so an editor never
 * starts from outdated content, but it is cached while the form is open.
 */
export const useFetchBlogForEdit = () => {
  const queryClient = useQueryClient();
  return useCallback(
    (id) =>
      queryClient.fetchQuery({
        queryKey: adminKeys.blogDetail(id),
        queryFn: ({ signal }) => fetchBlogById(id, signal),
        staleTime: 0,
      }),
    [queryClient]
  );
};

const useInvalidateBlogs = () => {
  const queryClient = useQueryClient();
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: adminKeys.blogs }),
      // Blog totals / published count on the dashboard changed too.
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard }),
    ]);
};

export const useSaveBlog = () => {
  const invalidate = useInvalidateBlogs();
  return useMutation({ mutationFn: saveBlog, onSuccess: invalidate });
};

export const useUpdateBlogStatus = () => {
  const invalidate = useInvalidateBlogs();
  return useMutation({ mutationFn: patchBlogStatus, onSuccess: invalidate });
};

export const useUpdateBlogFeatured = () => {
  const invalidate = useInvalidateBlogs();
  return useMutation({ mutationFn: patchBlogFeatured, onSuccess: invalidate });
};

export const useDeleteBlog = () => {
  const invalidate = useInvalidateBlogs();
  return useMutation({ mutationFn: removeBlog, onSuccess: invalidate });
};
