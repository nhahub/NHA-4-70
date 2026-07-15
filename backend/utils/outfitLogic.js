// utils/outfitLogic.js
// Pure, testable functions implementing the rule-based outfit generator.

const NEUTRAL_COLORS = ["black", "white", "gray", "grey", "beige", "navy", "brown", "tan"];
const BRIGHT_COLORS = ["red", "orange", "yellow", "pink", "purple", "hot pink", "lime"];

/** Filter items by occasion: 'formal' selects formal or neutral items. */
function filterByOccasion(items, occasion) {
  if (!occasion || occasion === "any") return items;
  return items.filter(
    (item) => (item.occasion || "neutral") === occasion || (item.occasion || "neutral") === "neutral"
  );
}

/** Filter items by season, excluding summer clothes in winter and vice versa. */
function filterBySeason(items, season) {
  if (!season || season === "all") return items;
  return items.filter((item) => item.season === season || item.season === "all");
}

/** Very simple color-compatibility check between two color strings. */
function colorsClash(colorA, colorB) {
  const a = (colorA || "").toLowerCase();
  const b = (colorB || "").toLowerCase();
  if (NEUTRAL_COLORS.includes(a) || NEUTRAL_COLORS.includes(b)) return false; // neutrals go with anything
  if (BRIGHT_COLORS.includes(a) && BRIGHT_COLORS.includes(b) && a !== b) return true; // two clashing brights
  return false;
}

/** Groups items by type so we can pick one top, one bottom, one pair of shoes. */

function groupByType(items) {
  const groups = {
    top: [],
    bottom: [],
    shoes: [],
    dress: [],
  };

  const topTypes = [
    "shirt",
    "t-shirt",
    "blouse",
    "sweater",
    "hoodie",
    "jacket",
    "coat",
    "cardigan",
    "top",
  ];

  const bottomTypes = [
    "pants",
    "jeans",
    "skirt",
    "shorts",
    "leggings",
    "bottom",
  ];

  const shoeTypes = [
    "shoes",
    "sneakers",
    "boots",
    "sandals",
    "heels",
    "loafers",
    "flats",
  ];

  const dressTypes = [
    "dress",
    "gown",
    "maxi dress",
    "mini dress",
    "midi dress",
  ];

  for (const item of items) {
    const t = (item.type || "").toLowerCase();

    if (topTypes.includes(t)) {
      groups.top.push(item);
    } else if (bottomTypes.includes(t)) {
      groups.bottom.push(item);
    } else if (shoeTypes.includes(t)) {
      groups.shoes.push(item);
    } else if (dressTypes.includes(t)) {
      groups.dress.push(item);
    }
  }

  return groups;
}

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}


/**
 * Combine occasion + season filters, then assemble one top, one bottom,
 * one pair of shoes that don't visually clash.
 * Returns { top, bottom, shoes } or null if no valid combination exists.
 */

function assembleOutfit(items, { occasion, season } = {}) {
  let pool = filterByOccasion(items, occasion);
  pool = filterBySeason(pool, season);

  const { top, bottom, shoes } = groupByType(pool);

  const outfits = [];

  for (const t of top) {
    for (const b of bottom) {
      if (colorsClash(t.color, b.color)) continue;

      for (const s of shoes) {
        if (colorsClash(t.color, s.color)) continue;
        if (colorsClash(b.color, s.color)) continue;

        outfits.push({
          top: t,
          bottom: b,
          shoes: s,
        });
      }
    }
  }

  // Randomize the outfits
  outfits.sort(() => Math.random() - 0.5);

  // Return only the first 3
  return outfits.slice(0, 3);
}
module.exports = { filterByOccasion, filterBySeason, colorsClash, groupByType, assembleOutfit };
