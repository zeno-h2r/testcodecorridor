const express = require("express");
const jwt = require("jsonwebtoken");
const { users } = require("../db");

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "dev-only-fallback-secret";

// Test-only login: accepts a username, issues a token for that user.
// No password check on purpose — this is a demo project, not real auth.
router.post("/login", (req, res) => {
  const { username } = req.body || {};
  const user = users.find((u) => u.username === username);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  return res.json({ token });
});

module.exports = router;
