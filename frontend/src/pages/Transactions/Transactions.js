import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  ArrowUpRight, 
  ArrowDownRight,
  MoreVertical,
  Calendar
} from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/helpers';

const Transactions = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Mock data - replace with real data from API
  const transactions = [
    {
      id: 1,
      description: 'Grocery Shopping',
      amount: -85.50,
      type: 'expense',
      date: '2024-01-15',
      category: 'Food & Dining',
      account: 'Main Checking',
      tags: ['grocery', 'food'],
    },
    {
      id: 2,
      description: 'Salary Deposit',
      amount: 3500.00,
      type: 'income',
      date: '2024-01-14',
      category: 'Salary',
      account: 'Main Checking',
      tags: ['salary', 'income'],
    },
    {
      id: 3,
      description: 'Gas Station',
      amount: -45.20,
      type: 'expense',
      date: '2024-01-13',
      category: 'Transportation',
      account: 'Credit Card',
      tags: ['gas', 'transportation'],
    },
    {
      id: 4,
      description: 'Coffee Shop',
      amount: -12.75,
      type: 'expense',
      date: '2024-01-12',
      category: 'Food & Dining',
      account: 'Credit Card',
      tags: ['coffee', 'food'],
    },
    {
      id: 5,
      description: 'Transfer to Savings',
      amount: -500.00,
      type: 'transfer',
      date: '2024-01-11',
      category: 'Transfer',
      account: 'Main Checking',
      tags: ['transfer', 'savings'],
    },
    {
      id: 6,
      description: 'Freelance Payment',
      amount: 1200.00,
      type: 'income',
      date: '2024-01-10',
      category: 'Freelance',
      account: 'Main Checking',
      tags: ['freelance', 'income'],
    },
  ];

  const filteredTransactions = transactions.filter(transaction =>
    transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    transaction.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    transaction.account.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const netAmount = totalIncome - totalExpenses;

  return (
    <>
      <Helmet>
        <title>Transactions - Finance Manager</title>
      </Helmet>

      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
            <p className="mt-1 text-sm text-gray-500">
              Track and manage your financial transactions.
            </p>
          </div>
          <div className="flex space-x-3">
            <button className="btn-secondary">
              <Download className="h-4 w-4 mr-2" />
              Export
            </button>
            <button className="btn-primary">
              <Plus className="h-4 w-4 mr-2" />
              Add Transaction
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="card">
            <div className="card-body">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <ArrowUpRight className="h-8 w-8 text-success-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Total Income
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {formatCurrency(totalIncome)}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <ArrowDownRight className="h-8 w-8 text-danger-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Total Expenses
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {formatCurrency(totalExpenses)}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
                    netAmount >= 0 ? 'bg-success-100' : 'bg-danger-100'
                  }`}>
                    <span className={`text-sm font-bold ${
                      netAmount >= 0 ? 'text-success-600' : 'text-danger-600'
                    }`}>
                      {netAmount >= 0 ? '+' : ''}
                    </span>
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Net Amount
                    </dt>
                    <dd className={`text-lg font-medium ${
                      netAmount >= 0 ? 'text-success-600' : 'text-danger-600'
                    }`}>
                      {formatCurrency(netAmount)}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="card">
          <div className="card-body">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search transactions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input pl-10"
                  />
                </div>
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="btn-secondary"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </button>
            </div>

            {/* Filters Panel */}
            {showFilters && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Type
                    </label>
                    <select className="input">
                      <option value="">All Types</option>
                      <option value="income">Income</option>
                      <option value="expense">Expense</option>
                      <option value="transfer">Transfer</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Category
                    </label>
                    <select className="input">
                      <option value="">All Categories</option>
                      <option value="food">Food & Dining</option>
                      <option value="transportation">Transportation</option>
                      <option value="salary">Salary</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Date Range
                    </label>
                    <select className="input">
                      <option value="">All Time</option>
                      <option value="today">Today</option>
                      <option value="week">This Week</option>
                      <option value="month">This Month</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Transactions List */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900">
              Recent Transactions ({filteredTransactions.length})
            </h3>
          </div>
          <div className="card-body p-0">
            <div className="flow-root">
              <ul className="divide-y divide-gray-200">
                {filteredTransactions.map((transaction) => (
                  <li key={transaction.id} className="px-6 py-4 hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                            transaction.type === 'income' 
                              ? 'bg-success-100' 
                              : transaction.type === 'expense'
                              ? 'bg-danger-100'
                              : 'bg-primary-100'
                          }`}>
                            {transaction.type === 'income' ? (
                              <ArrowUpRight className="h-5 w-5 text-success-600" />
                            ) : transaction.type === 'expense' ? (
                              <ArrowDownRight className="h-5 w-5 text-danger-600" />
                            ) : (
                              <div className="h-5 w-5 text-primary-600">↔</div>
                            )}
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {transaction.description}
                          </div>
                          <div className="text-sm text-gray-500">
                            {transaction.category} • {transaction.account}
                          </div>
                          <div className="flex items-center mt-1">
                            <Calendar className="h-3 w-3 text-gray-400 mr-1" />
                            <span className="text-xs text-gray-400">
                              {formatDate(transaction.date)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <div className={`text-sm font-medium ${
                          transaction.amount > 0 ? 'text-success-600' : 'text-danger-600'
                        }`}>
                          {transaction.amount > 0 ? '+' : ''}{formatCurrency(transaction.amount)}
                        </div>
                        <button className="ml-4 text-gray-400 hover:text-gray-600">
                          <MoreVertical className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Transactions;
