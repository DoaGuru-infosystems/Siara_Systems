import React, { useState, useMemo, useRef } from "react";
import { useDebounce } from "@uidotdev/usehooks";
import { Link, useOutletContext } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Icon } from "../../components/common/Icon";
import api from "../../api/axios";
import { serviceCategories } from "../../data/services";
import { RichTextEditor } from "../../components/admin/RichTextEditor";

const STANDARD_IMG_W = 1200;
const STANDARD_IMG_H = 750;
const STANDARD_IMG_MAX_KB = 500;

const toSlug = (text) =>
  (text || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const EMPTY_POST_FORM = {
  title: "",
  author: "SiaraSystems",
  metaTitle: "",
  metaDescription: "",
  metaKeywords: "",
  categorySlug: serviceCategories[0]?.slug || "technology-ai",
  excerpt: "",
  contentHtml: "",
  published: true,
  isFeatured: false,
  image: "",
  imageName: "",
  imageAlt: "",
};

export const AdminBlog = () => {
  const { posts, blogsLoading, blogsError, refreshBlogs } = useOutletContext();
  const prefersReducedMotion = useReducedMotion();

  const [blogSearch, setBlogSearch] = useState("");
  // const [searchInput, setSearchInput] = useState("");
  const [showNewPostForm, setShowNewPostForm] = useState(false);
  const [editingPostId, setEditingPostId] = useState(null);
  const [newPost, setNewPost] = useState(EMPTY_POST_FORM);
  const [imageNotice, setImageNotice] = useState("");
  const [imageMeta, setImageMeta] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [savingPost, setSavingPost] = useState(false);
  const [loadingEditId, setLoadingEditId] = useState(null);
  const [busyRowId, setBusyRowId] = useState(null);
  const [formError, setFormError] = useState("");

  const { publishedCount, draftCount } = useMemo(() => {
    const published = posts.filter((p) => p.published !== false).length;
    return {
      publishedCount: published,
      draftCount: posts.length - published,
    };
  }, [posts]);

  // const timer = useRef(null);

  // function handleBlogSearch(e) {
  //   const value = e.target.value;

  //   // Input instantly update
  //   setSearchInput(value);

  //   // Previous timer cancel
  //   clearTimeout(timer.current);

  //   // Apply search after 500ms
  //   timer.current = setTimeout(() => {
  //     setBlogSearch(value);
  //   }, 500);
  // }


  // Debounce search value by 500ms
  const debouncedSearch = useDebounce(blogSearch, 500);


  const filteredPosts = useMemo(() => {
    // const q = blogSearch.trim().toLowerCase();
    const q = debouncedSearch.trim().toLowerCase()
    if (!q) return posts;
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q)
    );
  }, [posts, debouncedSearch]);

  const checkImageDimensions = (src, fileSizeKB = null) => {
    if (!src) {
      setImageNotice("");
      setImageMeta(null);
      return;
    }
    const probe = new window.Image();
    probe.onload = () => {
      const w = probe.naturalWidth;
      const h = probe.naturalHeight;
      setImageMeta({ w, h, kb: fileSizeKB });
      const issues = [];
      if (w !== STANDARD_IMG_W || h !== STANDARD_IMG_H) {
        issues.push(
          `${w}×${h} px (required ${STANDARD_IMG_W}×${STANDARD_IMG_H} px)`
        );
      }
      if (fileSizeKB !== null && fileSizeKB > STANDARD_IMG_MAX_KB) {
        issues.push(`${fileSizeKB} KB (max ${STANDARD_IMG_MAX_KB} KB)`);
      }
      if (issues.length > 0) {
        setImageNotice(
          `Image does not match blog requirements: ${issues.join(" · ")}.`
        );
      } else {
        setImageNotice("");
      }
    };
    probe.onerror = () => {
      setImageMeta(null);
      setImageNotice("");
    };
    probe.src = src;
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isAllowedFormat =
      file.type === "image/webp" ||
      file.type === "image/svg+xml" ||
      /\.(svg|webp)$/i.test(file.name);

    if (!isAllowedFormat) {
      setImageNotice(
        `Unsupported file "${file.name}". Only .svg and .webp images are allowed.`
      );
      setImageMeta(null);
      e.target.value = "";
      return;
    }

    const fileSizeKB = Math.round(file.size / 1024);
    if (file.size > STANDARD_IMG_MAX_KB * 1024) {
      setImageNotice(
        `File size (${fileSizeKB} KB) exceeds the ${STANDARD_IMG_MAX_KB} KB limit.`
      );
      setImageMeta(null);
      e.target.value = "";
      return;
    }

    setUploadingImage(true);
    setImageNotice("");

    try {
      const formData = new FormData();
      formData.append("coverImage", file);

      const { data } = await api.post("/blogs/upload-image", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (data?.success && data.image?.path) {
        setNewPost((p) => ({
          ...p,
          image: data.image.path,
          imageName: file.name,
        }));
        setImageMeta({
          w: data.image.width,
          h: data.image.height,
          kb: Math.round((data.image.originalSize || file.size) / 1024),
        });
      } else {
        setImageNotice(data?.message || "Failed to upload blog image.");
      }
    } catch (err) {
      setImageNotice(
        err.response?.data?.message || "Failed to upload blog image."
      );
      setImageMeta(null);
    } finally {
      setUploadingImage(false);
      e.target.value = "";
    }
  };

  const resetPostForm = () => {
    setNewPost(EMPTY_POST_FORM);
    setEditingPostId(null);
    setImageNotice("");
    setImageMeta(null);
    setFormError("");
    setShowNewPostForm(false);
  };

  const handleEditPost = async (post) => {
    setLoadingEditId(post.id);
    setFormError("");
    try {
      const { data } = await api.get(`/blogs/${post.id}`);
      const full = data?.blog || post;
      const matchedCat =
        serviceCategories.find(
          (c) => c.title === full.division || c.slug === full.division
        ) || serviceCategories[0];

      setEditingPostId(full.id);
      setNewPost({
        title: full.title || "",
        author: full.author || "SiaraSystems",
        metaTitle: full.meta_title || "",
        metaDescription: full.meta_description || "",
        metaKeywords: full.meta_keywords || "",
        categorySlug: matchedCat?.slug || "technology-ai",
        excerpt: full.short_description || "",
        contentHtml: full.content || "",
        published: full.status === "published",
        isFeatured: Boolean(full.is_featured),
        image: full.cover_image || "",
        imageName: "",
        imageAlt: full.image_alt_text || "",
      });
      setImageNotice("");
      setImageMeta(null);
      setShowNewPostForm(true);
      if (full.cover_image) {
        checkImageDimensions(full.cover_image, null);
      }
      const mainEl = document.querySelector(".siara-admin-main");
      if (mainEl) mainEl.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setFormError(
        err.response?.data?.message || "Failed to load blog details for editing."
      );
    } finally {
      setLoadingEditId(null);
    }
  };

  const handleSavePost = async (e) => {
    e.preventDefault();
    setFormError("");

    const title = newPost.title.trim();
    const author = newPost.author.trim() || "SiaraSystems";
    const metaTitle = newPost.metaTitle.trim();
    const metaDescription = newPost.metaDescription.trim();
    const metaKeywords = newPost.metaKeywords.trim();
    const shortDescription = newPost.excerpt.trim();
    const plainContent = newPost.contentHtml.replace(/<[^>]*>/g, "").trim();
    const content = plainContent
      ? newPost.contentHtml
      : `<p>${shortDescription}</p>`;

    if (
      !title ||
      !metaTitle ||
      !metaDescription ||
      !metaKeywords ||
      !shortDescription ||
      !content
    ) {
      setFormError("Please fill all required fields.");
      return;
    }

    if (metaDescription.length > 160) {
      setFormError("Meta description cannot exceed 160 characters.");
      return;
    }

    const cat =
      serviceCategories.find((c) => c.slug === newPost.categorySlug) ||
      serviceCategories[0];

    const payload = {
      title,
      division: cat.title,
      author,
      meta_title: metaTitle,
      meta_description: metaDescription,
      meta_keywords: metaKeywords,
      cover_image: newPost.image.trim() || null,
      image_alt_text: newPost.imageAlt.trim() || null,
      short_description: shortDescription,
      content,
      status: newPost.published ? "published" : "draft",
      is_featured: Boolean(newPost.isFeatured),
    };

    setSavingPost(true);
    try {
      if (editingPostId) {
        await api.put(`/blogs/${editingPostId}`, payload);
      } else {
        await api.post("/blogs", payload);
      }
      await refreshBlogs();
      resetPostForm();
    } catch (err) {
      setFormError(
        err.response?.data?.message || "Failed to save blog post."
      );
    } finally {
      setSavingPost(false);
    }
  };

  const buildUpdatePayloadFromFull = (full, overrides = {}) => ({
    title: full.title,
    division: full.division,
    author: full.author,
    meta_title: full.meta_title || null,
    meta_description: full.meta_description || null,
    meta_keywords: full.meta_keywords || null,
    cover_image: full.cover_image || null,
    image_alt_text: full.image_alt_text || null,
    short_description: full.short_description,
    content: full.content,
    status: full.status,
    is_featured: Boolean(full.is_featured),
    ...overrides,
  });

  const handleToggleFeatured = async (post) => {
    setBusyRowId(post.id);
    setFormError("");
    try {
      const { data } = await api.get(`/blogs/${post.id}`);
      const full = data?.blog;
      if (!full) return;
      await api.put(
        `/blogs/${post.id}`,
        buildUpdatePayloadFromFull(full, {
          is_featured: !Boolean(full.is_featured),
        })
      );
      await refreshBlogs();
    } catch (err) {
      setFormError(
        err.response?.data?.message || "Failed to update featured status."
      );
    } finally {
      setBusyRowId(null);
    }
  };

  const handleTogglePublished = async (post) => {
    setBusyRowId(post.id);
    setFormError("");
    try {
      const { data } = await api.get(`/blogs/${post.id}`);
      const full = data?.blog;
      if (!full) return;
      const nextStatus = full.status === "published" ? "draft" : "published";
      await api.put(
        `/blogs/${post.id}`,
        buildUpdatePayloadFromFull(full, { status: nextStatus })
      );
      await refreshBlogs();
    } catch (err) {
      setFormError(
        err.response?.data?.message || "Failed to update publish status."
      );
    } finally {
      setBusyRowId(null);
    }
  };

  const handleDeletePost = async (id) => {
    setBusyRowId(id);
    setFormError("");
    try {
      await api.delete(`/blogs/${id}`);
      if (editingPostId === id) {
        resetPostForm();
      }
      await refreshBlogs();
    } catch (err) {
      setFormError(
        err.response?.data?.message || "Failed to delete blog post."
      );
    } finally {
      setBusyRowId(null);
    }
  };


  return (
    <motion.div
      initial={prefersReducedMotion ? {} : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
    >
      <div className="siara-admin-panel">
        <div className="siara-admin-panel-head flex-wrap gap-3">
          <div className="d-flex flex-wrap align-items-center gap-3">
            <div className="siara-dir-search" style={{ minWidth: "240px" }}>
              <Icon name="magnifying-glass" />
              <input
                type="text"
                value={blogSearch}
                onChange={(e) => setBlogSearch(e.target.value)}
                placeholder="Filter blog posts..."
                aria-label="Filter blog posts"
              />
              {blogSearch && (
                <button
                  type="button"
                  onClick={() => {
                    setBlogSearch("")
                  }}
                  className="siara-dir-search-clear"
                  aria-label="Clear filter"
                >
                  <Icon name="xmark" />
                </button>
              )}
            </div>

            <div className="d-flex flex-wrap align-items-center gap-2">
              <span className="siara-admin-status is-new">
                Total: {posts.length}
              </span>
              <span className="siara-admin-status is-new">
                Published: {publishedCount}
              </span>
              <span className="siara-admin-status is-in-review">
                Draft: {draftCount}
              </span>
              {blogSearch.trim() && (
                <span className="siara-admin-cell-sub">
                  Showing {filteredPosts.length} of {posts.length}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (showNewPostForm) {
                resetPostForm();
              } else {
                setEditingPostId(null);
                setNewPost(EMPTY_POST_FORM);
                setImageNotice("");
                setImageMeta(null);
                setShowNewPostForm(true);
              }
            }}
            className="siara-contact-submit-btn"
            style={{ padding: "10px 18px", fontSize: "13.5px" }}
          >
            <Icon name={showNewPostForm ? "minus" : "plus"} />
            <span>
              {showNewPostForm
                ? editingPostId
                  ? "Cancel Edit"
                  : "Cancel"
                : "New Blog Post"}
            </span>
          </button>
        </div>

        {(blogsError || formError) && (
          <div className="siara-contact-error mb-15" role="alert">
            <Icon name="circle-exclamation" className="me-2" />
            {formError || blogsError}
          </div>
        )}

        {showNewPostForm && (
          <form
            onSubmit={handleSavePost}
            className="siara-admin-draft-form mb-25"
          >
            <div className="d-flex align-items-center justify-content-between mb-15">
              <h4
                className="mb-0"
                style={{
                  fontSize: "15.5px",
                  fontWeight: 700,
                  color: "#20282d",
                }}
              >
                {editingPostId ? "Edit Blog Post" : "Create New Blog Post"}
              </h4>
              <span className="siara-admin-kpi-sub">
                Slug generated from Meta Title
              </span>
            </div>

            <div className="row g-3">
              <div className="col-md-5">
                <label className="siara-contact-label">Post Title *</label>
                <input
                  type="text"
                  className="siara-contact-input"
                  placeholder="e.g. Learn React JS for Beginners!"
                  value={newPost.title}
                  onChange={(e) =>
                    setNewPost((p) => ({ ...p, title: e.target.value }))
                  }
                  required
                />
              </div>
              <div className="col-md-4">
                <label className="siara-contact-label">Division</label>
                <select
                  className="siara-contact-input"
                  value={newPost.categorySlug}
                  onChange={(e) =>
                    setNewPost((p) => ({
                      ...p,
                      categorySlug: e.target.value,
                    }))
                  }
                >
                  {serviceCategories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-3">
                <label className="siara-contact-label">Author</label>
                <input
                  type="text"
                  className="siara-contact-input"
                  placeholder="SiaraSystems"
                  value={newPost.author}
                  onChange={(e) =>
                    setNewPost((p) => ({ ...p, author: e.target.value }))
                  }
                />
              </div>

              <div className="col-md-6">
                <div className="d-flex justify-content-between align-items-center">
                  <label className="siara-contact-label">
                    Meta Title (SEO &amp; URL Slug) *
                  </label>
                  <span className="siara-admin-char-count">
                    {newPost.metaTitle.length}/60
                  </span>
                </div>
                <input
                  type="text"
                  className="siara-contact-input"
                  placeholder="e.g. Learn React JS for Beginners!"
                  value={newPost.metaTitle}
                  onChange={(e) =>
                    setNewPost((p) => ({
                      ...p,
                      metaTitle: e.target.value,
                    }))
                  }
                  required
                />
                <div
                  className="mt-1"
                  style={{ fontSize: "12px", color: "#0b8a7b" }}
                >
                  URL:{" "}
                  <code>
                    /blog/
                    {toSlug(newPost.metaTitle.trim() || newPost.title) ||
                      "your-post-slug"}
                  </code>
                </div>
              </div>

              <div className="col-md-6">
                <div className="d-flex justify-content-between align-items-center">
                  <label className="siara-contact-label">
                    Meta Description (SEO) *
                  </label>
                  <span className="siara-admin-char-count">
                    {newPost.metaDescription.length}/160
                  </span>
                </div>
                <input
                  type="text"
                  className="siara-contact-input"
                  placeholder="Concise search engine summary (120-160 chars)..."
                  value={newPost.metaDescription}
                  onChange={(e) =>
                    setNewPost((p) => ({
                      ...p,
                      metaDescription: e.target.value,
                    }))
                  }
                  required
                />
              </div>

              <div className="col-12">
                <label className="siara-contact-label">
                  Meta Keywords (comma-separated) *
                </label>
                <input
                  type="text"
                  className="siara-contact-input"
                  placeholder="e.g. React JS, Frontend Development, JavaScript"
                  value={newPost.metaKeywords}
                  onChange={(e) =>
                    setNewPost((p) => ({
                      ...p,
                      metaKeywords: e.target.value,
                    }))
                  }
                  required
                />
              </div>

              <div className="col-12">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
                  <label className="siara-contact-label mb-1">
                    Cover Image (.svg or .webp only)
                  </label>
                  <span className="siara-admin-size-hint">
                    Allowed: .svg, .webp · Standard size: {STANDARD_IMG_W}×
                    {STANDARD_IMG_H} px (16:10), max {STANDARD_IMG_MAX_KB} KB
                    {imageMeta && (
                      <>
                        {" "}
                        · Current: {imageMeta.w}×{imageMeta.h} px
                        {imageMeta.kb !== null ? ` (${imageMeta.kb} KB)` : ""}
                      </>
                    )}
                  </span>
                </div>
                <div className="siara-admin-upload-row">
                  <label className="siara-admin-upload-btn">
                    <input
                      type="file"
                      accept=".svg,.webp,image/svg+xml,image/webp"
                      onChange={handleImageUpload}
                      hidden
                    />
                    <span>
                      {uploadingImage
                        ? "Uploading..."
                        : newPost.imageName
                          ? `Uploaded: ${newPost.imageName}`
                          : "Upload .svg / .webp"}
                    </span>
                  </label>
                  <input
                    type="text"
                    className="siara-contact-input"
                    placeholder="Or paste .svg / .webp image URL (https://...)"
                    value={
                      newPost.image.startsWith("data:") ? "" : newPost.image
                    }
                    onChange={(e) => {
                      const val = e.target.value;
                      setNewPost((p) => ({
                        ...p,
                        image: val,
                        imageName: "",
                      }));
                      if (
                        val.trim() &&
                        !/(\.svg|\.webp)(\?|#|$)|^data:image\/(svg\+xml|webp)/i.test(
                          val.trim()
                        )
                      ) {
                        setImageNotice(
                          "Only .svg and .webp image URLs are allowed."
                        );
                        setImageMeta(null);
                      } else {
                        checkImageDimensions(val, null);
                      }
                    }}
                  />
                  {newPost.image && (
                    <div className="siara-admin-img-preview">
                      <img
                        src={newPost.image}
                        alt={newPost.imageAlt || "Cover preview"}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setNewPost((p) => ({
                            ...p,
                            image: "",
                            imageName: "",
                          }));
                          setImageNotice("");
                          setImageMeta(null);
                        }}
                        aria-label="Remove cover image"
                      >
                        <Icon name="xmark" />
                      </button>
                    </div>
                  )}
                </div>

                {imageNotice && (
                  <div className="siara-admin-img-warning mt-2" role="alert">
                    <Icon name="circle-exclamation" />
                    <span>{imageNotice}</span>
                  </div>
                )}
              </div>

              <div className="col-md-8">
                <label className="siara-contact-label">
                  Image Alt Text (Accessibility &amp; SEO)
                </label>
                <input
                  type="text"
                  className="siara-contact-input"
                  placeholder="Describe the cover image for screen readers & search..."
                  value={newPost.imageAlt}
                  onChange={(e) =>
                    setNewPost((p) => ({ ...p, imageAlt: e.target.value }))
                  }
                />
              </div>
              <div className="col-md-4">
                <label className="siara-contact-label">Publish Status</label>
                <select
                  className="siara-contact-input"
                  value={newPost.published === false ? "draft" : "published"}
                  onChange={(e) =>
                    setNewPost((p) => ({
                      ...p,
                      published: e.target.value === "published",
                    }))
                  }
                >
                  <option value="published">Published (Live on /blog)</option>
                  <option value="draft">Draft (Hidden from /blog)</option>
                </select>
              </div>

              <div className="col-12">
                <label className="siara-contact-label">
                  Short Card Description *
                </label>
                <textarea
                  rows="2"
                  className="siara-contact-textarea"
                  style={{ minHeight: "74px" }}
                  placeholder="Brief summary shown on the blog listing card..."
                  value={newPost.excerpt}
                  onChange={(e) =>
                    setNewPost((p) => ({ ...p, excerpt: e.target.value }))
                  }
                  required
                ></textarea>
              </div>

              <div className="col-12">
                <label className="siara-contact-label">
                  Blog Content (Rich Text Editor)
                </label>
                <RichTextEditor
                  value={newPost.contentHtml}
                  onChange={(html) =>
                    setNewPost((p) => ({ ...p, contentHtml: html }))
                  }
                />
              </div>
            </div>
            <div className="d-flex flex-wrap gap-2 mt-15">
              <button
                type="submit"
                disabled={savingPost || uploadingImage}
                className="siara-contact-submit-btn"
                style={{ padding: "10px 20px", fontSize: "13.5px" }}
              >
                <span>
                  {savingPost
                    ? "Saving..."
                    : editingPostId
                      ? "Update Blog Post"
                      : "Save Blog Post"}
                </span>
                <Icon name="check" />
              </button>
              <button
                type="button"
                onClick={resetPostForm}
                className="siara-contact-reset-btn"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="siara-admin-table-wrap">
          <table className="siara-admin-table">
            <thead>
              <tr>
                <th>Article</th>
                <th>Division</th>
                <th>Status</th>
                <th>Featured</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {blogsLoading ? (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-muted">
                    Loading blog posts...
                  </td>
                </tr>
              ) : filteredPosts.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-muted">
                    No blog posts found.
                  </td>
                </tr>
              ) : (
                filteredPosts.map((post) => (
                  <tr key={post.id}>
                    <td>
                      <div className="d-flex align-items-center gap-3">
                        {post.image && (
                          <img
                            src={post.image}
                            alt={post.title}
                            className="siara-admin-row-thumb"
                          />
                        )}
                        <div>
                          <strong>{post.title}</strong>
                          <div className="siara-admin-cell-sub">{post.date}</div>
                        </div>
                      </div>
                    </td>
                    <td>{post.categoryLabel}</td>
                    <td>
                      <button
                        type="button"
                        disabled={busyRowId === post.id}
                        onClick={() => handleTogglePublished(post)}
                        className={`siara-admin-status border-0 ${post.published !== false ? "is-new" : "is-in-review"
                          }`}
                        style={{ cursor: "pointer" }}
                        title="Click to toggle Published / Draft"
                      >
                        {post.published !== false ? "Published" : "Draft"}
                      </button>
                    </td>
                    <td>
                      <button
                        type="button"
                        disabled={busyRowId === post.id}
                        onClick={() => handleToggleFeatured(post)}
                        className={`siara-admin-pill-toggle ${post.featured ? "is-on" : ""
                          }`}
                      >
                        {post.featured ? "Featured" : "Standard"}
                      </button>
                    </td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <button
                          type="button"
                          disabled={loadingEditId === post.id}
                          onClick={() => handleEditPost(post)}
                          className="siara-admin-edit-btn"
                        >
                          {loadingEditId === post.id ? "Loading..." : "Edit"}
                        </button>
                        <Link
                          to={`/blog/${post.slug}`}
                          className="siara-admin-link-btn"
                        >
                          Open ↗
                        </Link>
                        <button
                          type="button"
                          disabled={busyRowId === post.id}
                          onClick={() => handleDeletePost(post.id)}
                          className="siara-admin-del-btn"
                          aria-label={`Remove ${post.title}`}
                        >
                          Remove
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default AdminBlog;
