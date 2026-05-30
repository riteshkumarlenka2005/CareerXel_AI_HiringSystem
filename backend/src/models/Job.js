const { pool } = require('../config/db');

const Job = {
    // Create a new job
    async create(data) {
        const { title, company, description, required_skills, experience_required, location } = data;
        const [result] = await pool.query(
            'INSERT INTO jobs (title, company, description, required_skills, experience_required, location) VALUES (?, ?, ?, ?, ?, ?)',
            [title, company, description, required_skills, experience_required, location]
        );
        return { id: result.insertId, ...data };
    },

    // Get all jobs
    async findAll() {
        const [rows] = await pool.query('SELECT * FROM jobs ORDER BY created_at DESC');
        return rows;
    },

    // Get job by ID
    async findById(id) {
        const [rows] = await pool.query('SELECT * FROM jobs WHERE id = ?', [id]);
        return rows[0] || null;
    },

    // Update a job
    async update(id, data) {
        const { title, company, description, required_skills, experience_required, location } = data;
        const [result] = await pool.query(
            'UPDATE jobs SET title = ?, company = ?, description = ?, required_skills = ?, experience_required = ?, location = ? WHERE id = ?',
            [title, company, description, required_skills, experience_required, location, id]
        );
        return result.affectedRows > 0;
    },

    // Delete a job
    async delete(id) {
        const [result] = await pool.query('DELETE FROM jobs WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
};

module.exports = Job;
