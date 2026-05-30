const express = require('express');
const router = express.Router();
const { createJob, getAllJobs, getJobById, updateJob, deleteJob } = require('../controllers/jobController');

// POST   /api/jobs      — Create a new job
router.post('/', createJob);

// GET    /api/jobs      — Get all jobs
router.get('/', getAllJobs);

// GET    /api/jobs/:id  — Get a single job
router.get('/:id', getJobById);

// PUT    /api/jobs/:id  — Update a job
router.put('/:id', updateJob);

// DELETE /api/jobs/:id  — Delete a job
router.delete('/:id', deleteJob);

module.exports = router;
