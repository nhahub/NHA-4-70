const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

/**
 * Calls the Groq API with a given prompt.
 */
const callGroq = async (prompt) => {
  if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is missing from your .env file.");
  }

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.7,
    max_tokens: 500,
  });

  return completion.choices[0].message.content.trim();
};

/**
 * Builds a system prompt for the fashion assistant context.
 */
const buildFashionSystemContext = (wardrobeItems = []) => {
  const itemList = wardrobeItems.length
    ? wardrobeItems
        .map(
          (item) =>
            `- ${item.name} (${item.type}, ${item.color}, ${item.season} season, ${
              item.occasion || "all"
            } occasion)`
        )
        .join("\n")
    : "No items in wardrobe yet.";

  return `You are OutfitOracle's personal AI fashion assistant.
Only recommend clothes the user actually owns.

USER'S WARDROBE:
${itemList}`;
};

/**
 * Generates a description for an outfit.
 */
const generateOutfitDescription = async (outfit) => {
  const parts = [];

  if (outfit.top)
    parts.push(`Top: ${outfit.top.name} (${outfit.top.color})`);

  if (outfit.bottom)
    parts.push(`Bottom: ${outfit.bottom.name} (${outfit.bottom.color})`);

  if (outfit.shoes)
    parts.push(`Shoes: ${outfit.shoes.name} (${outfit.shoes.color})`);

  const prompt = `${buildFashionSystemContext()}

Outfit:
${parts.join("\n")}

Explain in 2-3 friendly sentences why this outfit works.`;

  return callGroq(prompt);
};

/**
 * Handles chat messages.
 */
const handleChatMessage = async (userMessage, wardrobeItems = []) => {
  console.log("WARDROBE SENT TO AI:");
  console.log(JSON.stringify(wardrobeItems, null, 2));

  const prompt = `${buildFashionSystemContext(wardrobeItems)}

User:
${userMessage}

Answer naturally and briefly.`;

  return callGroq(prompt);
};

module.exports = {
  callGroq,
  generateOutfitDescription,
  handleChatMessage,
};