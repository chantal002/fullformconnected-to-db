// routes/user.js
const express = require('express');
const router = express.Router();
const db = require('../config/db');

// New Registration Route (NO PASSWORD REQUIRED)
router.post('/register', async (req, res) => {
  const { fullname, location, email } = req.body;

  // 1. Basic validation check (excluding password)
  if (!fullname || !location || !email) {
    return res.status(400).json({ message: 'Fullname, location, and email are required.' });
  }

  try {
    // 2. Check if the user's email already exists
    const [existingUser] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (existingUser.length > 0) {
      return res.status(400).json({ message: 'This email is already submitted.' });
    }

    // 3. Insert user info into MySQL database (without password column)
    const [result] = await db.query(
      'INSERT INTO users (fullname, location, email) VALUES (?, ?, ?)',
      [fullname, location, email]
    );

    res.status(201).json({ 
      message: 'Information submitted successfully!', 
      userId: result.insertId 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Database server error occurred.' });
  }
});

module.exports = router;