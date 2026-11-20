// routes/index.js: the landing page. Shows the hero button and a table of
// all playlists (the "read" part of CRUD).
const express = require('express');
const router = express.Router();
const Playlist = require('../models/Playlist');

router.get('/', async function (req, res, next) {
  try {
    const playlists = await Playlist.find().sort({ createdAt: -1 });
    res.render('index', { title: 'Home', playlists });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
