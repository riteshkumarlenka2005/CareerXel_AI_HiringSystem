const express = require('express');
const router = express.Router();
const { runMatching, getMatchResults } = require('../controllers/matchingController');

// POST /api/matching/:jobId — Run matching for a specific job
router.post('/:jobId', runMatching);

// GET  /api/matching/:jobId — Get stored match results for a job
router.get('/:jobId', getMatchResults);

module.exports = router;
