import app from './app.js';
import pool from './config/db.js';
import { PoolConnection } from 'mysql2/promise';

const PORT: number = Number(process.env.PORT) || 3000;

// Test database connection on startup
const testConnection = async (): Promise<void> => {
    try {
        const connection: PoolConnection = await pool.getConnection();
        console.log('✓ MySQL database connected successfully');
        connection.release();
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        console.error('✗ Database connection failed:', errorMessage);
        process.exit(1);
    }
};

// Start server
const startServer = async (): Promise<void> => {
    await testConnection();

    app.listen(PORT, () => {
        console.log(`✓ Server running on http://localhost:${PORT}`);
        console.log(`✓ Test database endpoint: http://localhost:${PORT}/api/test-db`);
    });
};

startServer();
