const express = require("express");
const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/users");
const redirectRoutes = require("./routes/redirects");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/nav", redirectRoutes);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Corridor test API listening on port ${PORT}`);
  });
}

module.exports = app;
