/**
 * Central query keys for the admin panel.
 *
 * Invalidation map (what a mutation refreshes):
 *   blog create / update / status / featured / delete -> adminKeys.blogs + adminKeys.dashboard
 *   inquiry status / delete                            -> adminKeys.inquiries + adminKeys.dashboard
 *   logout / session expired                           -> whole cache is cleared
 *
 * Invalidating a prefix (e.g. adminKeys.blogs) marks every list/detail below it
 * as stale, but only the queries currently on screen are refetched.
 */
export const adminKeys = {
  all: ["admin"],
  session: ["admin", "session"],
  dashboard: ["admin", "dashboard"],
  divisions: ["admin", "divisions"],

  blogs: ["admin", "blogs"],
  blogList: (params) => ["admin", "blogs", "list", params],
  blogDetail: (id) => ["admin", "blogs", "detail", String(id)],

  inquiries: ["admin", "inquiries"],
  inquiryList: (params) => ["admin", "inquiries", "list", params],
};
