const express = require('express');
const db = require('../db');
const router = express.Router();

// GET /api/records - list records
router.get('/', async (req, res) => {
  try {
    const records = await db('inventory_records').select('*').orderBy('created_at', 'desc').limit(200);
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/records - create a record and adjust item quantity if item provided
router.post('/', async (req, res) => {
  try {
    const { item_id, type, quantity, unit_price, note } = req.body;

    // basic validation
    if (!item_id) return res.status(400).json({ error: 'item_id required' });
    if (!quantity || isNaN(quantity)) return res.status(400).json({ error: 'quantity required' });

    // insert record
    const [id] = await db('inventory_records').insert({
      item_id,
      type: type || 'adjustment',
      quantity,
      unit_price: unit_price || null,
      note: note || null
    });

    // adjust item quantity depending on type
    const item = await db('inventory_items').where({ id: item_id }).first();
    if (item) {
      let newQuantity = item.quantity;
      if (type === 'in') newQuantity = item.quantity + parseInt(quantity);
      else if (type === 'out' || type === 'sale') newQuantity = item.quantity - parseInt(quantity);
      await db('inventory_items').where({ id: item_id }).update({ quantity: newQuantity });
    }

    const created = await db('inventory_records').where({ id }).first();
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
