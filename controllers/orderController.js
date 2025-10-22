import db from "../config/db.js";

// ===============================
// 1️⃣ BUAT PESANAN BARU
// ===============================
export const createOrder = (req, res) => {
  try {
    const { user_id, items } = req.body;

    if (!user_id || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        error: "Data pesanan tidak lengkap. Pastikan user_id dan items dikirim."
      });
    }

    // 🧾 Simpan data utama pesanan (tabel orders)
    const sqlOrder = "INSERT INTO orders (user_id, status) VALUES (?, 'pending')";
    db.query(sqlOrder, [user_id], (err, result) => {
      if (err) {
        console.error("❌ Error insert ke orders:", err.sqlMessage);
        return res.status(500).json({ error: "Gagal membuat pesanan" });
      }

      const orderId = result.insertId;
      const values = items.map((i) => [orderId, i.menu_id, i.quantity]);

      const sqlItems = "INSERT INTO order_items (order_id, menu_id, quantity) VALUES ?";
      db.query(sqlItems, [values], (err2) => {
        if (err2) {
          console.error("❌ Error insert ke order_items:", err2.sqlMessage);
          return res.status(500).json({ error: "Gagal menyimpan detail pesanan" });
        }

        res.status(201).json({
          message: "Pesanan berhasil dibuat",
          orderId,
          total_items: items.length,
          items,
        });
      });
    });
  } catch (error) {
    console.error("❌ Error di createOrder:", error);
    res.status(500).json({ error: "Terjadi kesalahan server" });
  }
};

// ===============================
// 2️⃣ LIHAT SEMUA PESANAN
// ===============================
export const getOrders = (req, res) => {
  const sql = `
    SELECT 
      o.id AS order_id,
      o.user_id,
      o.status,
      o.created_at,
      i.menu_id,
      i.quantity,
      m.name AS menu_name,
      m.price AS menu_price
    FROM orders o
    JOIN order_items i ON o.id = i.order_id
    JOIN menu m ON i.menu_id = m.id
    ORDER BY o.id DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error("❌ Error getOrders:", err.sqlMessage);
      return res.status(500).json({ error: "Gagal mengambil data pesanan" });
    }

    res.status(200).json(result);
  });
};

// ===============================
// 3️⃣ LIHAT PESANAN BERDASARKAN ID
// ===============================
export const getOrderById = (req, res) => {
  const { id } = req.params;
  const sql = `
    SELECT 
      o.id AS order_id,
      o.user_id,
      o.status,
      o.created_at,
      i.menu_id,
      i.quantity,
      m.name AS menu_name,
      m.price AS menu_price
    FROM orders o
    JOIN order_items i ON o.id = i.order_id
    JOIN menu m ON i.menu_id = m.id
    WHERE o.id = ?
  `;
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("❌ Error getOrderById:", err.sqlMessage);
      return res.status(500).json({ error: "Gagal mengambil data pesanan" });
    }
    if (result.length === 0) {
      return res.status(404).json({ error: "Pesanan tidak ditemukan" });
    }

    res.status(200).json(result);
  });
};

// ===============================
// 4️⃣ UPDATE STATUS PESANAN
// ===============================
export const updateOrderStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ error: "Status baru harus dikirim" });
  }

  const sql = "UPDATE orders SET status = ? WHERE id = ?";
  db.query(sql, [status, id], (err, result) => {
    if (err) {
      console.error("❌ Error updateOrderStatus:", err.sqlMessage);
      return res.status(500).json({ error: "Gagal mengubah status pesanan" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Pesanan tidak ditemukan" });
    }

    res.status(200).json({ message: "Status pesanan berhasil diperbarui", id, status });
  });
};

// ===============================
// 5️⃣ HAPUS PESANAN
// ===============================
export const deleteOrder = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM orders WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("❌ Error deleteOrder:", err.sqlMessage);
      return res.status(500).json({ error: "Gagal menghapus pesanan" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Pesanan tidak ditemukan" });
    }

    res.status(200).json({ message: "Pesanan berhasil dihapus", id });
  });
};
