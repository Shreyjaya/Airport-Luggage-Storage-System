const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  contactNumber: { type: String, required: true },
  lockerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Locker', required: true },
  checkInTime: { type: Date, default: Date.now },
  checkOutTime: Date,
  duration: Number,
  amount: Number,
  paymentMethod: { type: String, enum: ['UPI', 'Card', 'Cash'], required: true },
  status: { type: String, enum: ['Active', 'Completed'], default: 'Active' }
}, { timestamps: true });

module.exports = mongoose.model('Session', sessionSchema);