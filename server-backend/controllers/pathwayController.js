const Pathway = require("../models/Pathway");
const defaultPathway = require("../data/defaultPathway");

// 📌 Get pathway for a user
exports.getPathway = async (req, res) => {
  try {
    const { userId } = req.params;

    let pathway = await Pathway.findOne({ userId });

    // If not exists, create with default structure
    if (!pathway) {
      pathway = await Pathway.create({
        userId,
        stages: defaultPathway,
        progress: 0,
      });
    }

    res.json(pathway);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📌 Update a step's status
exports.updateStep = async (req, res) => {
  try {
    const { userId, stepId } = req.params;
    const { status } = req.body;

    const pathway = await Pathway.findOne({ userId });
    if (!pathway) return res.status(404).json({ message: "Pathway not found" });

    // Find and update step
    pathway.stages.forEach((stage) => {
      stage.steps.forEach((step) => {
        if (step.id === parseInt(stepId)) {
          step.status = status;
        }
      });
    });

    // Recalculate progress
    const allSteps = pathway.stages.flatMap((s) => s.steps);
    const completed = allSteps.filter((s) => s.status === "Completed").length;
    pathway.progress = Math.round((completed / allSteps.length) * 100);

    await pathway.save();
    res.json(pathway);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
