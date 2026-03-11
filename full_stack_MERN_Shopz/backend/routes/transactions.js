const express = require('express');
const router = express.Router();
const { Transaction, Stock, Portfolio } = require('../models');
const { verifyToken } = require('../middleware/auth');

// helper to update portfolio after trade
async function updatePortfolio(userId, stockId, quantity, price, type) {
  // find or create portfolio
  let portfolio = await Portfolio.findOne({ user: userId });
  if (!portfolio) {
    portfolio = new Portfolio({ user: userId });
  }
  const holding = portfolio.holdings.find(h => h.stock.toString() === stockId.toString());
  if (type === 'BUY') {
    if (holding) {
      // update avg price & quantity
      const totalCost = holding.avgPrice * holding.quantity + price * quantity;
      holding.quantity += quantity;
      holding.avgPrice = totalCost / holding.quantity;
    } else {
      portfolio.holdings.push({ stock: stockId, quantity, avgPrice: price });
    }
    portfolio.balance -= price * quantity;
  } else if (type === 'SELL') {
    if (!holding || holding.quantity < quantity) {
      throw new Error('Not enough shares to sell');
    }
    holding.quantity -= quantity;
    if (holding.quantity === 0) {
      portfolio.holdings = portfolio.holdings.filter(h => h.stock.toString() !== stockId.toString());
    }
    portfolio.balance += price * quantity;
  }
  portfolio.updatedAt = new Date();
  return portfolio.save();
}

// buy stock
router.post('/buy', verifyToken, async (req, res) => {
  try {
    const { stockId, quantity } = req.body;
    if (!stockId || !quantity || quantity <= 0) {
      return res.status(400).json({ message: 'Invalid request' });
    }
    const stock = await Stock.findById(stockId);
    if (!stock) return res.status(404).json({ message: 'Stock not found' });
    const price = stock.currentPrice;
    const trx = new Transaction({ user: req.user.id, stock: stockId, type: 'BUY', quantity, price });
    await trx.save();
    await updatePortfolio(req.user.id, stockId, quantity, price, 'BUY');
    res.status(201).json(trx);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message || 'Server error' });
  }
});

// sell stock
router.post('/sell', verifyToken, async (req, res) => {
  try {
    const { stockId, quantity } = req.body;
    if (!stockId || !quantity || quantity <= 0) {
      return res.status(400).json({ message: 'Invalid request' });
    }
    const stock = await Stock.findById(stockId);
    if (!stock) return res.status(404).json({ message: 'Stock not found' });
    const price = stock.currentPrice;
    const trx = new Transaction({ user: req.user.id, stock: stockId, type: 'SELL', quantity, price });
    await trx.save();
    await updatePortfolio(req.user.id, stockId, quantity, price, 'SELL');
    res.status(201).json(trx);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message || 'Server error' });
  }
});

// get user's transactions
router.get('/', verifyToken, async (req, res) => {
  try {
    const txs = await Transaction.find({ user: req.user.id }).populate('stock');
    res.json(txs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
