/**
 * Matching Service — Orchestrates the full matching + ranking pipeline
 * 
 * Flow:
 *   1. Fetch the job and its required skills
 *   2. Fetch ALL candidates with their profiles (skills)
 *   3. For each candidate → calculate match score
 *   4. Sort by score descending
 *   5. Assign rank positions (1, 2, 3, ...)
 *   6. Clear old results for this job
 *   7. Store new results in match_results table
 *   8. Return the ranked results
 */

const Job = require('../models/Job');
const Candidate = require('../models/Candidate');
const MatchResult = require('../models/MatchResult');
const { calculateScore } = require('./scoringService');

/**
 * Match all candidates against a specific job
 * 
 * @param {number} jobId - The job ID to match against
 * @returns {Array} Ranked results array
 * 
 * Each result:
 * {
 *   candidateId: 1,
 *   candidateName: "Ritesh",
 *   candidateEmail: "ritesh@gmail.com",
 *   matchScore: 75,
 *   matchedSkills: ["NodeJS", "Express", "Git"],
 *   missingSkills: ["MySQL"],
 *   rank: 2
 * }
 */
const matchCandidatesForJob = async (jobId) => {
    // Step 1: Fetch the job
    const job = await Job.findById(jobId);
    if (!job) {
        throw new Error(`Job with ID ${jobId} not found`);
    }

    // Step 2: Fetch all candidates with profiles
    const candidates = await Candidate.findAll();
    if (candidates.length === 0) {
        return [];
    }

    // Step 3: Calculate match score for each candidate
    const results = candidates.map(candidate => {
        const { score, matchedSkills, missingSkills } = calculateScore(
            job.required_skills,
            candidate.skills // comes from candidate_profiles via JOIN
        );

        return {
            candidateId: candidate.id,
            candidateName: candidate.name,
            candidateEmail: candidate.email,
            candidateExperience: candidate.experience,
            matchScore: score,
            matchedSkills,
            missingSkills
        };
    });

    // Step 4: Sort by match score descending
    results.sort((a, b) => b.matchScore - a.matchScore);

    // Step 5: Assign rank positions
    results.forEach((result, index) => {
        result.rank = index + 1;
    });

    // Step 6: Clear old match results for this job
    await MatchResult.deleteByJobId(jobId);

    // Step 7: Store new results in the database
    const dbRecords = results.map(result => ({
        job_id: jobId,
        candidate_id: result.candidateId,
        match_score: result.matchScore,
        rank_position: result.rank,
        matched_skills: result.matchedSkills.join(', '),
        missing_skills: result.missingSkills.join(', ')
    }));

    if (dbRecords.length > 0) {
        await MatchResult.createMany(dbRecords);
    }

    // Step 8: Return the ranked results
    return results;
};

/**
 * Get stored match results for a job (from database)
 * @param {number} jobId 
 * @returns {Array} Formatted results
 */
const getStoredResults = async (jobId) => {
    const rows = await MatchResult.findByJobId(jobId);

    return rows.map(row => ({
        candidateId: row.candidate_id,
        candidateName: row.candidate_name,
        candidateEmail: row.candidate_email,
        candidateSkills: row.candidate_skills,
        candidateExperience: row.candidate_experience,
        matchScore: row.match_score,
        matchedSkills: row.matched_skills ? row.matched_skills.split(', ').filter(s => s) : [],
        missingSkills: row.missing_skills ? row.missing_skills.split(', ').filter(s => s) : [],
        rank: row.rank_position
    }));
};

module.exports = { matchCandidatesForJob, getStoredResults };
