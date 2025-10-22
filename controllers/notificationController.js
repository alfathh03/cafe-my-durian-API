import db from "../config/db.js";

// Kirim notifikasi ke user
export const sendNotification = (req, res) => {
  const { user_id, message, status } = req.body;
  const sql = "INSERT INTO notifications (user_id, message, status) VALUES (?, ?, ?)";
  db.query(sql, [user_id, message, status], (err) => {
    if (err) return res.status(500).json({ error: "Failed to send notification" });
    res.json({ message: "Notification sent successfully" });
  });
};

// Lihat notifikasi user
export const getNotifications = (req, res) => {
  const userId = req.params.user_id;
  const sql = "SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC";
  db.query(sql, [userId], (err, result) => {
    if (err) return res.status(500).json({ error: "Failed to fetch notifications" });
    res.json(result);
  });
};
