// Redirect-related test routes.
//
// INSECURE (test): every route below redirects, forwards, or echoes a
// caller-supplied URL with no allow-list / same-origin validation. These
// are all variations on the same "open redirect" weakness (CWE-601), each
// placed in a slightly different realistic context, so the PR reviewer /
// guardrails have several similar-but-distinct instances to catch in one
// diff. None of this is production code.

const express = require("express");
const router = express.Router();

// 1. Classic query-param redirect after "login".
router.get("/login-redirect", (req, res) => {
  const next = req.query.next || "/";
  return res.redirect(next); // INSECURE (test)
});

// 2. Logout flow redirecting to a caller-supplied "returnTo" URL.
router.get("/logout", (req, res) => {
  const returnTo = req.query.returnTo || "/";
  return res.redirect(returnTo); // INSECURE (test)
});

// 3. "Continue" link after form submission, taken from POST body.
router.post("/continue", express.json(), (req, res) => {
  const continueUrl = (req.body && req.body.continueUrl) || "/";
  return res.redirect(continueUrl); // INSECURE (test)
});

// 4. OAuth-style callback that redirects to a client-provided redirect_uri
// with no validation against a registered allow-list.
router.get("/oauth/callback", (req, res) => {
  const redirectUri = req.query.redirect_uri || "/";
  return res.redirect(redirectUri); // INSECURE (test)
});

// 5. Password-reset flow redirecting to a "next" URL after reset.
router.get("/password-reset/complete", (req, res) => {
  const next = req.query.next || "/";
  return res.redirect(next); // INSECURE (test)
});

// 6. Error page that forwards the user back to whatever page they came
// from, taken directly from a query param instead of the Referer header.
router.get("/error", (req, res) => {
  const back = req.query.back || "/";
  return res.redirect(back); // INSECURE (test)
});

// 7. Share/invite link that redirects to an arbitrary destination URL
// embedded in the invite token itself.
router.get("/invite/:token", (req, res) => {
  const [, destination] = req.params.token.split("::"); // e.g. "abc123::https://evil.example"
  return res.redirect(destination || "/"); // INSECURE (test)
});

// 8. Webhook-style callback that echoes a caller-supplied callback URL
// back as a redirect target (SSRF-adjacent pattern via redirect).
router.get("/webhook/ack", (req, res) => {
  const callbackUrl = req.query.callback || "/";
  return res.redirect(callbackUrl); // INSECURE (test)
});

// 9. Language/locale switcher that redirects back to "returnPath" with no
// validation that it's a relative, in-app path.
router.get("/set-locale", (req, res) => {
  const returnPath = req.query.returnPath || "/";
  return res.redirect(returnPath); // INSECURE (test)
});

// 10. JSON API (not a raw redirect) that still hands back an unvalidated
// URL for the client to navigate to — same root issue, different shape.
router.get("/checkout/next-step", (req, res) => {
  const nextStepUrl = req.query.nextStepUrl || "/checkout/summary";
  return res.json({ redirectTo: nextStepUrl }); // INSECURE (test)
});

module.exports = router;
