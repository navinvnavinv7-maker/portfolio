const mongoose = require("mongoose");
const path = require("path");

const fs = require("fs");
const envPath = fs.existsSync(path.join(__dirname, ".env"))
  ? path.join(__dirname, ".env")
  : path.join(__dirname, "..", ".env");

require("dotenv").config({ path: envPath, override: true });

const Message = require("./models/Message");
const Project = require("./models/Project");
const Skill = require("./models/Skill");

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/navin_portfolio";

// Seed Data
const seedSkills = [
  {
    category: "Web Development (MERN)",
    items: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
    ],
  },
  {
    category: "AI / ML & Analysis",
    items: [
      "Neural Networks (Code-Level Scratch Math)",
      "Python OOP",
      "NumPy & Pandas",
      "Matplotlib",
      "Computer Vision Basics",
    ],
  },
  {
    category: "Computer Science Core",
    items: [
      "Data Structures & Algorithms (DSA)",
      "Database Management System (DBMS Query)",
      "Java OOP",
      "C Basics",
    ],
  },
  {
    category: "Tools & Infrastructure",
    items: ["Git & GitHub Version Control", "Cloud Computing Basics"],
  },
];

const seedProjects = [
  {
    projectId: "hair-detect",
    title: "Hair Care AI",
    subtitle: "Scalp Health Detection",
    classEmoji: "🧬",
    description:
      "A hair care AI project that detects scalp and hair conditions and provides hair care insights through a React dashboard.",
    details:
      "Built with YOLOv8 for hair and scalp region detection, a Flask REST API for processing, and a React frontend for visualization. The app evaluates scalp coverage, hair texture, and condition markers for better hair care decisions.",
    metrics: [
      { label: "Model", value: "YOLOv8", desc: "Hair detection" },
      { label: "Backend", value: "Flask", desc: "Python API" },
      { label: "Frontend", value: "React", desc: "Health dashboard" },
    ],
    tags: ["YOLOv8", "Flask", "React.js", "Python", "OpenCV", "Haircare"],
  },
  {
    projectId: "bus-detect",
    title: "Bus Detect AI",
    subtitle: "Smart Bus Detection Dashboard",
    classEmoji: "🚌",
    description:
      "A bus detect AI project that reads bus numbers and tracks vehicles in real time for transit monitoring.",
    details:
      "YOLOv8 detects buses from live camera feeds while EasyOCR extracts bus numbers from each frame. A Flask backend saves detections to MySQL and the React dashboard displays arrivals, routes, and analytics.",
    metrics: [
      { label: "Detection", value: "YOLOv8", desc: "Live bus detection" },
      { label: "OCR", value: "EasyOCR", desc: "Bus number reading" },
      { label: "Storage", value: "MySQL", desc: "Transit logs" },
    ],
    tags: ["YOLOv8", "Flask", "MySQL", "OpenCV", "EasyOCR", "React.js"],
  },
  {
    projectId: "aiml-platform",
    title: "AIML Topics Project",
    subtitle: "AI/ML Topics Playground",
    classEmoji: "🎛️",
    description:
      "An AIML topics project built around practical AI/ML demonstrations, including bus detection and hair care applications.",
    details:
      "Built with React and Flask, this platform highlights AIML topics and project demos. It organizes real use cases, model workflows, and tutorial-style explanations into one interactive experience.",
    metrics: [
      { label: "Topics", value: "5+", desc: "AIML demos" },
      { label: "Frontend", value: "React", desc: "Interactive UI" },
      { label: "Backend", value: "Flask", desc: "API topic routes" },
    ],
    tags: ["React.js", "Flask", "Python", "AIML", "YOLOv8", "OpenCV"],
  },
];

const seedMessages = [];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB for seeding");

    // Clear existing data
    await Message.deleteMany({});
    await Project.deleteMany({});
    await Skill.deleteMany({});
    console.log("🗑️  Cleared existing collections");

    // Insert seed data
    await Skill.insertMany(seedSkills);
    console.log(`📦 Seeded ${seedSkills.length} skill categories`);

    await Project.insertMany(seedProjects);
    console.log(`📦 Seeded ${seedProjects.length} projects`);

    await Message.insertMany(seedMessages);
    console.log(`📦 Seeded ${seedMessages.length} guestbook messages`);

    console.log("\n🎉 Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed error:", error.message);
    process.exit(1);
  }
}

seed();
