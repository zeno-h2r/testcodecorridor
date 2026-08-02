// In-memory mock "database" for the test project.
// No real database is used, so there is no actual SQL injection risk here —
// this only mimics the *pattern* of unsafe string-built queries so that
// Corridor's guardrails have something realistic to flag during PR review.

const users = [
  { id: "1", username: "alice", email: "alice@example.com", role: "user" },
  { id: "2", username: "bob", email: "bob@example.com", role: "user" },
  { id: "3", username: "admin", email: "admin@example.com", role: "admin" },
];

function getUserById(id) {
  return users.find((u) => u.id === id) || null;
}

// INSECURE (test): builds a "query" string by concatenating raw input,
// mimicking the classic SQL-injection-prone pattern. There is no real SQL
// engine behind this, but the shape of the code is intentionally realistic
// so a security guardrail should flag it.
function findUserByUsernameUnsafe(username) {
  const fakeQuery = "SELECT * FROM users WHERE username = '" + username + "'";
  console.log("[mock-db] running query:", fakeQuery);
  return users.find((u) => u.username === username) || null;
}

module.exports = { users, getUserById, findUserByUsernameUnsafe };
