import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const app: Application = express();
export const prisma = new PrismaClient();

// Middleware
app.use(cors());
app.use(express.json());

// Basic Route
app.get('/', (req: Request, res: Response) => {
    res.send('Employee Management System API is running...');
});

// Routes (to be added)
// app.use('/api/employees', employeeRoutes);

export default app;
