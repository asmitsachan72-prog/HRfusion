const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretjwtkey';

// In-Memory Users Fallback Store
const inMemoryUsers = [
  { _id: 'mock-user-1', username: 'admin', passwordHash: '$2a$10$R9hK5pWbsp4vJvV5P9m4XOyq3c6q5V1.2e8z2l6.c.H5r4f123456' } // password: 'password'
];

// Register User
router.post('/signup', async (req, res) => {
  const { username, password } = req.body;
  
  if (mongoose.connection.readyState !== 1) {
    const existingUser = inMemoryUsers.find(u => u.username === username);
    if (existingUser) return res.status(400).json({ message: 'User already exists' });
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = { _id: 'mock-user-' + (inMemoryUsers.length + 1), username, passwordHash: hashedPassword };
    inMemoryUsers.push(newUser);
    return res.status(201).json({ message: 'User created successfully' });
  }
  
  try {
    const existingUser = await User.findOne({ username });
    if (existingUser) return res.status(400).json({ message: 'User already exists' });
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, password: hashedPassword });
    await newUser.save();
    
    res.status(201).json({ message: 'User created successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// Login User
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  
  if (mongoose.connection.readyState !== 1) {
    const user = inMemoryUsers.find(u => u.username === username);
    if (!user) {
      // Create user on-the-fly for easy demo if username matches admin
      if (username === 'admin@hrfusion.io' || username === 'admin') {
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = { _id: 'mock-user-admin', username, passwordHash: hashedPassword };
        inMemoryUsers.push(newUser);
        const token = jwt.sign({ id: newUser._id }, JWT_SECRET, { expiresIn: '1d' });
        return res.json({ token, username: newUser.username });
      }
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });
    
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1d' });
    return res.json({ token, username: user.username });
  }
  
  try {
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });
    
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, username: user.username });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
