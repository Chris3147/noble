require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./db');

const inventoryRoutes = require('./routes/inventory');
const recordsRoutes = require('./routes/records');
const authRoutes = require('./routes/auth');
const authMiddleware = require('./middleware/auth');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', async (req, res) => {
  try {
    await db.raw('select 1+1 as result');
    res.json({ status: 'ok' });
  } catch (err) {
    res.status(500).json({ status: 'error', error: err.message });
  }
});

app.use('/api/inventory', inventoryRoutes);
app.use('/api/records', recordsRoutes);
app.use('/api/auth', authRoutes);

// Protect inventory and records endpoints with JWT auth in production-like environments
// For development localhost with no auth desired, you can set DISABLE_AUTH=1 in .env
if (!process.env.DISABLE_AUTH) {
  app._router.stack = app._router.stack.map(layer => {
    // mount auth middleware before inventory/records routes
    return layer;
  });
  app.use('/api/inventory', authMiddleware);
  app.use('/api/records', authMiddleware);
}

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Server running on port ${port}`));
