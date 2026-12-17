import express from "express";

import {
    getDashboardSummary,
    getDivisions
} from "../controllers/adminController.js";

import { verifyAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Every route below requires a valid admin session.
router.use(verifyAdmin);

router.get("/dashboard/summary", getDashboardSummary);
router.get("/divisions", getDivisions);

export default router;
