import express from "express";
import { sendNotification, getNotifications } from "../controllers/notificationController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, sendNotification);
router.get("/:user_id", verifyToken, getNotifications);

export default router;
