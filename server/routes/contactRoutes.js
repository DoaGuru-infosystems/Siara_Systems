import express from "express";

import {
    createContact,
    getContacts,
    getContactById,
    updateContactStatus,
    deleteContact
} from "../controllers/contactController.js";

import { verifyAdmin } from "../middleware/authMiddleware.js";
import contactRateLimiter from "../middleware/contactRateLimiter.js";

const router = express.Router();

// Public route
router.post("/", contactRateLimiter, createContact);

// Protected admin routes
router.get("/", verifyAdmin, getContacts);
router.get("/:id", verifyAdmin, getContactById);
router.patch("/:id/status", verifyAdmin, updateContactStatus);
router.delete("/:id", verifyAdmin, deleteContact);

export default router;
