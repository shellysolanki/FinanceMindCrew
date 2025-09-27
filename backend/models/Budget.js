const mongoose = require('mongoose');

const BudgetSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  month: { type: String, required: true }, // e.g. '2025-09'
  amount: { type: Number, required: true },
});

module.exports = mongoose.model('Budget', BudgetSchema);
