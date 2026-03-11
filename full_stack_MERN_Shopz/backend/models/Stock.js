const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const stockSchema = new Schema({
  symbol: { type: String, required: true, unique: true, uppercase: true, trim: true },
  name: { type: String, required: true },
  currentPrice: { type: Number, required: true, default: 0 },
  dailyStats: {
    open: Number,
    high: Number,
    low: Number,
    volume: Number
  },
  historicalData: [
    {
      date: { type: Date, required: true },
      price: { type: Number, required: true }
    }
  ],
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Stock', stockSchema);
