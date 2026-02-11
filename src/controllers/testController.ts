import { Request, Response } from 'express';
import pool from '../config/db.js';
import { DatabaseTimeResult, ApiResponse, TestDatabaseResponse } from '../types/index.js';

export const testDatabase = async (_req: Request, res: Response): Promise<void> => {
    try {
        const [rows] = await pool.query<DatabaseTimeResult[]>('SELECT NOW() as currentTime');

        const response: ApiResponse<TestDatabaseResponse> = {
            success: true,
            message: 'Database connection successful',
            data: {
                currentTime: rows[0].currentTime
            }
        };

        res.status(200).json(response);
    } catch (error) {
        console.error('Database test error:', error);

        const errorResponse: ApiResponse = {
            success: false,
            message: 'Database connection failed',
            error: error instanceof Error ? error.message : 'Unknown error'
        };

        res.status(500).json(errorResponse);
    }
};
