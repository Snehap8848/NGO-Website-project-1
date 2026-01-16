const express = require('express');
const router = express.Router();
const db = require('./db');

// Get all members
router.get('/members', (req, res) => {
    db.query('SELECT * FROM members', (err, results) => {
        if (err) {
            console.error('Error fetching members:', err);
            res.status(500).json({ error: 'Internal server error' });
            return;
        }
        res.json(results);
    });
});

// Add a new member
router.post('/members', (req, res) => {
    const { name, email, phone } = req.body;
    db.query('INSERT INTO members (name, email, phone) VALUES (?, ?, ?)', [name, email, phone], (err, result) => {
        if (err) {
            console.error('Error adding member:', err);
            res.status(500).json({ error: 'Internal server error' });
            return;
        }
        res.status(201).json({ message: 'Member added successfully', memberId: result.insertId });
    });
});

module.exports = router;
