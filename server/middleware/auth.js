const jwt = require('jsonwebtoken');
const db = require('../db');

const JWT_SECRET = process.env.JWT_SECRET || 'change-me-now';

module.exports = async function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Authorization token required' });

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    // Optional: fetch user from DB to ensure still valid
    const user = await db('users').where({ id: payload.id }).first();
    if (!user) return res.status(401).json({ error: 'Invalid token user' });
    req.user = { id: user.id, username: user.username, email: user.email, role: user.role };
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};
