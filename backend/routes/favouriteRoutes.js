
const express = require("express");
const router = express.Router();

const Favourite = require("../models/Favourite");
const authMiddleware = require("../middleware/authMiddleware");

// All favourite routes require login
router.use(authMiddleware);

// ADD FAVOURITE CITY
router.post("/", async (req, res) => {
  try {
    const { city, country } = req.body;

    if (!city || !city.trim()) {
      return res.status(400).json({
        message: "City name is required"
      });
    }

    // Check duplicate for the logged-in user only
    const existingFavourite = await Favourite.findOne({
      userId: req.userId,
      city: {
        $regex: `^${city.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
        $options: "i"
      }
    });

    if (existingFavourite) {
      return res.status(409).json({
        message: "City already exists in your favourites"
      });
    }

    const favourite = await Favourite.create({
      userId: req.userId,
      city: city.trim(),
      country
    });

    res.status(201).json({
      message: "Favourite added successfully",
      favourite
    });

  } catch (error) {
    console.error("Add favourite error:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "City already exists in your favourites"
      });
    }

    res.status(500).json({
      message: "Unable to add favourite"
    });
  }
});

// GET LOGGED-IN USER'S FAVOURITES
router.get("/", async (req, res) => {
  try {
    const favourites = await Favourite.find({
      userId: req.userId
    }).sort({ addedAt: -1 });

    res.status(200).json(favourites);

  } catch (error) {
    console.error("Get favourites error:", error.message);

    res.status(500).json({
      message: "Unable to get favourites"
    });
  }
});

// DELETE FAVOURITE
router.delete("/:id", async (req, res) => {
  try {
    const favourite = await Favourite.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });

    if (!favourite) {
      return res.status(404).json({
        message: "Favourite not found"
      });
    }

    res.status(200).json({
      message: "Favourite deleted successfully"
    });

  } catch (error) {
    console.error("Delete favourite error:", error.message);

    res.status(500).json({
      message: "Unable to delete favourite"
    });
  }
});

module.exports = router;
