const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretjwtkey';

// Middleware to protect routes
const protect = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided' });
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// In-Memory Database Fallback Store
let inMemoryEmployees = [
  { _id: 'mock-emp-1', name: 'Asmit', email: 'asmit@hrfusion.io', role: 'Lead Architect', department: 'Engineering', salary: 14000, rating: 5, payDate: '5th of Every Month' },
  { _id: 'mock-emp-2', name: 'Divyank', email: 'divyank@hrfusion.io', role: 'Experience Lead', department: 'Design', salary: 11000, rating: 4, payDate: '5th of Every Month' }
];

// Get all employees
router.get('/', protect, async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return res.json(inMemoryEmployees);
  }
  try {
    const data = await Employee.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// Add employee
router.post('/', protect, async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    const newEmp = { _id: 'mock-emp-' + (inMemoryEmployees.length + 1), ...req.body };
    inMemoryEmployees.push(newEmp);
    return res.json(newEmp);
  }
  try {
    const newEmp = new Employee(req.body);
    await newEmp.save();
    res.json(newEmp);
  } catch (error) {
    res.status(400).json({ message: 'Bad Request' });
  }
});

// Update employee
router.put('/:id', protect, async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    const index = inMemoryEmployees.findIndex(emp => emp._id === req.params.id);
    if (index !== -1) {
      inMemoryEmployees[index] = { ...inMemoryEmployees[index], ...req.body };
      return res.json(inMemoryEmployees[index]);
    }
    return res.status(404).json({ message: 'Employee not found' });
  }
  try {
    const updated = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: 'Bad Request' });
  }
});

// Delete employee
router.delete('/:id', protect, async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    inMemoryEmployees = inMemoryEmployees.filter(emp => emp._id !== req.params.id);
    return res.json({ message: "Deleted" });
  }
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(400).json({ message: 'Bad Request' });
  }
});

module.exports = router;
