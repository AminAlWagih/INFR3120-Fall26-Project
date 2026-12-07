// routes/playlists.js: create, update and delete routes for playlists.
// (Reading/listing is done on the home page in routes/index.js.)
const express = require('express');
const router = express.Router();
const Playlist = require('../models/Playlist');
const { requireLogin } = require('../middleware/auth'); // protects update and delete

// Turns the textarea text (one song per line) into an array of songs.
function parseSongs(text) {
  return String(text || '')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

// CREATE (form): show the empty form.
router.get('/new', function (req, res) {
  res.render('form', { title: 'Create Playlist', playlist: {}, action: '/playlists', heading: 'Create a Playlist', error: null });
});

// CREATE (submit): save a new playlist, then go back to the home page.
router.post('/', async function (req, res, next) {
  try {
    await Playlist.create({
      name: req.body.name,
      creator: req.body.creator,
      genre: req.body.genre,
      description: req.body.description,
      songs: parseSongs(req.body.songs)
    });
    res.redirect('/');
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).render('form', { title: 'Create Playlist', playlist: req.body, action: '/playlists', heading: 'Create a Playlist', error: err.message });
    }
    next(err);
  }
});

// READ (one): show a single playlist with its songs.
router.get('/:id', async function (req, res, next) {
  try {
    const playlist = await Playlist.findById(req.params.id);
    if (!playlist) return next();
    res.render('show', { title: playlist.name, playlist });
  } catch (err) {
    next(err);
  }
});

// UPDATE (form, login required): show the form filled in with the playlist's values.
router.get('/:id/edit', requireLogin, async function (req, res, next) {
  try {
    const playlist = await Playlist.findById(req.params.id);
    if (!playlist) return next();
    const filled = playlist.toObject();
    filled.songs = playlist.songs.join('\n');
    res.render('form', { title: 'Edit Playlist', playlist: filled, action: '/playlists/' + playlist.id, heading: 'Edit Playlist', error: null });
  } catch (err) {
    next(err);
  }
});

// UPDATE (submit, login required): save the changes.
router.post('/:id', requireLogin, async function (req, res, next) {
  try {
    await Playlist.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        creator: req.body.creator,
        genre: req.body.genre,
        description: req.body.description,
        songs: parseSongs(req.body.songs)
      },
      { runValidators: true }
    );
    res.redirect('/');
  } catch (err) {
    next(err);
  }
});

// DELETE (login required): remove the playlist, then go back to the home page.
router.post('/:id/delete', requireLogin, async function (req, res, next) {
  try {
    await Playlist.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (err) {
    next(err);
  }
});

module.exports = router;
