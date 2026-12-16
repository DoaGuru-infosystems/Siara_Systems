import React, { useState, useEffect, useMemo } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Layout } from "../../layouts/Layout";
import { Icon } from "../../components/common/Icon";
import api from "../../api/axios";
import { blogPosts as initialBlogPosts } from "../../data/blog";
import { serviceCategories } from "../../data/services";

const normalizePublicBlog = (b) => {
  const matchedCat = serviceCategories.find(
    (c) => c.title === b.division || c.slug === b.division
  );
  const keywords = (b.meta_keywords || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const rawDate = b.published_at || b.created_at;

  return {
    id: b.id,
    slug: b.slug || "",
    title: b.title || "",
    categorySlug: matchedCat?.slug || serviceCategories[0]?.slug || "technology-ai",
    categoryLabel: matchedCat?.title || b.division || "Insights",
    author: b.author || "SiaraSystems",
    metaTitle: b.meta_title || b.title || "",
    metaDescription: b.meta_description || b.short_description || "",
    metaKeywords: b.meta_keywords || "",
    tags: keywords,
    excerpt: b.short_description || "",
    contentHtml: b.content || "",
    image: b.cover_image || initialBlogPosts[0]?.image || "",
    imageAlt: b.image_alt_text || b.title || "",
    featured: Boolean(b.is_featured),
    published: b.status === "published",
    date: rawDate
      ? new Date(rawDate).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : "",
    takeaways: [],
  };
};

export const Blog = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPost, setSelectedPost] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    let active = true;
    const fetchPublishedBlogs = async () => {
      setLoading(true);
      try {
        const { data } = await api.get("/blogs/public");
        if (active && data?.success && Array.isArray(data.blogs)) {
          setPosts(data.blogs.map(normalizePublicBlog));
        }
      } catch {
        if (active) {
          setPosts(initialBlogPosts);
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchPublishedBlogs();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (slug) {
      const found = posts.find((p) => p.slug === slug) || null;
      setSelectedPost(found);
    } else {
      setSelectedPost(null);
    }
  }, [slug, posts]);

  const openPost = (post) => {
    setSelectedPost(post);
    if (post?.slug) {
      navigate(`/blog/${post.slug}`);
    }
  };

  const closePost = () => {
    setSelectedPost(null);
    if (slug) {
      navigate("/blog");
    }
  };

  useEffect(() => {
    document.title = selectedPost
      ? `${selectedPost.metaTitle || selectedPost.title} — Siarasystems`
      : "Blog & Insights — Siarasystems";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = selectedPost
      ? selectedPost.metaDescription || selectedPost.excerpt
      : "Read articles, engineering notes, growth playbooks, and creative insights from Siarasystems.";

    let metaKeys = document.querySelector('meta[name="keywords"]');
    if (selectedPost?.metaKeywords) {
      if (!metaKeys) {
        metaKeys = document.createElement("meta");
        metaKeys.name = "keywords";
        document.head.appendChild(metaKeys);
      }
      metaKeys.content = selectedPost.metaKeywords;
    } else if (metaKeys) {
      metaKeys.content = "";
    }
  }, [selectedPost]);

  useEffect(() => {
    if (!selectedPost) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") closePost();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedPost, slug]);

  const publishedPosts = useMemo(
    () => posts.filter((p) => p.published !== false),
    [posts]
  );

  const featuredPost = useMemo(
    () => publishedPosts.find((p) => p.featured) || publishedPosts[0],
    [publishedPosts]
  );

  const filterTabs = useMemo(
    () => [
      { id: "all", label: "All Posts" },
      ...serviceCategories.map((c) => ({ id: c.slug, label: c.title })),
    ],
    []
  );

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publishedPosts.filter((post) => {
      const matchesCat =
        activeCategory === "all" || post.categorySlug === activeCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.categoryLabel.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        (post.tags || []).some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [publishedPosts, activeCategory, searchQuery]);

  const getCategoryCount = (catId) =>
    catId === "all"
      ? publishedPosts.length
      : publishedPosts.filter((p) => p.categorySlug === catId).length;

  return (
    <Layout
      breadcrumbTitle={"Insights & Journal"}
      breadcrumbSubtitle={"Blog"}
      breadcrumbDescription={
        "Engineering notes, growth playbooks, creative breakdowns, and advisory perspectives from Siarasystems."
      }
    >
      <section className="siara-blog-section pt-90 pb-100">
        <div className="container">
          {loading ? (
            <div className="text-center py-5">
              <div
                className="spinner-border text-dark"
                role="status"
                style={{ width: "2.25rem", height: "2.25rem" }}
              >
                <span className="visually-hidden">Loading articles...</span>
              </div>
              <p className="text-muted mt-3 mb-0" style={{ fontSize: "14px" }}>
                Loading published articles...
              </p>
            </div>
          ) : (
            <>
          {/* Featured Spotlight */}
          {featuredPost && (
            <motion.article
              className="siara-blog-featured mb-55"
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="row g-0 align-items-stretch">
                <div className="col-lg-6">
                  <div className="siara-blog-featured-thumb">
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.imageAlt || featuredPost.title}
                      loading="eager"
                    />
                    <span className="siara-blog-featured-pill">
                      Featured · {featuredPost.categoryLabel}
                    </span>
                  </div>
                </div>
                <div className="col-lg-6 d-flex flex-column justify-content-center">
                  <div className="siara-blog-featured-body">
                    <div className="siara-blog-meta mb-12">
                      <span>By {featuredPost.author || "SiaraSystems"}</span>
                      <span>·</span>
                      <span>{featuredPost.date}</span>
                    </div>
                    <h2 className="siara-blog-featured-title">
                      {featuredPost.title}
                    </h2>
                    <p className="siara-blog-featured-desc">
                      {featuredPost.excerpt}
                    </p>
                    <div className="siara-portfolio-tags mb-20">
                      {featuredPost.tags.map((tag) => (
                        <span key={tag} className="siara-blog-dark-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={() => openPost(featuredPost)}
                        className="siara-cat-cross-btn-primary"
                      >
                        <span>Read Full Article</span>
                        <Icon name="arrow-right" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          )}

          {/* Filter & Search Toolbar */}
          <div className="siara-blog-toolbar mb-40">
            <div
              className="siara-port-filter-bar"
              role="tablist"
              aria-label="Filter blog posts by division"
            >
              {filterTabs.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`siara-port-filter-btn ${isActive ? "is-active" : ""
                      }`}
                  >
                    <span>{tab.label}</span>
                    <span className="siara-port-filter-count">
                      {getCategoryCount(tab.id)}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="siara-dir-search siara-blog-search">
              <Icon name="magnifying-glass" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles or topics..."
                aria-label="Search blog articles"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="siara-dir-search-clear"
                >
                  <Icon name="xmark" />
                </button>
              )}
            </div>
          </div>

          {/* Articles Grid */}
          {filteredPosts.length === 0 ? (
            <div className="siara-blog-empty text-center">
              <h3 className="mb-10">No matching articles found</h3>
              <p className="text-muted mb-20">
                Try clearing your search filter or switching to All Posts.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("all");
                  setSearchQuery("");
                }}
                className="siara-contact-submit-btn"
              >
                <span>Reset Filters</span>
              </button>
            </div>
          ) : (
            <motion.div layout={!prefersReducedMotion} className="row g-4">
              <AnimatePresence mode="popLayout">
                {filteredPosts.map((post, index) => (
                  <motion.div
                    key={post.id}
                    layout={!prefersReducedMotion}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 16 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.97 }
                    }
                    transition={{
                      duration: 0.28,
                      delay: prefersReducedMotion ? 0 : (index % 3) * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="col-lg-4 col-md-6 d-flex"
                  >
                    <article className="siara-portfolio-card w-100">
                      <button
                        type="button"
                        onClick={() => openPost(post)}
                        className="siara-portfolio-thumb border-0 p-0 text-start w-100"
                        style={{ cursor: "pointer" }}
                      >
                        <img
                          src={post.image}
                          alt={post.imageAlt || post.title}
                          loading="lazy"
                        />
                        <span className="siara-portfolio-cat-badge">
                          {post.categoryLabel}
                        </span>
                      </button>

                      <div className="siara-portfolio-body">
                        <div className="siara-blog-card-meta mb-10 d-flex flex-wrap align-items-center gap-2">
                          <span style={{ color: "#0b8a7b", fontWeight: 600 }}>
                            By {post.author || "SiaraSystems"}
                          </span>
                          <span>·</span>
                          <span>{post.date}</span>
                        </div>

                        <h3 className="siara-portfolio-title">
                          <button
                            type="button"
                            onClick={() => openPost(post)}
                            className="siara-blog-title-btn"
                          >
                            {post.title}
                          </button>
                        </h3>

                        <p className="siara-portfolio-desc">{post.excerpt}</p>

                        <div className="siara-portfolio-footer d-flex align-items-center justify-content-between">
                          <button
                            type="button"
                            onClick={() => openPost(post)}
                            className="siara-portfolio-link border-0 bg-transparent p-0"
                            style={{ cursor: "pointer" }}
                          >
                            <span>Read Article</span>
                            <Icon name="arrow-right" />
                          </button>
                          <Link
                            to={`/services/${post.categorySlug}`}
                            className="siara-port-inquire-link"
                          >
                            Division
                          </Link>
                        </div>
                      </div>
                    </article>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
            </>
          )}
        </div>
      </section>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            className="siara-blog-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePost}
            role="dialog"
            aria-modal="true"
            aria-label={selectedPost.title}
          >
            <motion.div
              className="siara-blog-modal"
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }
              }
              onClick={(e) => e.stopPropagation()}
            >
              <div className="siara-blog-modal-thumb">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.imageAlt || selectedPost.title}
                />
                <div className="siara-blog-modal-thumb-overlay" />
                <span className="siara-blog-modal-cat-pill">
                  {selectedPost.categoryLabel}
                </span>
                <button
                  type="button"
                  className="siara-blog-modal-close"
                  onClick={closePost}
                  aria-label="Close article"
                >
                  <Icon name="xmark" />
                </button>
              </div>

              <div className="siara-blog-modal-body">
                <div className="d-flex flex-wrap align-items-center gap-2 mb-12">
                  <span className="siara-portfolio-tag">
                    {selectedPost.categoryLabel}
                  </span>
                  <span className="text-muted" style={{ fontSize: "13px" }}>
                    {selectedPost.date}
                  </span>
                </div>

                <h2 className="siara-blog-modal-title">{selectedPost.title}</h2>
                <p className="text-muted mb-20" style={{ fontSize: "13.5px" }}>
                  By {selectedPost.author}
                </p>

                {selectedPost.contentHtml ? (
                  <div
                    className="siara-blog-modal-prose"
                    dangerouslySetInnerHTML={{
                      __html: selectedPost.contentHtml,
                    }}
                  />
                ) : (
                  <div className="siara-blog-modal-prose">
                    {(selectedPost.content || []).map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                )}

                {selectedPost.takeaways?.length > 0 && (
                  <div className="siara-cat-included-box mt-20 mb-25">
                    <div className="siara-cat-included-title">
                      Key Takeaways
                    </div>
                    <ul className="siara-cat-included-list">
                      {selectedPost.takeaways.map((pt, i) => (
                        <li key={i}>
                          <Icon name="check" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="d-flex flex-wrap gap-2">
                  <Link
                    to={`/services/${selectedPost.categorySlug}`}
                    className="siara-contact-submit-btn text-decoration-none"
                    onClick={() => setSelectedPost(null)}
                  >
                    <span>Explore {selectedPost.categoryLabel}</span>
                    <Icon name="arrow-right" />
                  </Link>
                  <Link
                    to="/contact"
                    className="siara-contact-reset-btn text-decoration-none d-inline-flex align-items-center"
                    onClick={() => setSelectedPost(null)}
                  >
                    <span>Discuss a Project</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default Blog;
