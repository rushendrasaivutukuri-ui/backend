import { RowDataPacket } from 'mysql2/promise';

// Database query result types
export interface DatabaseTimeResult extends RowDataPacket {
    currentTime: Date;
}

// API response types
export interface ApiResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
    error?: string;
}

export interface TestDatabaseResponse {
    currentTime: Date;
}
