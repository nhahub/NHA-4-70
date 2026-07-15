// routes/wardrobe.js
const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const db = require("../db");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

// --- Local image storage (replaces Cloudinary since everything runs locally) ---
const uploadDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}${path.extname(file.originalname)}`);
  },
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) cb(null, true);
    else cb(new Error("Only image files are allowed."));
  },
});

router.use(authMiddleware);

// GET /api/wardrobe - fetch all items for the logged-in user
router.get("/", (req, res) => {
  const items = db
    .prepare("SELECT * FROM wardrobe_items WHERE userId = ? ORDER BY createdAt DESC")
    .all(req.userId);
  res.json(items);
});

// POST /api/wardrobe - add item (multipart form with optional image file)
router.post("/", upload.single("image"), (req, res) => {
  try {
    const { name, type, color, season, occasion } = req.body;
    if (!name || !type || !color || !season) {
      return res.status(400).json({ error: "name, type, color, and season are required." });
    }
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : req.body.imageUrl || null;

    const result = db
      .prepare(
        `INSERT INTO wardrobe_items (userId, name, type, color, season, occasion, imageUrl)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      )
      .run(req.userId, name, type, color, season, occasion || "neutral", imageUrl);

    const item = db.prepare("SELECT * FROM wardrobe_items WHERE id = ?").get(result.lastInsertRowid);
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add item." });
  }
});

// PUT /api/wardrobe/:id - edit item
router.put("/:id", upload.single("image"), (req, res) => {
  try {
    const existing = db
      .prepare("SELECT * FROM wardrobe_items WHERE id = ? AND userId = ?")
      .get(req.params.id, req.userId);
    if (!existing) return res.status(404).json({ error: "Item not found." });

    const { name, type, color, season, occasion } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : req.body.imageUrl || existing.imageUrl;

    db.prepare(
      `UPDATE wardrobe_items SET name=?, type=?, color=?, season=?, occasion=?, imageUrl=? WHERE id=? AND userId=?`
    ).run(
      name ?? existing.name,
      type ?? existing.type,
      color ?? existing.color,
      season ?? existing.season,
      occasion ?? existing.occasion,
      imageUrl,
      req.params.id,
      req.userId
    );

    const updated = db.prepare("SELECT * FROM wardrobe_items WHERE id = ?").get(req.params.id);
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update item." });
  }
});

// DELETE /api/wardrobe/:id
router.delete("/:id", (req, res) => {
  const existing = db
    .prepare("SELECT * FROM wardrobe_items WHERE id = ? AND userId = ?")
    .get(req.params.id, req.userId);
  if (!existing) return res.status(404).json({ error: "Item not found." });

  db.prepare("DELETE FROM wardrobe_items WHERE id = ? AND userId = ?").run(req.params.id, req.userId);

  // Clean up the stored image file if it was a local upload
  if (existing.imageUrl && existing.imageUrl.startsWith("/uploads/")) {
    const filePath = path.join(uploadDir, path.basename(existing.imageUrl));
    fs.unlink(filePath, () => {});
  }

  res.json({ success: true });
});

module.exports = router;
