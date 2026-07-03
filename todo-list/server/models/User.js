const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const StatsSchema = new mongoose.Schema({
  points: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
  tasksCompleted: { type: Number, default: 0 },
  tasksCreated: { type: Number, default: 0 },
  studyMinutes: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  lastCompletionDate: { type: String, default: '' },
  focusMinutes: { type: Number, default: 0 },
  pomodoroSessions: { type: Number, default: 0 },
  studySessionsCompleted: { type: Number, default: 0 }
}, { _id: false });

const SettingsSchema = new mongoose.Schema({
  darkMode: { type: Boolean, default: false },
  notificationsEnabled: { type: Boolean, default: true },
  soundsEnabled: { type: Boolean, default: true },
  dailyStudyGoal: { type: Number, default: 60 }
}, { _id: false });

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Please provide a username'],
    unique: true,
    trim: true,
    minlength: [3, 'Username must be at least 3 characters long']
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: [6, 'Password must be at least 6 characters long'],
    select: false
  },
  stats: {
    type: StatsSchema,
    default: () => ({})
  },
  settings: {
    type: SettingsSchema,
    default: () => ({})
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Encrypt password using bcrypt
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Match user entered password to hashed password in database
UserSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);
