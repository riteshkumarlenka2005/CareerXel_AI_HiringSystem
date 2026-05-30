require('dotenv').config();
const app = require('./src/app');
const { testConnection } = require('./src/config/db');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    // Test database connection first
    await testConnection();

    app.listen(PORT, () => {
        console.log(`🚀 CareerXel Server running on http://localhost:${PORT}`);
        console.log(`📋 API Health Check: http://localhost:${PORT}/api/health`);
    });
};

startServer();
