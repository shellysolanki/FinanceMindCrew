const express = require('express');
const { body, validationResult } = require('express-validator');
const Account = require('../models/Account');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/accounts
// @desc    Get all accounts for user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const accounts = await Account.find({ 
      userId: req.user._id, 
      isActive: true 
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: {
        accounts
      }
    });
  } catch (error) {
    console.error('Get accounts error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   POST /api/accounts
// @desc    Create a new account
// @access  Private
router.post('/', [
  auth,
  body('name').trim().isLength({ min: 1, max: 100 }).withMessage('Account name is required and must be less than 100 characters'),
  body('type').isIn(['checking', 'savings', 'credit_card', 'investment', 'loan', 'cash', 'other']).withMessage('Invalid account type'),
  body('balance').optional().isNumeric().withMessage('Balance must be a number'),
  body('currency').optional().isLength({ min: 3, max: 3 }).withMessage('Currency must be 3 characters'),
  body('description').optional().isLength({ max: 500 }).withMessage('Description too long')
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

    const { name, type, balance = 0, currency = 'USD', description, accountNumber, bankName } = req.body;

    const account = new Account({
      userId: req.user._id,
      name,
      type,
      balance,
      currency: currency.toUpperCase(),
      description,
      accountNumber,
      bankName
    });

    await account.save();

    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      data: {
        account
      }
    });
  } catch (error) {
    console.error('Create account error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/accounts/:id
// @desc    Get account by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const account = await Account.findOne({
      _id: req.params.id,
      userId: req.user._id,
      isActive: true
    });

    if (!account) {
      return res.status(404).json({
        success: false,
        message: 'Account not found'
      });
    }

    res.json({
      success: true,
      data: {
        account
      }
    });
  } catch (error) {
    console.error('Get account error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   PUT /api/accounts/:id
// @desc    Update account
// @access  Private
router.put('/:id', [
  auth,
  body('name').optional().trim().isLength({ min: 1, max: 100 }).withMessage('Account name must be less than 100 characters'),
  body('type').optional().isIn(['checking', 'savings', 'credit_card', 'investment', 'loan', 'cash', 'other']).withMessage('Invalid account type'),
  body('balance').optional().isNumeric().withMessage('Balance must be a number'),
  body('description').optional().isLength({ max: 500 }).withMessage('Description too long')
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

    const account = await Account.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id, isActive: true },
      req.body,
      { new: true, runValidators: true }
    );

    if (!account) {
      return res.status(404).json({
        success: false,
        message: 'Account not found'
      });
    }

    res.json({
      success: true,
      message: 'Account updated successfully',
      data: {
        account
      }
    });
  } catch (error) {
    console.error('Update account error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   DELETE /api/accounts/:id
// @desc    Delete account (soft delete)
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const account = await Account.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id, isActive: true },
      { isActive: false },
      { new: true }
    );

    if (!account) {
      return res.status(404).json({
        success: false,
        message: 'Account not found'
      });
    }

    res.json({
      success: true,
      message: 'Account deleted successfully'
    });
  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;
