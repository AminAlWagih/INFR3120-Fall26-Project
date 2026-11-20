// models/Playlist.js
// Mongoose schema for a playlist. Mongoose maps this to the "playlists"
// collection in MongoDB Atlas.
const mongoose = require('mongoose');

const playlistSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  creator: { type: String, required: true, trim: true, maxlength: 60 },
  genre: { type: String, trim: true, default: 'Mixed' },
  description: { type: String, trim: true, maxlength: 400, default: '' },
  // Songs are stored as an array of strings, one per song.
  songs: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Playlist', playlistSchema);
