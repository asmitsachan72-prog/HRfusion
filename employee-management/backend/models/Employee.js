const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  role: { type: String, required: true },
  department: { type: String, required: true },
  salary: { type: Number, required: true },
  rating: { type: Number, default: 0 },
  payDate: { type: String, default: '5th of Every Month' }
}, { timestamps: true });

module.exports = mongoose.model('Employee', employeeSchema);
