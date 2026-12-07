// routes/auth.js: register, login and logout.
const express = require('express');
const bcrypt = require('bcryptjs');
const router = express.Router();
const User = require('../models/User');

// Only allow redirects to paths on this site (blocks "//evil.com" style links).
function safeNext(next) {
  return typeof next === 'string' && next.startsWith('/') && !next.startsWith('//') ? next : '/';
}

// REGISTER (form)
router.get('/register', function (req, res) {
  res.render('register', { title: 'Register', error: null, values: {} });
});

// REGISTER (submit): validate, hash the password, save the user, log them in.
router.post('/register', async function (req, res, next) {
  const { username, email, password, confirm } = req.body;
  const show = (error) => res.status(400).render('register', { title: 'Register', error, values: { username, email } });
  try {
    if (!username || !email || !password) return show('All fields are required.');
    if (password.length < 6) return show('Password must be at least 6 characters.');
    if (password !== confirm) return show('Passwords do not match.');
    const exists = await User.findOne({ $or: [{ username }, { email: String(email).toLowerCase() }] });
    if (exists) return show('That username or email is already registered.');

    // bcrypt turns the password into a one-way hash before it is stored.
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, passwordHash });
    req.session.userId = user.id;
    req.session.username = user.username;
    res.redirect('/');
  } catch (err) {
    if (err.name === 'ValidationError') return show(err.message);
    next(err);
  }
});

// LOGIN (form)
router.get('/login', function (req, res) {
  res.render('login', { title: 'Login', error: null, next: safeNext(req.query.next), username: '' });
});

// LOGIN (submit): find the user and compare the password with the stored hash.
router.post('/login', async function (req, res, next) {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    const ok = user && (await bcrypt.compare(password || '', user.passwordHash));
    if (!ok) {
      return res.status(401).render('login', { title: 'Login', error: 'Incorrect username or password.', next: safeNext(req.body.next), username: username || '' });
    }
    req.session.userId = user.id;
    req.session.username = user.username;
    res.redirect(safeNext(req.body.next));
  } catch (err) {
    next(err);
  }
});

// LOGOUT: destroy the session, then go back to the login page.
router.get('/logout', function (req, res) {
  req.session.destroy(function () {
    res.clearCookie('connect.sid');
    res.redirect('/login');
  });
});

module.exports = router;
