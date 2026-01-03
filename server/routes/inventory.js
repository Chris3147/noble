const express = require('express');
const db = require('../db');
const router = express.Router();

// GET /api/inventory - list items (with simple pagination)
router.get('/', async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 50, 200);
    const offset = (page - 1) * limit;
    const items = await db('inventory_items').select('*').limit(limit).offset(offset).orderBy('id', 'desc');
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/inventory/:id
router.get('/:id', async (req, res) => {
  try {
    const item = await db('inventory_items').where({ id: req.params.id }).first();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/inventory - create
router.post('/', async (req, res) => {
  try {
    const [id] = await db('inventory_items').insert({
      sku: req.body.sku || null,
      name: req.body.name,
      description: req.body.description || null,
      quantity: req.body.quantity || 0,
      price: req.body.price || 0
    });
    const created = await db('inventory_items').where({ id }).first();
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/inventory/:id - update
router.put('/:id', async (req, res) => {
  try {
    const updates = {};
    ['sku', 'name', 'description', 'quantity', 'price'].forEach(k => {
      if (req.body[k] !== undefined) updates[k] = req.body[k];
    });
    await db('inventory_items').where({ id: req.params.id }).update(updates);
    const updated = await db('inventory_items').where({ id: req.params.id }).first();
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/inventory/:id
router.delete('/:id', async (req, res) => {
  try {
    await db('inventory_items').where({ id: req.params.id }).del();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
