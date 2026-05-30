const { pool } = require('../config/db');

const MatchResult = {
    // Save a single match result
    async create(data) {
        const { job_id, candidate_id, match_score, rank_position, matched_skills, missing_skills } = data;
        const [result] = await pool.query(
            'INSERT INTO match_results (job_id, candidate_id, match_score, rank_position, matched_skills, missing_skills) VALUES (?, ?, ?, ?, ?, ?)',
            [job_id, candidate_id, match_score, rank_position, matched_skills, missing_skills]
        );
        return { id: result.insertId, ...data };
    },

    // Save multiple match results in a transaction
    async createMany(results) {
        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            for (const result of results) {
                await connection.query(
                    'INSERT INTO match_results (job_id, candidate_id, match_score, rank_position, matched_skills, missing_skills) VALUES (?, ?, ?, ?, ?, ?)',
                    [result.job_id, result.candidate_id, result.match_score, result.rank_position, result.matched_skills, result.missing_skills]
                );
            }

            await connection.commit();
            return results;
        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    },

    // Get all match results for a job — sorted by score DESC
    async findByJobId(jobId) {
        const [rows] = await pool.query(`
            SELECT 
                mr.id,
                mr.job_id,
                mr.candidate_id,
                c.name AS candidate_name,
                c.email AS candidate_email,
                cp.skills AS candidate_skills,
                cp.experience AS candidate_experience,
                mr.match_score,
                mr.rank_position,
                mr.matched_skills,
                mr.missing_skills,
                mr.created_at
            FROM match_results mr
            JOIN candidates c ON mr.candidate_id = c.id
            LEFT JOIN candidate_profiles cp ON c.id = cp.candidate_id
            WHERE mr.job_id = ?
            ORDER BY mr.match_score DESC
        `, [jobId]);
        return rows;
    },

    // Delete all match results for a job (before re-matching)
    async deleteByJobId(jobId) {
        const [result] = await pool.query('DELETE FROM match_results WHERE job_id = ?', [jobId]);
        return result.affectedRows;
    },

    // Get total count of match results
    async count() {
        const [rows] = await pool.query('SELECT COUNT(*) as total FROM match_results');
        return rows[0].total;
    }
};

module.exports = MatchResult;
