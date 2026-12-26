
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

console.log("API KEY LOADED:", !!process.env.WEATHER_API_KEY);
console.log("JWT SECRET LOADED:", !!process.env.JWT_SECRET);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/weather", require("./routes/weatherRoutes"));
app.use("/api/history", require("./routes/historyRoutes"));
app.use("/api/favourites", require("./routes/favouriteRoutes"));

// Home route
app.get("/", (req, res) => {
  res.send("Weather Forecast Backend is Running!");
});

// Start server after MongoDB connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.log("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
