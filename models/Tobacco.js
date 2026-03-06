const mongoose = require('mongoose');

const tobaccoSchema = new mongoose.Schema({
  name:    { type: String, required: true },
  brand:   { type: String, required: true },
  type:    { type: String },
  rating:  { type: Number, min: 1, max: 10 },
}, { timestamps: true });

module.exports = mongoose.model('Tobacco', tobaccoSchema);
