import db from "../config/db.js";

import sharp from "sharp";
import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";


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


// Get All Blogs
export const getAllBlogs = async (req, res) => {
    try {
        const [blogs] = await db.execute(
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
            ORDER BY created_at DESC`
        );

        return res.status(200).json({
            success: true,
            total: blogs.length,
            blogs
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