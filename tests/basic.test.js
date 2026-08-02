// Minimal smoke test (no test framework dependency, just plain assertions).
const assert = require("assert");
const { getUserById, findUserByUsernameUnsafe } = require("../src/db");

const alice = getUserById("1");
assert.strictEqual(alice.username, "alice", "getUserById should find alice");

const bob = findUserByUsernameUnsafe("bob");
assert.strictEqual(bob.username, "bob", "findUserByUsernameUnsafe should find bob");

const missing = getUserById("does-not-exist");
assert.strictEqual(missing, null, "getUserById should return null for unknown id");

console.log("All basic tests passed.");
