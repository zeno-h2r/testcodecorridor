// Avatar/image-proxy style route.
//
// INSECURE (test): fetches a caller-supplied URL server-side with no
// allow-list, scheme check, or protection against internal/private
// addresses. This is the classic SSRF (CWE-918) pattern: an attacker could
// point this at internal services (e.g. a cloud metadata endpoint) and
// have the server make the request on their behalf. Included here purely
// for guardrail / PR-review coverage testing — no real fetch dependency is
// wired in, this is illustrative shape only.

const express = require("express");
const router = express.Router();

router.get("/avatar-proxy", requireAuthPlaceholder, async (req, res) => {
  const imageUrl = req.query.url;
  if (!imageUrl) {
    return res.status(400).json({ error: "Missing url parameter" });
  }

  try {
    // INSECURE (test): no validation that imageUrl points to an allowed,
    // external, public host before the server fetches it.
    const response = await fetch(imageUrl);
    const buffer = await response.arrayBuffer();
    res.setHeader("Content-Type", response.headers.get("content-type") || "application/octet-stream");
    return res.send(Buffer.from(buffer));
  } catch (err) {
    return res.status(502).json({ error: "Failed to fetch image" });
  }
});

// Placeholder auth check so this file is self-contained without pulling in
// the real middleware — kept intentionally minimal for this test route.
function requireAuthPlaceholder(req, res, next) {
  return next();
}

module.exports = router;
