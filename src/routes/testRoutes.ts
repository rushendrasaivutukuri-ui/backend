import express, { Router } from 'express';
import { testDatabase } from '../controllers/testController.js';

const router: Router = express.Router();

router.get('/test-db', testDatabase);

export default router;