const Pathway = require("../models/Pathway");
const defaultPathway = require("../data/defaultPathway");

exports.getPathway = async (req, res) => {
  try {
    const { userId } = req.params;

    let pathway = await Pathway.findOne({ userId });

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

exports.updateStep = async (req, res) => {
  try {
    const { userId, stepId } = req.params;
    const { status } = req.body;

    const pathway = await Pathway.findOne({ userId });
    if (!pathway) return res.status(404).json({ message: "Pathway not found" });

    pathway.stages.forEach((stage) => {
      stage.steps.forEach((step) => {
        if (step.id === parseInt(stepId)) {
          step.status = status;
        }
      });
    });

    const allSteps = pathway.stages.flatMap((s) => s.steps);
    const completed = allSteps.filter((s) => s.status === "Completed").length;
    pathway.progress = Math.round((completed / allSteps.length) * 100);

    await pathway.save();
    res.json(pathway);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
