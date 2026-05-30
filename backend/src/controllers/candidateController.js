const Candidate = require('../models/Candidate');

// POST /api/candidates — Create a new candidate with profile
const createCandidate = async (req, res) => {
    try {
        const candidate = await Candidate.create(req.body);
        res.status(201).json({ success: true, message: 'Candidate created successfully', data: candidate });
    } catch (error) {
        console.error('Error creating candidate:', error.message);
        res.status(500).json({ success: false, message: 'Failed to create candidate', error: error.message });
    }
};

// GET /api/candidates — Get all candidates with profiles
const getAllCandidates = async (req, res) => {
    try {
        const candidates = await Candidate.findAll();
        res.json({ success: true, data: candidates });
    } catch (error) {
        console.error('Error fetching candidates:', error.message);
        res.status(500).json({ success: false, message: 'Failed to fetch candidates', error: error.message });
    }
};

// GET /api/candidates/:id — Get a single candidate with profile
const getCandidateById = async (req, res) => {
    try {
        const candidate = await Candidate.findById(req.params.id);
        if (!candidate) {
            return res.status(404).json({ success: false, message: 'Candidate not found' });
        }
        res.json({ success: true, data: candidate });
    } catch (error) {
        console.error('Error fetching candidate:', error.message);
        res.status(500).json({ success: false, message: 'Failed to fetch candidate', error: error.message });
    }
};

// PUT /api/candidates/:id — Update candidate and profile
const updateCandidate = async (req, res) => {
    try {
        const updated = await Candidate.update(req.params.id, req.body);
        if (!updated) {
            return res.status(404).json({ success: false, message: 'Candidate not found' });
        }
        res.json({ success: true, message: 'Candidate updated successfully' });
    } catch (error) {
        console.error('Error updating candidate:', error.message);
        res.status(500).json({ success: false, message: 'Failed to update candidate', error: error.message });
    }
};

// DELETE /api/candidates/:id — Delete candidate (profile cascades)
const deleteCandidate = async (req, res) => {
    try {
        const deleted = await Candidate.delete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ success: false, message: 'Candidate not found' });
        }
        res.json({ success: true, message: 'Candidate deleted successfully' });
    } catch (error) {
        console.error('Error deleting candidate:', error.message);
        res.status(500).json({ success: false, message: 'Failed to delete candidate', error: error.message });
    }
};

module.exports = { createCandidate, getAllCandidates, getCandidateById, updateCandidate, deleteCandidate };
