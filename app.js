// app.js: creates and configures the Express app (Express Generator layout).
require('dotenv').config(); // loads MONGODB_URI (and optional SESSION_SECRET) from .env locally

const createError = require('http-errors');
const express = require('express');
const path = require('path');
const crypto = require('crypto');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');

const indexRouter = require('./routes/index');
const playlistsRouter = require('./routes/playlists');
const authRouter = require('./routes/auth');

const app = express();

// Connect to MongoDB Atlas. The connection string lives in an environment
// variable so the password is never stored in the code or on GitHub.
const mongoUri = process.env.MONGODB_URI;
if (mongoUri) {
  mongoose
    .connect(mongoUri)
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => console.error('MongoDB connection error:', err.message));
} else {
  console.error('MONGODB_URI is not set. Copy .env.example to .env and fill it in.');
}

// View engine setup: EJS templates live in the views folder.
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false })); // reads HTML form bodies
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Sessions: remember who is logged in. Render sits behind a proxy, so trust it
// (needed for secure cookies). Sessions are stored in MongoDB, so they survive
// restarts. The secret comes from SESSION_SECRET, or is derived from the
// database address if that variable is not set.
app.set('trust proxy', 1);
const sessionSecret = process.env.SESSION_SECRET ||
  crypto.createHash('sha256').update('soundstack:' + (mongoUri || 'dev-only')).digest('hex');
app.use(
  session({
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    store: mongoUri ? MongoStore.create({ mongoUrl: mongoUri }) : undefined,
    cookie: { httpOnly: true, sameSite: 'lax', secure: 'auto', maxAge: 1000 * 60 * 60 * 24 }
  })
);

// Make the logged-in user available to every view (used by the navigation bar).
app.use(function (req, res, next) {
  res.locals.user = req.session && req.session.userId ? { id: req.session.userId, username: req.session.username } : null;
  next();
});

app.use('/', indexRouter);
app.use('/', authRouter);
app.use('/playlists', playlistsRouter);

// If no route matched, create a 404 error and pass it on.
app.use(function (req, res, next) {
  next(createError(404));
});

// Error handler: renders views/error.ejs.
app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.render('error', { title: 'Error' });
});

module.exports = app;
