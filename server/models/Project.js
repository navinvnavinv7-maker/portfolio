const mongoose = require("mongoose");

const metricSchema = new mongoose.Schema(
  {
    label: String,
    value: String,
    desc: String,
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema({
  projectId: {
    type: String,
    required: true,
    unique: true,
  },
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    required: true,
  },
  classEmoji: {
    type: String,
    default: "📁",
  },
  description: {
    type: String,
    required: true,
  },
  details: {
    type: String,
    required: true,
  },
  metrics: [metricSchema],
  tags: [String],
});

module.exports = mongoose.model("Project", projectSchema);
