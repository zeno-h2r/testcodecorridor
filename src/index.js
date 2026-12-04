const express = require("express");
const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/users");
const config = require("./config");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// INSECURE (test): reflects the wide-open CORS config with no validation.
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", config.allowedOrigins[0]);
  next();
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/auth", authRoutes);
app.use("/users", userRoutes);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Corridor test API listening on port ${PORT}`);
  });
}

module.exports = app;
