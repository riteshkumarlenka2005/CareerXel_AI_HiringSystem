const { pool } = require('../config/db');

const Candidate = {
    // Create candidate + profile in a transaction
    async create(data) {
        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            const { name, email, phone, resume_url, skills, education, experience, projects, certifications } = data;

            // Insert into candidates table
            const [candidateResult] = await connection.query(
                'INSERT INTO candidates (name, email, phone, resume_url) VALUES (?, ?, ?, ?)',
                [name, email, phone, resume_url || null]
            );

            const candidateId = candidateResult.insertId;

            // Insert into candidate_profiles table
            await connection.query(
                'INSERT INTO candidate_profiles (candidate_id, skills, education, experience, projects, certifications) VALUES (?, ?, ?, ?, ?, ?)',
                [candidateId, skills, education || null, experience || 0, projects || null, certifications || null]
            );

            await connection.commit();
            return { id: candidateId, ...data };
        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    },

    // Get all candidates with profiles
    async findAll() {
        const [rows] = await pool.query(`
            SELECT 
                c.id, c.name, c.email, c.phone, c.resume_url, c.created_at,
                cp.skills, cp.education, cp.experience, cp.projects, cp.certifications
            FROM candidates c
            LEFT JOIN candidate_profiles cp ON c.id = cp.candidate_id
            ORDER BY c.created_at DESC
        `);
        return rows;
    },

    // Get candidate by ID with profile
    async findById(id) {
        const [rows] = await pool.query(`
            SELECT 
                c.id, c.name, c.email, c.phone, c.resume_url, c.created_at,
                cp.skills, cp.education, cp.experience, cp.projects, cp.certifications
            FROM candidates c
            LEFT JOIN candidate_profiles cp ON c.id = cp.candidate_id
            WHERE c.id = ?
        `, [id]);
        return rows[0] || null;
    },

    // Update candidate + profile in a transaction
    async update(id, data) {
        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            const { name, email, phone, resume_url, skills, education, experience, projects, certifications } = data;

            // Update candidates table
            await connection.query(
                'UPDATE candidates SET name = ?, email = ?, phone = ?, resume_url = ? WHERE id = ?',
                [name, email, phone, resume_url || null, id]
            );

            // Update candidate_profiles table (upsert)
            const [existing] = await connection.query(
                'SELECT id FROM candidate_profiles WHERE candidate_id = ?', [id]
            );

            if (existing.length > 0) {
                await connection.query(
                    'UPDATE candidate_profiles SET skills = ?, education = ?, experience = ?, projects = ?, certifications = ? WHERE candidate_id = ?',
                    [skills, education || null, experience || 0, projects || null, certifications || null, id]
                );
            } else {
                await connection.query(
                    'INSERT INTO candidate_profiles (candidate_id, skills, education, experience, projects, certifications) VALUES (?, ?, ?, ?, ?, ?)',
                    [id, skills, education || null, experience || 0, projects || null, certifications || null]
                );
            }

            await connection.commit();
            return true;
        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    },

    // Delete candidate (profile cascades)
    async delete(id) {
        const [result] = await pool.query('DELETE FROM candidates WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
};

module.exports = Candidate;
