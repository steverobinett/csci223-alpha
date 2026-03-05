const mongoose = require('mongoose');

const tobaccoSchema = new mongoose.Schema({
  brand:    { type: String, required: true },
  name:     { type: String, required: true },
  type:     { type: String, required: true },
  cut:      { type: String },
  tins: { type: Number, default: 0 },
  rating:   { type: Number, min: 1, max: 5 },
  notes:    { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Tobacco', tobaccoSchema);
