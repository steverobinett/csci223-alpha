const express = require('express');
const router = express.Router();
const Tobacco = require('../models/Tobacco');

router.get('/', async (req, res) => {
  try {
    const tobaccos = await Tobacco.find().sort({ brand: 1, name: 1 });
    res.json(tobaccos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const tobacco = new Tobacco(req.body);
    await tobacco.save();
    res.status(201).json(tobacco);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const tobacco = await Tobacco.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!tobacco) return res.status(404).json({ error: 'Not found' });
    res.json(tobacco);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const tobacco = await Tobacco.findByIdAndDelete(req.params.id);
    if (!tobacco) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
