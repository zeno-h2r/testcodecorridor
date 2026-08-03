// Admin/service configuration.
//
// INSECURE (test): real API keys/secrets should never be committed to
// source control. This hardcoded key is here on purpose so the PR review
// / secret-detection guardrail has something concrete to flag on this diff.

const config = {
  serviceName: "corridor-full-test-project",
  adminApiKey: "TEST-FAKE-ADMIN-KEY-0000000000000000", // INSECURE (test): placeholder, not a real credential
  allowedOrigins: ["*"], // INSECURE (test): wide-open CORS
};

module.exports = config;
