
const express = require("express");
const router = express.Router();

const SearchHistory = require("../models/SearchHistory");
const authMiddleware = require("../middleware/authMiddleware");

// GET WEATHER BY CITY
router.get("/:city", authMiddleware, async (req, res) => {
  try {
    const city = req.params.city;

    const API_KEY = process.env.WEATHER_API_KEY;

    const url =
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        message: data.message || "Weather data not found"
      });
    }

    // Save search details with logged-in user's ID
    try {
      await SearchHistory.create({
        userId: req.userId,
        city: data.name,
        country: data.sys.country,
        temperature: data.main.temp,
        description: data.weather[0].description
      });

    } catch (dbError) {
      console.error("History save error:", dbError.message);
    }

    res.status(200).json(data);

  } catch (error) {
    console.error("Weather API Error:", error.message);

    res.status(500).json({
      message: "Internal Server Error"
    });
  }
});

module.exports = router;
