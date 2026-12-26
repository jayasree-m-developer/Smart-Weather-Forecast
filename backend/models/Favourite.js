
const mongoose = require("mongoose");

const favouriteSchema = new mongoose.Schema({

  // Which user added this favourite city
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  city: {
    type: String,
    required: true
  },

  country: {
    type: String
  },

  addedAt: {
    type: Date,
    default: Date.now
  }

});

// Prevent duplicate favourite cities for the same user
favouriteSchema.index(
  { userId: 1, city: 1 },
  { unique: true }
);

module.exports = mongoose.model(
  "Favourite",
  favouriteSchema
);
