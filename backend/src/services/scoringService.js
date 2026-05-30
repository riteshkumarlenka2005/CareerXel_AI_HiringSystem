/**
 * Scoring Service — Pure skill matching logic
 * 
 * V1: Exact Skill Matching
 * - Compares job required skills with candidate skills
 * - Case-insensitive, trimmed comparison
 * - Score = (matched / required) × 100
 * 
 * V2 (Future): AI Semantic Matching
 * - Embeddings + Cosine Similarity
 */

/**
 * Parse a comma-separated skills string into a normalized array
 * @param {string} skillsString - e.g. "NodeJS, Express, MySQL, Git"
 * @returns {string[]} - e.g. ["nodejs", "express", "mysql", "git"]
 */
const parseSkills = (skillsString) => {
    if (!skillsString || typeof skillsString !== 'string') return [];
    return skillsString
        .split(',')
        .map(skill => skill.trim().toLowerCase())
        .filter(skill => skill.length > 0);
};

/**
 * Calculate match score between job skills and candidate skills
 * 
 * @param {string} jobSkillsStr - Comma-separated job required skills
 * @param {string} candidateSkillsStr - Comma-separated candidate skills
 * @returns {{ score: number, matchedSkills: string[], missingSkills: string[], totalRequired: number }}
 * 
 * Example:
 *   Job:       "NodeJS, Express, MySQL, Git"
 *   Candidate: "NodeJS, Express, React, Git"
 *   
 *   Result:
 *     matchedSkills: ["NodeJS", "Express", "Git"]
 *     missingSkills: ["MySQL"]
 *     score: 75  (3/4 × 100)
 */
const calculateScore = (jobSkillsStr, candidateSkillsStr) => {
    const jobSkills = parseSkills(jobSkillsStr);
    const candidateSkills = parseSkills(candidateSkillsStr);

    // If job has no required skills, score is 0
    if (jobSkills.length === 0) {
        return {
            score: 0,
            matchedSkills: [],
            missingSkills: [],
            totalRequired: 0
        };
    }

    // Find matched and missing skills
    const matchedSkills = [];
    const missingSkills = [];

    // We need the original-case versions for display
    const jobSkillsOriginal = jobSkillsStr
        .split(',')
        .map(s => s.trim())
        .filter(s => s.length > 0);

    const candidateSkillsLower = candidateSkills; // already lowercase

    for (let i = 0; i < jobSkills.length; i++) {
        if (candidateSkillsLower.includes(jobSkills[i])) {
            matchedSkills.push(jobSkillsOriginal[i]); // Keep original case for display
        } else {
            missingSkills.push(jobSkillsOriginal[i]); // Keep original case for display
        }
    }

    // Calculate score: (matched / total required) × 100
    const score = parseFloat(((matchedSkills.length / jobSkills.length) * 100).toFixed(2));

    return {
        score,
        matchedSkills,
        missingSkills,
        totalRequired: jobSkills.length
    };
};

module.exports = { calculateScore, parseSkills };
