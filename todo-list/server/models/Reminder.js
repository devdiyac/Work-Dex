const mongoose = require('mongoose');

const ReminderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Please add a reminder title'],
    trim: true
  },
  date: {
    type: String,
    required: [true, 'Please add a date']
  },
  type: {
    type: String,
    enum: ['birthday', 'event', 'once', 'yearly', 'monthly', 'weekly'],
    default: 'event'
  },
  note: {
    type: String,
    default: ''
  },
  repeat: {
    type: String,
    default: 'once'
  }
});

module.exports = mongoose.model('Reminder', ReminderSchema);
