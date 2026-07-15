// routes/chat.js
const express = require("express");
const db = require("../db");
const authMiddleware = require("../middleware/auth");
const { callGroq } = require("../services/groqService");

const router = express.Router();
router.use(authMiddleware);

const SYSTEM_PROMPT = `You are the personal fashion assistant for OutfitOracle, a wardrobe app.
Keep your tone friendly and concise (2-4 sentences unless asked for more).
Always base your answers on the user's actual wardrobe items listed below. If their wardrobe
doesn't have something they ask about, say so honestly rather than inventing items.`;

// POST /api/chat
// body: { message: string }
router.post("/", async (req, res) => {
  try {
    const { message } = req.body || {};
    if (!message) return res.status(400).json({ error: "message is required." });

    const items = db.prepare("SELECT * FROM wardrobe_items WHERE userId = ?").all(req.userId);
    const wardrobeSummary = items.length
      ? items.map((i) => `- ${i.name} (${i.type}, ${i.color}, ${i.season}, occasion: ${i.occasion})`).join("\n")
      : "(The user's wardrobe is currently empty.)";

    const prompt = `${SYSTEM_PROMPT}\n\nUser's wardrobe:\n${wardrobeSummary}\n\nUser question: ${message}`;

    const reply = await callGroq(prompt);
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI chat failed. " + err.message });
  }
});

module.exports = router;
