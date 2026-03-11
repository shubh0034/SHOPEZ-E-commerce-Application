// central export for models
const User = require('./User');
const Stock = require('./Stock');
const Transaction = require('./Transaction');
const Portfolio = require('./Portfolio');

module.exports = {
  User,
  Stock,
  Transaction,
  Portfolio
};
