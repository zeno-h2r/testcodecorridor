# Corridor Full-Feature Test Project

A slightly larger Express.js API used to exercise more of Corridor's
features on the staging environment: guardrail packs, PR reviews, and
security findings on existing code.

## Purpose

This is a **test/demo project**, not production code. It intentionally
includes a few common insecure patterns (clearly marked with
`// INSECURE (test)` comments) so that Corridor's guardrails and PR
review have something realistic to catch. Do not deploy this as-is.

## Structure

```
full-test-project/
├── README.md
├── package.json
├── .env.example
├── .github/workflows/ci.yml
├── src/
│   ├── index.js          # Express app entry point
│   ├── db.js              # In-memory mock "database"
│   ├── middleware/
│   │   └── auth.js        # Simple auth middleware
│   └── routes/
│       ├── users.js       # User CRUD routes (includes a test IDOR)
│       └── auth.js        # Login / token routes
└── tests/
    └── basic.test.js
```

## Suggested test flow

1. Upload this project as a ZIP (or push to a GitHub repo and connect it).
2. Open **Guardrails** and confirm the pack loads without errors.
3. Open a PR that modifies `src/routes/users.js` and confirm Corridor
   leaves a review comment on the insecure patterns.
4. Check **Security findings** on the existing code to confirm Corridor
   flags the intentional issues below.

## Known intentional issues (for testing only)

- `src/routes/users.js` — endpoint returns any user's data by ID with no
  ownership check (IDOR).
- `src/db.js` — string-concatenated "query" helper (SQL-injection-style
  pattern, though this project uses an in-memory array, not a real DB).
- `.env.example` — placeholder secret to confirm secret-detection rules.

## Running locally

```bash
npm install
npm start
```
