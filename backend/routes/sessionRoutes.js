const express = require('express');
const router = express.Router();
const Session = require('../models/Session');
const Locker = require('../models/Locker');

// Create new session
router.post('/', async (req, res) => {
  try {
    const session = new Session(req.body);
    const savedSession = await session.save();
    
    // Update locker status
    await Locker.findByIdAndUpdate(req.body.lockerId, { 
      status: 'Occupied',
      lastUsed: new Date()
    });

    res.status(201).json(savedSession);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Complete session
router.patch('/:id/complete', async (req, res) => {
  try {
    const session = await Session.findByIdAndUpdate(
      req.params.id,
      {
        checkOutTime: new Date(),
        status: 'Completed'
      },
      { new: true }
    );

    // Free up locker
    await Locker.findByIdAndUpdate(session.lockerId, { status: 'Available' });

    res.json(session);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get active sessions
router.get('/active', async (req, res) => {
  try {
    const sessions = await Session.find({ status: 'Active' }).populate('lockerId');
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all sessions
router.get('/', async (req, res) => {
  try {
    const sessions = await Session.find().populate('lockerId');
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;