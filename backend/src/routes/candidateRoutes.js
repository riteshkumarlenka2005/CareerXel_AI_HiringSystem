const express = require('express');
const router = express.Router();
const { createCandidate, getAllCandidates, getCandidateById, updateCandidate, deleteCandidate } = require('../controllers/candidateController');

// POST   /api/candidates      — Create a new candidate
router.post('/', createCandidate);

// GET    /api/candidates      — Get all candidates
router.get('/', getAllCandidates);

// GET    /api/candidates/:id  — Get a single candidate
router.get('/:id', getCandidateById);

// PUT    /api/candidates/:id  — Update a candidate
router.put('/:id', updateCandidate);

// DELETE /api/candidates/:id  — Delete a candidate
router.delete('/:id', deleteCandidate);

module.exports = router;
