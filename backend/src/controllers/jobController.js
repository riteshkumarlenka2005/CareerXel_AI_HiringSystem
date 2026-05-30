const Job = require('../models/Job');

// POST /api/jobs — Create a new job
const createJob = async (req, res) => {
    try {
        const job = await Job.create(req.body);
        res.status(201).json({ success: true, message: 'Job created successfully', data: job });
    } catch (error) {
        console.error('Error creating job:', error.message);
        res.status(500).json({ success: false, message: 'Failed to create job', error: error.message });
    }
};

// GET /api/jobs — Get all jobs
const getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.findAll();
        res.json({ success: true, data: jobs });
    } catch (error) {
        console.error('Error fetching jobs:', error.message);
        res.status(500).json({ success: false, message: 'Failed to fetch jobs', error: error.message });
    }
};

// GET /api/jobs/:id — Get a single job
const getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job) {
            return res.status(404).json({ success: false, message: 'Job not found' });
        }
        res.json({ success: true, data: job });
    } catch (error) {
        console.error('Error fetching job:', error.message);
        res.status(500).json({ success: false, message: 'Failed to fetch job', error: error.message });
    }
};

// PUT /api/jobs/:id — Update a job
const updateJob = async (req, res) => {
    try {
        const updated = await Job.update(req.params.id, req.body);
        if (!updated) {
            return res.status(404).json({ success: false, message: 'Job not found' });
        }
        res.json({ success: true, message: 'Job updated successfully' });
    } catch (error) {
        console.error('Error updating job:', error.message);
        res.status(500).json({ success: false, message: 'Failed to update job', error: error.message });
    }
};

// DELETE /api/jobs/:id — Delete a job
const deleteJob = async (req, res) => {
    try {
        const deleted = await Job.delete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ success: false, message: 'Job not found' });
        }
        res.json({ success: true, message: 'Job deleted successfully' });
    } catch (error) {
        console.error('Error deleting job:', error.message);
        res.status(500).json({ success: false, message: 'Failed to delete job', error: error.message });
    }
};

module.exports = { createJob, getAllJobs, getJobById, updateJob, deleteJob };
