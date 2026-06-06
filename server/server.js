const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const envPath = fs.existsSync(path.join(__dirname, ".env"))
  ? path.join(__dirname, ".env")
  : path.join(__dirname, "..", ".env");

const result = require("dotenv").config({ path: envPath, override: true });
console.log("Dotenv result:", result); // ← add this

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/navin_portfolio";

console.log("ENV PATH:", envPath);
console.log("Mongo URI:", MONGODB_URI); // ← log AFTER defining

const messagesRouter = require("./routes/messages");
const portfolioRouter = require("./routes/portfolio");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://portfolio-navin6.vercel.app"
  ]
}));
app.use(express.json());

// API Routes
app.use("/api/messages", messagesRouter);
app.use("/api/portfolio", portfolioRouter);

// Local development root guidance
if (process.env.NODE_ENV !== "production") {
  app.get("/", (req, res) => {
    res.send(
      `<h1>Navin Portfolio Backend</h1>
      <p>This server exposes API routes only in development.</p>
      <p>Open the frontend at <a href="http://localhost:5173">http://localhost:5173</a> instead.</p>`
    );
  });
}

// Serve static files in production
if (process.env.NODE_ENV === "production") {
  const clientBuild = path.join(__dirname, "..", "client", "dist");
  app.use(express.static(clientBuild));
  app.get("*", (req, res) => {
    res.sendFile(path.join(clientBuild, "index.html"));
  });
}

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB successfully");
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });

 