const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  name: String,
  description: String,
  imageUrl: String,
  pricePerDay: Number,
  available: Boolean
});

module.exports = mongoose.model('Item', itemSchema);
