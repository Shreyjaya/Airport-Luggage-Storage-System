const express = require('express');
const router = express.Router();
const Locker = require('../models/Locker');

// Get all lockers
router.get('/', async (req, res) => {
  try {
    const lockers = await Locker.find();
    res.json(lockers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get available lockers by type
router.get('/available/:type', async (req, res) => {
  try {
    const lockers = await Locker.find({ 
      type: req.params.type,
      status: 'Available'
    });
    res.json(lockers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update locker status
router.patch('/:id/status', async (req, res) => {
  try {
    const locker = await Locker.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(locker);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;