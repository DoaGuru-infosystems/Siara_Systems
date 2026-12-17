import db from "../config/db.js";

import sharp from "sharp";
import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import {
    parsePagination,
    buildPagination,
    escapeLike,
    cleanSearch
} from "../utils/queryHelpers.js";


// Generate URL-friendly slug
const generateSlug = (text) => {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
};

// Create Blog
export const createBlog = async (req, res) => {
    try {
        const {
            title,
            division,
            author,
            meta_title,
            meta_description,
            meta_keywords,
            cover_image,
            image_alt_text,
            short_description,
            content,
            status = "draft",
            is_featured = false
        } = req.body;

        // Required field validation
        if (
            !title?.trim() ||
            !division?.trim() ||
            !author?.trim() ||
            !meta_title?.trim() ||
            !meta_description?.trim() ||
            !meta_keywords?.trim() ||
            !short_description?.trim() ||
            !content?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields"
            });
        }

        // Validate publishing status
        if (!["draft", "published"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid blog status"
            });
        }

        // Validate SEO description length
        if (meta_description && meta_description.length > 160) {
            return res.status(400).json({
                success: false,
                message: "Meta description cannot exceed 160 characters"
            });
        }

        // Generate slug from Meta Title, fallback to Blog Title
        const slugSource = meta_title?.trim() || title.trim();
        const baseSlug = generateSlug(slugSource);

        if (!baseSlug) {
            return res.status(400).json({
                success: false,
                message: "A valid slug could not be generated"
            });
        }

        // Ensure slug is unique
        let slug = baseSlug;
        let counter = 1;

        while (true) {
            const [existing] = await db.execute(
                "SELECT id FROM blogs WHERE slug = ? LIMIT 1",
                [slug]
            );

            if (existing.length === 0) break;

            counter++;
            slug = `${baseSlug}-${counter}`;
        }

        // Ensure only one blog can be featured at a time
        if (Boolean(is_featured)) {
            await db.execute("UPDATE blogs SET is_featured = 0");
        }

        // Insert blog into database
        const [result] = await db.execute(
            `INSERT INTO blogs (
                title,
                division,
                admin_id,
                author,
                meta_title,
                slug,
                meta_description,
                meta_keywords,
                cover_image,
                image_alt_text,
                short_description,
                content,
                status,
                is_featured,
                published_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                title.trim(),
                division.trim(),
                req.admin.id,
                author.trim(),
                meta_title?.trim() || null,
                slug,
                meta_description?.trim() || null,
                meta_keywords?.trim() || null,
                cover_image?.trim() || null,
                image_alt_text?.trim() || null,
                short_description.trim(),
                content,
                status,
                Boolean(is_featured),
                status === "published" ? new Date() : null
            ]
        );

        return res.status(201).json({
            success: true,
            message: "Blog created successfully",
            blog: {
                id: result.insertId,
                title: title.trim(),
                slug,
                status,
                is_featured: Boolean(is_featured)
            }
        });

    } catch (error) {
        console.error("Create Blog Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to create blog"
        });
    }
};


// Get All Blogs (Admin) - paginated
// Query: ?page=1&limit=10&status=all|published|draft&search=text
export const getAllBlogs = async (req, res) => {
    try {
        const { page, limit, offset } = parsePagination(req.query);
        const search = cleanSearch(req.query.search);
        const status = ["published", "draft"].includes(req.query.status)
            ? req.query.status
            : null;

        const where = [];
        const params = [];

        if (status) {
            where.push("status = ?");
            params.push(status);
        }

        if (search) {
            const like = `%${escapeLike(search)}%`;
            where.push("(title LIKE ? OR division LIKE ?)");
            params.push(like, like);
        }

        const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";

        // LIMIT/OFFSET are validated integers (see parsePagination).
        const [listResult, totalResult, countsResult] = await Promise.all([
            db.execute(
                `SELECT
                    id,
                    title,
                    slug,
                    division,
                    author,
                    cover_image,
                    short_description,
                    status,
                    is_featured,
                    created_at,
                    updated_at
                FROM blogs
                ${whereSql}
                ORDER BY created_at DESC, id DESC
                LIMIT ${limit} OFFSET ${offset}`,
                params
            ),
            db.execute(
                `SELECT COUNT(*) AS total FROM blogs ${whereSql}`,
                params
            ),
            // Header counters ignore the current filter/search.
            db.execute(
                "SELECT status, COUNT(*) AS total FROM blogs GROUP BY status"
            )
        ]);

        const counts = { all: 0, published: 0, draft: 0 };
        countsResult[0].forEach((row) => {
            const n = Number(row.total);
            counts.all += n;
            if (counts[row.status] !== undefined) counts[row.status] = n;
        });

        return res.status(200).json({
            success: true,
            blogs: listResult[0],
            pagination: buildPagination({
                page,
                limit,
                total: Number(totalResult[0][0].total)
            }),
            counts
        });

    } catch (error) {
        console.error("Get Blogs Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch blogs"
        });
    }
};

// Get Public Published Blogs (for /blog frontend)
export const getPublicBlogs = async (req, res) => {
    try {
        const [blogs] = await db.execute(
            `SELECT
                id,
                title,
                slug,
                division,
                author,
                meta_title,
                meta_description,
                meta_keywords,
                cover_image,
                image_alt_text,
                short_description,
                content,
                status,
                is_featured,
                published_at,
                created_at
            FROM blogs
            WHERE status = 'published'
            ORDER BY is_featured DESC, published_at DESC, created_at DESC`
        );

        return res.status(200).json({
            success: true,
            total: blogs.length,
            blogs
        });

    } catch (error) {
        console.error("Get Public Blogs Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch published blogs"
        });
    }
};

// Get Public Published Blog by Slug
export const getPublicBlogBySlug = async (req, res) => {
    try {
        const { slug } = req.params;

        const [blogs] = await db.execute(
            `SELECT
                id,
                title,
                slug,
                division,
                author,
                meta_title,
                meta_description,
                meta_keywords,
                cover_image,
                image_alt_text,
                short_description,
                content,
                status,
                is_featured,
                published_at,
                created_at
            FROM blogs
            WHERE slug = ? AND status = 'published'
            LIMIT 1`,
            [slug]
        );

        if (blogs.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Blog not found"
            });
        }

        return res.status(200).json({
            success: true,
            blog: blogs[0]
        });

    } catch (error) {
        console.error("Get Public Blog Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch blog"
        });
    }
};

// Get Single Blog
export const getBlogById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid blog ID"
            });
        }

        const [blogs] = await db.execute(
            "SELECT * FROM blogs WHERE id = ? LIMIT 1",
            [id]
        );

        if (blogs.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Blog not found"
            });
        }

        return res.status(200).json({
            success: true,
            blog: blogs[0]
        });

    } catch (error) {
        console.error("Get Blog Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch blog"
        });
    }
};

// Update Blog
export const updateBlog = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid blog ID"
            });
        }

        const {
            title,
            division,
            author,
            meta_title,
            meta_description,
            meta_keywords,
            cover_image,
            image_alt_text,
            short_description,
            content,
            status,
            is_featured
        } = req.body;

        const [existingBlogs] = await db.execute(
            "SELECT id, slug, status, published_at FROM blogs WHERE id = ? LIMIT 1",
            [id]
        );

        if (existingBlogs.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Blog not found"
            });
        }

        if (
            !title?.trim() ||
            !division?.trim() ||
            !author?.trim() ||
            !meta_title?.trim() ||
            !meta_description?.trim() ||
            !meta_keywords?.trim() ||
            !short_description?.trim() ||
            !content?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields"
            });
        }

        if (!["draft", "published"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid blog status"
            });
        }

        if (meta_description && meta_description.length > 160) {
            return res.status(400).json({
                success: false,
                message: "Meta description cannot exceed 160 characters"
            });
        }

        const slugSource = meta_title?.trim() || title.trim();
        const baseSlug = generateSlug(slugSource);

        if (!baseSlug) {
            return res.status(400).json({
                success: false,
                message: "A valid slug could not be generated"
            });
        }

        let slug = baseSlug;
        let counter = 1;

        while (true) {
            const [duplicates] = await db.execute(
                "SELECT id FROM blogs WHERE slug = ? AND id != ? LIMIT 1",
                [slug, id]
            );

            if (duplicates.length === 0) break;

            counter++;
            slug = `${baseSlug}-${counter}`;
        }

        const oldBlog = existingBlogs[0];

        const publishedAt =
            status === "draft"
                ? null
                : oldBlog.published_at || new Date();

        // Ensure only one blog can be featured at a time
        if (Boolean(is_featured)) {
            await db.execute("UPDATE blogs SET is_featured = 0 WHERE id != ?", [
                id,
            ]);
        }

        await db.execute(
            `UPDATE blogs SET
                title = ?,
                division = ?,
                author = ?,
                meta_title = ?,
                slug = ?,
                meta_description = ?,
                meta_keywords = ?,
                cover_image = ?,
                image_alt_text = ?,
                short_description = ?,
                content = ?,
                status = ?,
                is_featured = ?,
                published_at = ?
            WHERE id = ?`,
            [
                title.trim(),
                division.trim(),
                author.trim(),
                meta_title?.trim() || null,
                slug,
                meta_description?.trim() || null,
                meta_keywords?.trim() || null,
                cover_image?.trim() || null,
                image_alt_text?.trim() || null,
                short_description.trim(),
                content,
                status,
                Boolean(is_featured),
                publishedAt,
                id
            ]
        );

        return res.status(200).json({
            success: true,
            message: "Blog updated successfully",
            blog: {
                id: Number(id),
                title: title.trim(),
                slug,
                status,
                is_featured: Boolean(is_featured)
            }
        });

    } catch (error) {
        console.error("Update Blog Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update blog"
        });
    }
};

// Update only the publish status (avoids GET + full PUT round trips)
export const updateBlogStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid blog ID"
            });
        }

        if (!["draft", "published"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid blog status"
            });
        }

        const [blogs] = await db.execute(
            "SELECT id FROM blogs WHERE id = ? LIMIT 1",
            [id]
        );

        if (blogs.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Blog not found"
            });
        }

        // Same rule as updateBlog: draft clears published_at,
        // published keeps the first publish date.
        await db.execute(
            `UPDATE blogs SET
                status = ?,
                published_at = CASE
                    WHEN ? = 'draft' THEN NULL
                    ELSE COALESCE(published_at, NOW())
                END
             WHERE id = ?`,
            [status, status, id]
        );

        return res.status(200).json({
            success: true,
            message: "Blog status updated successfully",
            blog: { id: Number(id), status }
        });

    } catch (error) {
        console.error("Update Blog Status Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update blog status"
        });
    }
};

// Update only the featured flag (only one blog can be featured)
export const updateBlogFeatured = async (req, res) => {
    try {
        const { id } = req.params;
        const { is_featured } = req.body;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid blog ID"
            });
        }

        if (typeof is_featured !== "boolean") {
            return res.status(400).json({
                success: false,
                message: "is_featured must be true or false"
            });
        }

        const [blogs] = await db.execute(
            "SELECT id FROM blogs WHERE id = ? LIMIT 1",
            [id]
        );

        if (blogs.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Blog not found"
            });
        }

        if (is_featured) {
            // One atomic statement: this blog on, every other blog off.
            await db.execute("UPDATE blogs SET is_featured = (id = ?)", [id]);
        } else {
            await db.execute(
                "UPDATE blogs SET is_featured = 0 WHERE id = ?",
                [id]
            );
        }

        return res.status(200).json({
            success: true,
            message: "Featured status updated successfully",
            blog: { id: Number(id), is_featured }
        });

    } catch (error) {
        console.error("Update Blog Featured Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update featured status"
        });
    }
};

// Delete Blog
export const deleteBlog = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate blog ID
        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid blog ID"
            });
        }

        // Check whether blog exists
        const [blogs] = await db.query(
            "SELECT id FROM blogs WHERE id = ?",
            [id]
        );

        if (blogs.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Blog not found"
            });
        }

        // Delete blog
        await db.query(
            "DELETE FROM blogs WHERE id = ?",
            [id]
        );

        return res.status(200).json({
            success: true,
            message: "Blog deleted successfully"
        });

    } catch (error) {
        console.error("Delete Blog Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


// Upload Image
export const uploadBlogImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select an SVG or WebP image"
            });
        }

        // Verify actual image format
        const metadata = await sharp(req.file.buffer).metadata();

        if (!["svg", "webp"].includes(metadata.format)) {
            return res.status(400).json({
                success: false,
                message: "Invalid image format"
            });
        }

        // Validate dimensions
        if (metadata.width !== 1200 || metadata.height !== 750) {
            return res.status(400).json({
                success: false,
                message: "Image dimensions must be 1200 x 750 pixels"
            });
        }

        // Create upload directory
        const uploadDir = path.join(
            process.cwd(),
            "uploads",
            "blogs"
        );

        await fs.mkdir(uploadDir, { recursive: true });

        // Generate unique filename
        const filename = `${randomUUID()}.webp`;

        const filePath = path.join(uploadDir, filename);

        // Convert uploaded image to WebP
        await sharp(req.file.buffer, {
            limitInputPixels: 1200 * 750
        })
            .webp({ quality: 90 })
            .toFile(filePath);

        return res.status(201).json({
            success: true,
            message: "Blog image uploaded successfully",
            image: {
                filename,
                path: `/uploads/blogs/${filename}`,
                width: metadata.width,
                height: metadata.height,
                originalSize: req.file.size
            }
        });

    } catch (error) {
        console.error("Blog Image Upload Error:", error);

        return res.status(400).json({
            success: false,
            message: "Invalid or unsupported image"
        });
    }
};