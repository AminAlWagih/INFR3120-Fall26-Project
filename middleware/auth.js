// middleware/auth.js
// requireLogin protects routes: if nobody is logged in, send the visitor to the
// login page and remember where they were going so we can return them after.
exports.requireLogin = function (req, res, next) {
  if (req.session && req.session.userId) return next();
  const target = encodeURIComponent(req.originalUrl);
  res.redirect('/login?next=' + target);
};
