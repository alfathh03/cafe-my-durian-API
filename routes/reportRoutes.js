import express from "express";
import { getDailyReport, getWeeklyReport, getMonthlyReport } from "../controllers/reportController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/daily", verifyToken, getDailyReport);
router.get("/weekly", verifyToken, getWeeklyReport);
router.get("/monthly", verifyToken, getMonthlyReport);

export default router;
