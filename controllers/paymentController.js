import db from "../config/db.js";

// Simulasi pembayaran
export const createPayment = (req, res) => {
  const { order_id, amount, method } = req.body;

  // Simulasi sukses (seolah dari payment gateway)
  const sql = "INSERT INTO payments (order_id, amount, method, status) VALUES (?, ?, ?, ?)";
  db.query(sql, [order_id, amount, method, "success"], (err) => {
    if (err) return res.status(500).json({ error: "Payment failed" });

    // Update status pesanan menjadi 'dibayar'
    const update = "UPDATE orders SET status = 'dibayar' WHERE id = ?";
    db.query(update, [order_id], (err2) => {
      if (err2) return res.status(500).json({ error: "Failed to update order" });

      res.json({
        message: "Payment successful",
        payment: {
          order_id,
          amount,
          method,
          status: "success"
        }
      });
    });
  });
};
