// server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

require("./db"); // initializes the local SQLite database + schema

const authRoutes = require("./routes/auth");
const wardrobeRoutes = require("./routes/wardrobe");
const favoritesRoutes = require("./routes/favorites");
const outfitRoutes = require("./routes/outfit");
const chatRoutes = require("./routes/chat");
const weatherRoutes = require("./routes/weather");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/api/health", (req, res) => res.json({ status: "ok", db: "local-sqlite" }));

app.use("/api/auth", authRoutes);
app.use("/api/wardrobe", wardrobeRoutes);
app.use("/api/favorites", favoritesRoutes);
app.use("/api/outfit", outfitRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/weather", weatherRoutes);

// Fallback 404
app.use((req, res) => res.status(404).json({ error: "Not found" }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`OutfitOracle backend running on http://localhost:${PORT}`);
  console.log(`Local SQLite DB file: db/outfitoracle.db`);
});
