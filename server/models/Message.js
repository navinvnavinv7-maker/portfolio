const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true,
  },
  email: {
    type: String,
    trim: true,
    default: "",
  },
  company: {
    type: String,
    trim: true,
    default: "",
  },
  message: {
    type: String,
    required: [true, "Message is required"],
    trim: true,
  },
  // Optional hashed password used to authorize deletes for this message
  passwordHash: {
    type: String,
    select: false,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Message", messageSchema);
