import express from "express";
import {
  getSummary,
  getCategoryTotals,
  getRecent
} from "../controllers/dashboardController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/summary", protect, getSummary);
router.get("/category", protect, getCategoryTotals);
router.get("/recent", protect, getRecent);

export default router;