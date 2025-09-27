// Account types
export const ACCOUNT_TYPES = [
  { value: 'checking', label: 'Checking', icon: '🏦' },
  { value: 'savings', label: 'Savings', icon: '💰' },
  { value: 'credit_card', label: 'Credit Card', icon: '💳' },
  { value: 'investment', label: 'Investment', icon: '📈' },
  { value: 'loan', label: 'Loan', icon: '🏠' },
  { value: 'cash', label: 'Cash', icon: '💵' },
  { value: 'other', label: 'Other', icon: '📊' },
];

// Transaction types
export const TRANSACTION_TYPES = [
  { value: 'income', label: 'Income', color: 'success', icon: '📈' },
  { value: 'expense', label: 'Expense', color: 'danger', icon: '📉' },
  { value: 'transfer', label: 'Transfer', color: 'primary', icon: '🔄' },
];

// Category types
export const CATEGORY_TYPES = [
  { value: 'income', label: 'Income', color: 'success' },
  { value: 'expense', label: 'Expense', color: 'danger' },
  { value: 'transfer', label: 'Transfer', color: 'primary' },
];

// Currency options
export const CURRENCIES = [
  { value: 'USD', label: 'USD - US Dollar', symbol: '$' },
  { value: 'EUR', label: 'EUR - Euro', symbol: '€' },
  { value: 'GBP', label: 'GBP - British Pound', symbol: '£' },
  { value: 'JPY', label: 'JPY - Japanese Yen', symbol: '¥' },
  { value: 'CAD', label: 'CAD - Canadian Dollar', symbol: 'C$' },
  { value: 'AUD', label: 'AUD - Australian Dollar', symbol: 'A$' },
  { value: 'CHF', label: 'CHF - Swiss Franc', symbol: 'CHF' },
  { value: 'CNY', label: 'CNY - Chinese Yuan', symbol: '¥' },
  { value: 'INR', label: 'INR - Indian Rupee', symbol: '₹' },
];

// Default categories
export const DEFAULT_CATEGORIES = {
  income: [
    { name: 'Salary', icon: '💼', color: '#22c55e' },
    { name: 'Freelance', icon: '💻', color: '#16a34a' },
    { name: 'Investment', icon: '📈', color: '#15803d' },
    { name: 'Business', icon: '🏢', color: '#166534' },
    { name: 'Other Income', icon: '💰', color: '#14532d' },
  ],
  expense: [
    { name: 'Food & Dining', icon: '🍽️', color: '#ef4444' },
    { name: 'Transportation', icon: '🚗', color: '#dc2626' },
    { name: 'Shopping', icon: '🛍️', color: '#b91c1c' },
    { name: 'Entertainment', icon: '🎬', color: '#991b1b' },
    { name: 'Bills & Utilities', icon: '⚡', color: '#7f1d1d' },
    { name: 'Healthcare', icon: '🏥', color: '#f59e0b' },
    { name: 'Education', icon: '📚', color: '#d97706' },
    { name: 'Travel', icon: '✈️', color: '#b45309' },
    { name: 'Other Expense', icon: '💸', color: '#92400e' },
  ],
};

// Date formats
export const DATE_FORMATS = {
  display: 'MMM dd, yyyy',
  input: 'yyyy-MM-dd',
  month: 'MMM yyyy',
  year: 'yyyy',
};

// Pagination
export const PAGINATION = {
  defaultPageSize: 20,
  pageSizeOptions: [10, 20, 50, 100],
};

// API endpoints
export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    me: '/auth/me',
  },
  users: {
    profile: '/users/profile',
  },
  accounts: '/accounts',
  transactions: '/transactions',
  categories: '/categories',
};

// Local storage keys
export const STORAGE_KEYS = {
  auth: 'auth-storage',
  theme: 'theme-preference',
  filters: 'transaction-filters',
};

// Validation rules
export const VALIDATION_RULES = {
  name: {
    minLength: 2,
    maxLength: 50,
  },
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  password: {
    minLength: 6,
  },
  amount: {
    min: 0.01,
    max: 999999999.99,
  },
  description: {
    maxLength: 200,
  },
};
