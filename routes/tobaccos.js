const express = require('express');
const router = express.Router();
const Tobacco = require('../models/Tobacco');

// GET all
router.get('/', async (req, res) => {
  const tobaccos = await Tobacco.find();
  res.json(tobaccos);
});

// GET one
router.get('/:id', async (req, res) => {
  const tobacco = await Tobacco.findById(req.params.id);
  if (!tobacco) return res.status(404).json({ error: 'Not found' });
  res.json(tobacco);
});

// POST create
router.post('/', async (req, res) => {
  const tobacco = await Tobacco.create(req.body);
  res.status(201).json(tobacco);
});

// PUT update
router.put('/:id', async (req, res) => {
  const tobacco = await Tobacco.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!tobacco) return res.status(404).json({ error: 'Not found' });
  res.json(tobacco);
});

// DELETE
router.delete('/:id', async (req, res) => {
  await Tobacco.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
