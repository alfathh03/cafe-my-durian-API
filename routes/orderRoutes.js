import express from "express";
import {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder
} from "../controllers/orderController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Buat pesanan baru (customer)
router.post("/", verifyToken, createOrder);

// Lihat semua pesanan (admin/kasir)
router.get("/", verifyToken, getOrders);

// Lihat pesanan berdasarkan ID
router.get("/:id", verifyToken, getOrderById);

// Ubah status pesanan (admin/kasir)
router.put("/:id", verifyToken, updateOrderStatus);

// Hapus pesanan (admin)
router.delete("/:id", verifyToken, deleteOrder);

export default router;
