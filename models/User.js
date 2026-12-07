// models/User.js
// Mongoose schema for a registered user. Only a hashed password is stored,
// never the password itself.
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: [true, 'Username is required'], unique: true, trim: true, minlength: [3, 'Username must be at least 3 characters'], maxlength: 30 },
  email: { type: String, required: [true, 'Email is required'], unique: true, trim: true, lowercase: true },
  passwordHash: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
