const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  date: { type: Date, required: true },
  className: { type: String, required: true },
  status: { type: String, enum: ['present', 'absent'], required: true }
});

module.exports = mongoose.model('Attendance', attendanceSchema);