const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'candidate_matching_system',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test connection on startup
const testConnection = async () => {
    try {
        const connection = await pool.getConnection();
        await connection.query('SELECT 1');
        console.log('✅ MySQL Connected — Database: ' + process.env.DB_NAME);
        connection.release();
    } catch (error) {
        console.error('❌ MySQL Connection Failed:', error.message);
        process.exit(1);
    }
};

module.exports = { pool, testConnection };
