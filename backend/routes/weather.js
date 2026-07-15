const express = require("express");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

router.use(authMiddleware);

// GET /api/weather?city=Cairo
router.get("/", async (req, res) => {
  try {
    const { city } = req.query;

    if (!city) {
      return res.status(400).json({
        error: "city query param is required.",
      });
    }

    const apiKey = process.env.OPENWEATHER_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "OPENWEATHER_API_KEY is not set in .env",
      });
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      city
    )}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    if (!response.ok) {
      const errText = await response.text();

      return res.status(response.status).json({
        error: `OpenWeather error: ${errText}`,
      });
    }

    const data = await response.json();

    res.json({
      city: data.name,
      country: data.sys.country,

      temp: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),

      humidity: data.main.humidity,
      pressure: data.main.pressure,
      wind: data.wind.speed,

      condition: data.weather[0].main,
      description: data.weather[0].description,
      icon: data.weather[0].icon,

      sunrise: data.sys.sunrise,
      sunset: data.sys.sunset,
      visibility: data.visibility,
    });
  } catch (err) {
    console.error("Weather API Error:", err);

    res.status(500).json({
      error: "Failed to fetch weather.",
    });
  }
});

module.exports = router;