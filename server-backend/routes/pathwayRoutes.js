const express = require("express");
const router = express.Router();
const { getPathway, updateStep } = require("../controllers/pathwayController");

// GET pathway
router.get("/:userId", getPathway);

// UPDATE step status
router.post("/:userId/step/:stepId", updateStep);

module.exports = router;
