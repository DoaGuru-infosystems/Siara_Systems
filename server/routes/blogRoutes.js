import express from "express";
import {
    createBlog,
    getAllBlogs,
    getPublicBlogs,
    getPublicBlogBySlug,
    getBlogById,
    updateBlog,
    updateBlogStatus,
    updateBlogFeatured,
    deleteBlog
} from "../controllers/blogController.js";
import { verifyAdmin } from "../middleware/authMiddleware.js";
import { uploadBlogImage as uploadBlogImageController } 
    from "../controllers/blogController.js";

import uploadBlogImage from "../middleware/uploadBlogImage.js";

const router = express.Router();

// Public blog routes
router.get("/public", getPublicBlogs);
router.get("/public/:slug", getPublicBlogBySlug);

// Admin blog routes
router.post("/", verifyAdmin, createBlog);
router.get("/", verifyAdmin, getAllBlogs);
router.get("/:id", verifyAdmin, getBlogById);
router.put("/:id", verifyAdmin, updateBlog);
router.patch("/:id/status", verifyAdmin, updateBlogStatus);
router.patch("/:id/featured", verifyAdmin, updateBlogFeatured);
router.delete("/:id", verifyAdmin, deleteBlog);
router.post(
    "/upload-image",
    verifyAdmin,
    uploadBlogImage.single("coverImage"),
    uploadBlogImageController
);

export default router;