// routes/favorites.js
const express = require("express");
const db = require("../db");
const authMiddleware = require("../middleware/auth");

const router = express.Router();
router.use(authMiddleware);

// GET /api/favorites
router.get("/", (req, res) => {
  const rows = db
    .prepare("SELECT * FROM favorites WHERE userId = ? ORDER BY createdAt DESC")
    .all(req.userId);
  const favorites = rows.map((r) => ({ ...r, outfitData: JSON.parse(r.outfitData) }));
  res.json(favorites);
});

// POST /api/favorites - save an outfit
router.post("/", (req, res) => {
  const { outfit } = req.body;
  if (!outfit) return res.status(400).json({ error: "outfit is required." });

  const result = db
    .prepare("INSERT INTO favorites (userId, outfitData) VALUES (?, ?)")
    .run(req.userId, JSON.stringify(outfit));

  const saved = db.prepare("SELECT * FROM favorites WHERE id = ?").get(result.lastInsertRowid);
  res.status(201).json({ ...saved, outfitData: JSON.parse(saved.outfitData) });
});

// DELETE /api/favorites/:id
router.delete("/:id", (req, res) => {
  const existing = db
    .prepare("SELECT id FROM favorites WHERE id = ? AND userId = ?")
    .get(req.params.id, req.userId);
  if (!existing) return res.status(404).json({ error: "Favorite not found." });

  db.prepare("DELETE FROM favorites WHERE id = ? AND userId = ?").run(req.params.id, req.userId);
  res.json({ success: true });
});

module.exports = router;
