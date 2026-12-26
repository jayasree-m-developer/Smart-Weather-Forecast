
const mongoose = require("mongoose");

const searchHistorySchema = new mongoose.Schema({

  // Which user searched this city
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

  temperature: {
    type: Number
  },

  description: {
    type: String
  },

  searchedAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model(
  "SearchHistory",
  searchHistorySchema
);
