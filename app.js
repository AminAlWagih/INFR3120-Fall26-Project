// app.js: creates and configures the Express app (Express Generator layout).
require('dotenv').config(); // loads MONGODB_URI from .env when running locally

const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const mongoose = require('mongoose');

const indexRouter = require('./routes/index');
const playlistsRouter = require('./routes/playlists');

const app = express();

// Connect to MongoDB Atlas. The connection string lives in an environment
// variable so the password is never stored in the code or on GitHub.
if (process.env.MONGODB_URI) {
  mongoose
    .connect(process.env.MONGODB_URI)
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

app.use('/', indexRouter);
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
