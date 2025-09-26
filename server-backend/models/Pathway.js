const mongoose = require("mongoose");

const stepSchema = new mongoose.Schema({
  id: Number,
  title: String,
  desc: String,
  action: String,
  status: {
    type: String,
    enum: ["Pending", "In Progress", "Completed"],
    default: "Pending",
  },
});

const stageSchema = new mongoose.Schema({
  name: String, // Discovery, Validation, Efficiency, Scale
  steps: [stepSchema],
});

const pathwaySchema = new mongoose.Schema({
  userId: { type: String, required: true }, // using string for now, can be ObjectId
  stages: [stageSchema],
  progress: { type: Number, default: 0 }, // percentage completed
});

module.exports = mongoose.model("Pathway", pathwaySchema);
