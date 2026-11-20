# SoundStack (INFR3120 Fall26 Project, Part 1)

SoundStack is a playlist site built with Node.js, Express, EJS and MongoDB Atlas. Users can create playlists, see all playlists in a table, view one playlist, edit it and delete it.

## Structure (Express Generator layout, EJS views)
- `bin/www` starts the server (uses `process.env.PORT`)
- `app.js` configures Express, EJS and the MongoDB connection
- `models/Playlist.js` Mongoose schema
- `routes/index.js` home page with the playlist table
- `routes/playlists.js` create, view, edit, update, delete
- `views/` EJS templates, `views/partials/` shared head, header and footer
- `public/` stylesheet and team logo (`logo.svg`, drawn for this project)

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env` and put in your own MongoDB Atlas connection string (`.env` is git-ignored).
3. `npm start`, then open http://localhost:3000

## Deployment (Render)
Build command `npm install`, start command `npm start`, environment variable `MONGODB_URI` set in the Render dashboard.

## Sources
- Express Generator project layout: https://expressjs.com/en/starter/generator.html
- Bootstrap 5.3.3 (CDN) and Font Awesome Free 6.5.2 (CDN)
- Mongoose: https://mongoosejs.com
- All other code was written for this project.
