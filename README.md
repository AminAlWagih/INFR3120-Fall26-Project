# SoundStack (INFR3120 Fall26 Project, Part 2: Final Release)

SoundStack is a playlist site built with Node.js, Express, EJS and MongoDB Atlas. Users can create playlists, see all playlists in a table, view one playlist, edit it and delete it.

## Login and registration (Part 2)
- Users register at `/register` and log in at `/login`. They are saved in the `users` collection in MongoDB Atlas, with the password stored as a bcrypt hash (never the plain password).
- Logged in users are remembered with a session (`express-session`), stored in MongoDB with `connect-mongo`.
- The navigation bar shows only **Login** when logged out and only **Logout** when logged in.
- Editing and deleting playlists require a login (`middleware/auth.js`, used in `routes/playlists.js`). Visitors who are not logged in are sent to the login page.

## Structure (Express Generator layout, EJS views)
- `bin/www` starts the server (uses `process.env.PORT`)
- `app.js` configures Express, EJS and the MongoDB connection
- `models/Playlist.js` and `models/User.js` Mongoose schemas
- `middleware/auth.js` requireLogin check
- `routes/auth.js` register, login and logout
- `routes/index.js` home page with the playlist table
- `routes/playlists.js` create, view, edit, update, delete
- `views/` EJS templates, `views/partials/` shared head, header and footer
- `public/` stylesheet and team logo (`logo.svg`, drawn for this project)

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env` and put in your own MongoDB Atlas connection string (`.env` is git-ignored). `SESSION_SECRET` is optional; if it is not set, one is derived from the connection string.
3. `npm start`, then open http://localhost:3000

## Deployment (Render)
Build command `npm install`, start command `npm start`, environment variable `MONGODB_URI` set in the Render dashboard (optionally `SESSION_SECRET` too). The database is MongoDB Atlas (cloud).

## Sources
- Express Generator project layout: https://expressjs.com/en/starter/generator.html
- Bootstrap 5.3.3 (CDN) and Font Awesome Free 6.5.2 (CDN)
- Mongoose: https://mongoosejs.com
- bcryptjs, express-session and connect-mongo packages (npm), used following their documentation
- All other code was written for this project.
