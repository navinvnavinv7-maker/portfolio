const express = require("express");
const router = express.Router();
const Message = require("../models/Message");
const bcrypt = require("bcryptjs");

// GET /api/messages — Fetch all guestbook messages (newest first)
router.get("/", async (req, res) => {
  try {
    // Exclude passwordHash from responses
    const messages = await Message.find().select('-passwordHash').sort({ timestamp: -1 });
    res.json(messages);
  } catch (error) {
    console.error("Error fetching messages:", error);
    res.status(500).json({ error: "Failed to read guestbook messages." });
  }
});

// POST /api/messages — Create a new guestbook message
router.post("/", async (req, res) => {
  try {
    const { name, email, company, message, password } = req.body;

    if (!name || !message) {
      return res
        .status(400)
        .json({ error: "Name and Message are required." });
    }

    const newMessage = new Message({
      name,
      email: email || "",
      company: company || "",
      message,
    });

    if (password && password.length > 0) {
      const hash = await bcrypt.hash(password, 10);
      newMessage.passwordHash = hash;
    }

    const saved = await newMessage.save();
    // Do not return the passwordHash
    const savedSafe = await Message.findById(saved._id).select('-passwordHash');
    res.status(201).json(savedSafe);
  } catch (error) {
    console.error("Error saving message:", error);
    res.status(500).json({ error: "Failed to save message." });
  }
});

// DELETE /api/messages/:id — Delete a guestbook message
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { password } = req.body || {};

    const msg = await Message.findById(id).select('+passwordHash');
    if (!msg) return res.status(404).json({ error: "Message not found." });

    // If no passwordHash set on the message, disallow deletion (protects legacy entries)
    if (!msg.passwordHash) {
      return res.status(403).json({ error: "This message cannot be deleted (no password set)." });
    }

    if (!password) {
      return res.status(400).json({ error: "Password is required to delete this message." });
    }

    const match = await bcrypt.compare(password, msg.passwordHash);
    if (!match) {
      return res.status(401).json({ error: "Password incorrect." });
    }

    await Message.findByIdAndDelete(id);
    res.json({ success: true, message: "Comment deleted successfully." });
  } catch (error) {
    console.error("Error deleting message:", error);
    res.status(500).json({ error: "Failed to delete message." });
  }
});

module.exports = router;
