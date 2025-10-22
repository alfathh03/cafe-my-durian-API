import express from "express";
import { getMenus, addMenu } from "../controllers/menuController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();
router.get("/", getMenus);
router.post("/", verifyToken, addMenu);

export default router;
