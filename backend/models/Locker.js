const mongoose = require('mongoose');

const lockerSchema = new mongoose.Schema({
  lockerNumber: { type: String, required: true, unique: true },
  type: { type: String, required: true, enum: ['Small', 'Medium', 'Large', 'Special'] },
  status: { type: String, required: true, enum: ['Available', 'Occupied', 'Maintenance'], default: 'Available' },
  location: { type: String, required: true },
  lastUsed: Date
}, { timestamps: true });

module.exports = mongoose.model('Locker', lockerSchema);