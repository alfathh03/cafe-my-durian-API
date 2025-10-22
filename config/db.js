import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "mydurian",
});

db.connect((err) => {
  if (err) throw err;
  console.log("✅ Database connected successfully!");
});

export default db;
