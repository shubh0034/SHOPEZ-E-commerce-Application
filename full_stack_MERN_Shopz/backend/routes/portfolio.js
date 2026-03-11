const express = require('express');
const router = express.Router();
const { Portfolio } = require('../models');
const { verifyToken } = require('../middleware/auth');

// get current user's portfolio
router.get('/', verifyToken, async (req, res) => {
  try {
    let portfolio = await Portfolio.findOne({ user: req.user.id }).populate('holdings.stock');
    if (!portfolio) {
      portfolio = { holdings: [], balance: 0 };
    }
    res.json(portfolio);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
