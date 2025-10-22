import db from "../config/db.js";

// Laporan harian
export const getDailyReport = (req, res) => {
  const sql = `
    SELECT 
      DATE(created_at) AS date,
      COUNT(*) AS total_orders,
      SUM(p.amount) AS total_income
    FROM orders o
    JOIN payments p ON o.id = p.order_id
    WHERE DATE(o.created_at) = CURDATE()
    GROUP BY DATE(o.created_at)
  `;
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: "Failed to fetch daily report" });
    res.json(result[0] || { message: "No transactions today" });
  });
};

// Laporan mingguan
export const getWeeklyReport = (req, res) => {
  const sql = `
    SELECT 
      WEEK(o.created_at) AS week,
      COUNT(*) AS total_orders,
      SUM(p.amount) AS total_income
    FROM orders o
    JOIN payments p ON o.id = p.order_id
    WHERE YEAR(o.created_at) = YEAR(CURDATE())
    GROUP BY WEEK(o.created_at)
    ORDER BY WEEK(o.created_at) DESC LIMIT 1
  `;
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: "Failed to fetch weekly report" });
    res.json(result[0] || { message: "No transactions this week" });
  });
};

// Laporan bulanan
export const getMonthlyReport = (req, res) => {
  const sql = `
    SELECT 
      MONTH(o.created_at) AS month,
      COUNT(*) AS total_orders,
      SUM(p.amount) AS total_income
    FROM orders o
    JOIN payments p ON o.id = p.order_id
    WHERE YEAR(o.created_at) = YEAR(CURDATE())
    GROUP BY MONTH(o.created_at)
    ORDER BY MONTH(o.created_at) DESC LIMIT 1
  `;
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: "Failed to fetch monthly report" });
    res.json(result[0] || { message: "No transactions this month" });
  });
};
