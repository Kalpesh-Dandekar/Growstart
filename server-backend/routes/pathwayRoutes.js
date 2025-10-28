const express = require("express");
const router = express.Router();
const { getPathway, updateStep } = require("../controllers/pathwayController");

router.get("/:userId", getPathway);
router.post("/:userId/step/:stepId", updateStep);

module.exports = router;
