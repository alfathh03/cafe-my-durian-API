import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createUser, findUserByEmail } from "../models/user.js";

const SECRET = "mydurian_secret";

// REGISTER
export const register = (req, res) => {
  const { name, email, password, role } = req.body;
  bcrypt.hash(password, 10, (err, hash) => {
    if (err) return res.status(500).json({ error: "Server error" });
    createUser({ name, email, password: hash, role }, (err2) => {
      if (err2) return res.status(400).json({ error: "Email already registered" });
      res.json({ message: "User registered successfully" });
    });
  });
};

// LOGIN
export const login = (req, res) => {
  const { email, password } = req.body;
  findUserByEmail(email, (err, result) => {
    if (err || result.length === 0)
      return res.status(404).json({ error: "User not found" });

    const user = result[0];
    bcrypt.compare(password, user.password, (err2, match) => {
      if (!match) return res.status(401).json({ error: "Invalid password" });
      const token = jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: "1d" });
      res.json({ message: "Login success", token, user: { id: user.id, name: user.name, role: user.role } });
    });
  });
};
