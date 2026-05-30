const { matchCandidatesForJob, getStoredResults } = require('../services/matchingService');
const Job = require('../models/Job');

// POST /api/matching/:jobId — Run matching for a job
const runMatching = async (req, res) => {
    try {
        const { jobId } = req.params;

        // Validate job exists
        const job = await Job.findById(jobId);
        if (!job) {
            return res.status(404).json({ success: false, message: 'Job not found' });
        }

        // Run matching
        const results = await matchCandidatesForJob(jobId);

        res.json({
            success: true,
            message: `Matching completed for "${job.title}"`,
            jobTitle: job.title,
            totalCandidates: results.length,
            data: results
        });
    } catch (error) {
        console.error('Error running matching:', error.message);
        res.status(500).json({ success: false, message: 'Failed to run matching', error: error.message });
    }
};

// GET /api/matching/:jobId — Get stored match results
const getMatchResults = async (req, res) => {
    try {
        const { jobId } = req.params;

        // Validate job exists
        const job = await Job.findById(jobId);
        if (!job) {
            return res.status(404).json({ success: false, message: 'Job not found' });
        }

        const results = await getStoredResults(jobId);

        res.json({
            success: true,
            jobTitle: job.title,
            totalCandidates: results.length,
            data: results
        });
    } catch (error) {
        console.error('Error fetching match results:', error.message);
        res.status(500).json({ success: false, message: 'Failed to fetch match results', error: error.message });
    }
};

module.exports = { runMatching, getMatchResults };
