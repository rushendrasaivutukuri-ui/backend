import express, { Express, Request, Response } from 'express';
import testRoutes from './routes/testRoutes.js';

const app: Express = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', testRoutes);

// Health check
app.get('/', (_req: Request, res: Response) => {
    res.json({
        status: 'ok',
        message: 'Express + MySQL API is running'
    });
});

export default app;
