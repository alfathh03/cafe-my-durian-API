import db from "../config/db.js";

export const getMenus = (req, res) => {
  db.query("SELECT * FROM menu", (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(result);
  });
};

export const addMenu = (req, res) => {
  const { name, price, category } = req.body;
  db.query("INSERT INTO menu (name, price, category) VALUES (?, ?, ?)",
    [name, price, category],
    (err) => {
      if (err) return res.status(500).json({ error: "Failed to add menu" });
      res.json({ message: "Menu added successfully" });
    });
};
