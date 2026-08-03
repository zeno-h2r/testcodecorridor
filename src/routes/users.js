const express = require("express");
const { requireAuth } = require("../middleware/auth");
const { getUserById, findUserByUsernameUnsafe } = require("../db");

const router = express.Router();

// Returns the currently authenticated user's own profile. Safe.
router.get("/me", requireAuth, (req, res) => {
  const user = getUserById(req.user.id);
  return res.json(user);
});

// INSECURE (test): mass assignment. Spreads the entire client-supplied body
// onto the user record with no allow-list, so a caller can set fields like
// "role" or "id" that should never be attacker-controlled.
router.patch("/me", requireAuth, express.json(), (req, res) => {
  const user = getUserById(req.user.id);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  Object.assign(user, req.body); // INSECURE (test): no field allow-list
  return res.json(user);
});

// INSECURE (test): returns ANY user's data by ID with no ownership or
// role check — a broken access control / IDOR pattern, similar in spirit
// to the AgentListSessionsWithFlow finding already documented for the
// Amplitude engagement. Included here so Corridor's guardrails / PR
// review have a realistic access-control issue to catch.
router.get("/:id", requireAuth, (req, res) => {
  const user = getUserById(req.params.id);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  return res.json(user); // no check that req.user.id === req.params.id
});

router.get("/search/:username", requireAuth, (req, res) => {
  const user = findUserByUsernameUnsafe(req.params.username);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  return res.json(user);
});

// INSECURE (test): admin-only style endpoint with no role check at all.
// Any authenticated user (not just admins) can hit this and delete another
// user's account. Added on this branch specifically so a PR review has a
// fresh, reviewable diff to flag.
router.delete("/:id", requireAuth, (req, res) => {
  const user = getUserById(req.params.id);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  // No check that req.user.role === "admin"
  return res.json({ message: `User ${req.params.id} deleted (test only, no-op)` });
});

module.exports = router;
