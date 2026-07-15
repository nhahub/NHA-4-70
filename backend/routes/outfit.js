const express = require("express");
const db = require("../db");
const authMiddleware = require("../middleware/auth");
const { assembleOutfit } = require("../utils/outfitLogic");
const { callGroq } = require("../services/groqService");

const router = express.Router();

router.use(authMiddleware);

// POST /api/outfit/generate
router.post("/generate", async (req, res) => {
  try {
    const { occasion, weather } = req.body || {};

    const items = db
      .prepare("SELECT * FROM wardrobe_items WHERE userId = ?")
      .all(req.userId);

    if (!items.length) {
      return res.status(400).json({
        error: "Your wardrobe is empty. Add some items first.",
      });
    }

    // Decide season from temperature
    let season = "all";

    if (weather?.temp !== undefined) {
      if (weather.temp <= 15) {
        season = "winter";
      } else if (weather.temp >= 25) {
        season = "summer";
      }
    }

  
   const outfits = assembleOutfit(items, {
  occasion,
  season,
});

    if (!outfits.length) {
      return res.status(400).json({
        error:
          "Couldn't assemble a complete outfit from your wardrobe. Try adding more clothing items.",
      });
    }

    let description = "Here are some outfit ideas from your wardrobe.";

    try {
      const outfitList = outfits
        .map(
          (o, index) => `
Outfit ${index + 1}
Top: ${o.top.name} (${o.top.color})
Bottom: ${o.bottom.name} (${o.bottom.color})
Shoes: ${o.shoes.name} (${o.shoes.color})
`
        )
        .join("\n");

      const prompt = `
You are a professional fashion stylist.

Weather:
${weather ? `${weather.temp}°C, ${weather.condition}` : "Unknown"}

Occasion:
${occasion || "Any"}

The user has these outfit options:

${outfitList}

Please:

- Rank the outfits from best to worst.
- Give one short sentence about each outfit.
- Choose your favorite and explain why.
- Keep the answer under 150 words.
`;

      description = await callGroq(prompt);
    } catch (aiErr) {
      console.warn("Groq AI failed:", aiErr.message);
    }

    res.json({
      outfits,
      description,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: "Failed to generate outfit.",
    });
  }
});

module.exports = router;