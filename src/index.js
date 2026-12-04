const express = require("express");
const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/users");
const mediaRoutes = require("./routes/media");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/media", mediaRoutes);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Corridor test API listening on port ${PORT}`);
  });
}

module.exports = app;
