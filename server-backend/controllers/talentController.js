// controllers/talentController.js
const Applicant = require("../models/Applicant");
const Job = require("../models/Job");

// Applicants
const getApplicants = async (req, res) => {
  try {
    const applicants = await Applicant.find();
    res.json(applicants);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch applicants ❌" });
  }
};

const createApplicant = async (req, res) => {
  try {
    const applicant = await Applicant.create(req.body);
    res.status(201).json(applicant);
  } catch (err) {
    res.status(500).json({ message: "Failed to create applicant ❌" });
  }
};

// Jobs
const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find();
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch jobs ❌" });
  }
};

const createJob = async (req, res) => {
  try {
    const job = await Job.create(req.body);
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ message: "Failed to post job ❌" });
  }
};

module.exports = { getApplicants, createApplicant, getJobs, createJob };
