const express = require('express');
const { body, validationResult } = require('express-validator');
const Transaction = require('../models/Transaction');
const Account = require('../models/Account');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/transactions
// @desc    Get all transactions for user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { 
      accountId, 
      categoryId, 
      type, 
      startDate, 
      endDate, 
      page = 1, 
      limit = 20 
    } = req.query;

    const filter = { userId: req.user._id, isActive: true };
    
    if (accountId) filter.accountId = accountId;
    if (categoryId) filter.categoryId = categoryId;
    if (type) filter.type = type;
    
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    const skip = (page - 1) * limit;
    
    const transactions = await Transaction.find(filter)
      .populate('accountId', 'name type')
      .populate('categoryId', 'name type color icon')
      .populate('toAccountId', 'name type')
      .sort({ date: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Transaction.countDocuments(filter);

    res.json({
      success: true,
      data: {
        transactions,
        pagination: {
          current: parseInt(page),
          pages: Math.ceil(total / limit),
          total
        }
      }
    });
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   POST /api/transactions
// @desc    Create a new transaction
// @access  Private
router.post('/', [
  auth,
  body('accountId').isMongoId().withMessage('Valid account ID is required'),
  body('categoryId').isMongoId().withMessage('Valid category ID is required'),
  body('amount').isNumeric().isFloat({ min: 0.01 }).withMessage('Amount must be a positive number'),
  body('type').isIn(['income', 'expense', 'transfer']).withMessage('Invalid transaction type'),
  body('description').trim().isLength({ min: 1, max: 200 }).withMessage('Description is required and must be less than 200 characters'),
  body('date').optional().isISO8601().withMessage('Invalid date format'),
  body('toAccountId').optional().isMongoId().withMessage('Invalid destination account ID')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation errors',
        errors: errors.array()
      });
    }

    const { 
      accountId, 
      categoryId, 
      amount, 
      type, 
      description, 
      date, 
      toAccountId, 
      reference, 
      tags 
    } = req.body;

    // Verify account belongs to user
    const account = await Account.findOne({
      _id: accountId,
      userId: req.user._id,
      isActive: true
    });

    if (!account) {
      return res.status(400).json({
        success: false,
        message: 'Account not found or does not belong to user'
      });
    }

    // For transfer transactions, verify destination account
    if (type === 'transfer' && toAccountId) {
      const toAccount = await Account.findOne({
        _id: toAccountId,
        userId: req.user._id,
        isActive: true
      });

      if (!toAccount) {
        return res.status(400).json({
          success: false,
          message: 'Destination account not found or does not belong to user'
        });
      }
    }

    const transaction = new Transaction({
      userId: req.user._id,
      accountId,
      categoryId,
      amount,
      type,
      description,
      date: date ? new Date(date) : new Date(),
      toAccountId: type === 'transfer' ? toAccountId : null,
      reference,
      tags
    });

    await transaction.save();

    // Update account balance
    if (type === 'income') {
      account.balance += amount;
    } else if (type === 'expense') {
      account.balance -= amount;
    } else if (type === 'transfer' && toAccountId) {
      account.balance -= amount;
      const toAccount = await Account.findById(toAccountId);
      toAccount.balance += amount;
      await toAccount.save();
    }

    await account.save();

    // Populate the transaction for response
    await transaction.populate([
      { path: 'accountId', select: 'name type' },
      { path: 'categoryId', select: 'name type color icon' },
      { path: 'toAccountId', select: 'name type' }
    ]);

    res.status(201).json({
      success: true,
      message: 'Transaction created successfully',
      data: {
        transaction
      }
    });
  } catch (error) {
    console.error('Create transaction error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/transactions/:id
// @desc    Get transaction by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const transaction = await Transaction.findOne({
      _id: req.params.id,
      userId: req.user._id,
      isActive: true
    })
    .populate('accountId', 'name type')
    .populate('categoryId', 'name type color icon')
    .populate('toAccountId', 'name type');

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    res.json({
      success: true,
      data: {
        transaction
      }
    });
  } catch (error) {
    console.error('Get transaction error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   PUT /api/transactions/:id
// @desc    Update transaction
// @access  Private
router.put('/:id', [
  auth,
  body('amount').optional().isNumeric().isFloat({ min: 0.01 }).withMessage('Amount must be a positive number'),
  body('type').optional().isIn(['income', 'expense', 'transfer']).withMessage('Invalid transaction type'),
  body('description').optional().trim().isLength({ min: 1, max: 200 }).withMessage('Description must be less than 200 characters'),
  body('date').optional().isISO8601().withMessage('Invalid date format')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation errors',
        errors: errors.array()
      });
    }

    const transaction = await Transaction.findOne({
      _id: req.params.id,
      userId: req.user._id,
      isActive: true
    });

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    // Update transaction
    const updatedTransaction = await Transaction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate([
      { path: 'accountId', select: 'name type' },
      { path: 'categoryId', select: 'name type color icon' },
      { path: 'toAccountId', select: 'name type' }
    ]);

    res.json({
      success: true,
      message: 'Transaction updated successfully',
      data: {
        transaction: updatedTransaction
      }
    });
  } catch (error) {
    console.error('Update transaction error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   DELETE /api/transactions/:id
// @desc    Delete transaction (soft delete)
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id, isActive: true },
      { isActive: false },
      { new: true }
    );

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    res.json({
      success: true,
      message: 'Transaction deleted successfully'
    });
  } catch (error) {
    console.error('Delete transaction error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;
