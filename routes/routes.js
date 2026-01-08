import { Router } from 'express';
import { getAllEmployees, createEmployee } from '../controllers/employees.js';

const router = Router();

// Get all employees route
router.get('/api/employees', getAllEmployees);

// Create new employee route
router.post('/api/employees', createEmployee);

export default router;