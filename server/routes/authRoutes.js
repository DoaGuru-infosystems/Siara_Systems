import express from "express";

import {
    loginAdmin,
    getCurrentAdmin,
    logoutAdmin
} from "../controllers/authController.js";

import { verifyAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Login
router.post("/login", loginAdmin);

// Check login session
router.get("/me", verifyAdmin, getCurrentAdmin);

// Logout
router.post("/logout", logoutAdmin);

export default router;