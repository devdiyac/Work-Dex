const mongoose = require('mongoose');

const SubjectSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Please add a subject name'],
    trim: true
  },
  totalMinutes: {
    type: Number,
    default: 0
  },
  lastStudied: {
    type: Date,
    default: null
  }
});

module.exports = mongoose.model('Subject', SubjectSchema);
