
const express = require("express");
const router = express.Router();

const SearchHistory = require("../models/SearchHistory");
const authMiddleware = require("../middleware/authMiddleware");

// All history routes require login
router.use(authMiddleware);

// GET logged-in user's search history
router.get("/", async (req, res) => {
  try {
    const history = await SearchHistory.find({
      userId: req.userId
    }).sort({ searchedAt: -1 });

    res.status(200).json(history);

  } catch (error) {
    console.error("Get history error:", error.message);

    res.status(500).json({
      message: "Unable to get search history"
    });
  }
});

// DELETE one history belonging to logged-in user
router.delete("/:id", async (req, res) => {
  try {
    const deletedHistory = await SearchHistory.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });

    if (!deletedHistory) {
      return res.status(404).json({
        message: "History not found"
      });
    }

    res.status(200).json({
      message: "History deleted successfully"
    });

  } catch (error) {
    console.error("Delete history error:", error.message);

    res.status(500).json({
      message: "Unable to delete history"
    });
  }
});

// CLEAR logged-in user's history only
router.delete("/", async (req, res) => {
  try {
    await SearchHistory.deleteMany({
      userId: req.userId
    });

    res.status(200).json({
      message: "Your search history cleared successfully"
    });

  } catch (error) {
    console.error("Clear history error:", error.message);

    res.status(500).json({
      message: "Unable to clear history"
    });
  }
});

module.exports = router;
