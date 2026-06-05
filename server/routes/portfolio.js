const express = require("express");
const router = express.Router();
const Project = require("../models/Project");
const Skill = require("../models/Skill");

// GET /api/portfolio — Returns full portfolio data from MongoDB
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find();
    const skills = await Skill.find();

    res.json({
      name: "Navin",
      title: "Full-Stack Developer & AI/ML Enthusiast",
      email: "navinvnavinv7@gmail.com",
      github: "github.com/navinvnavinv7-maker",
      introduction:
        "Passionate developer specialized in the MERN Stack and practical AI/ML. Experienced in coding neural networks from scratch at the matrix algebra level, orchestrating real-time detection platforms, and integrating elegant, performant end-to-end web architectures.",
      skills,
      projects,
    });
  } catch (error) {
    console.error("Error fetching portfolio data:", error);
    res.status(500).json({ error: "Failed to load portfolio data." });
  }
});

module.exports = router;
