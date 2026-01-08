import Employee from '../models/Employee.js';

// Get all employees
export const getAllEmployees = async (req, res) => {
    try {
        const employees = await Employee.find();
        // Return employees object with count
        res.json({
            employees: employees,
            count: employees.length
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create new employee
export const createEmployee = async (req, res) => {
    try {
        const employee = new Employee(req.body);
        const newEmployee = await employee.save();
        res.status(201).json(newEmployee);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};