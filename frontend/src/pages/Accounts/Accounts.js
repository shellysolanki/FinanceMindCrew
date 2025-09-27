import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Plus, CreditCard, TrendingUp, TrendingDown, MoreVertical } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';

const Accounts = () => {
  const [showAddModal, setShowAddModal] = useState(false);

  // Mock data - replace with real data from API
  const accounts = [
    {
      id: 1,
      name: 'Main Checking',
      type: 'checking',
      balance: 5432.10,
      currency: 'USD',
      bankName: 'Chase Bank',
      accountNumber: '****1234',
    },
    {
      id: 2,
      name: 'Savings Account',
      type: 'savings',
      balance: 12500.00,
      currency: 'USD',
      bankName: 'Chase Bank',
      accountNumber: '****5678',
    },
    {
      id: 3,
      name: 'Credit Card',
      type: 'credit_card',
      balance: -1250.75,
      currency: 'USD',
      bankName: 'Chase Bank',
      accountNumber: '****9012',
    },
    {
      id: 4,
      name: 'Investment Portfolio',
      type: 'investment',
      balance: 25000.00,
      currency: 'USD',
      bankName: 'Fidelity',
      accountNumber: '****3456',
    },
  ];

  const getAccountIcon = (type) => {
    switch (type) {
      case 'checking':
        return '🏦';
      case 'savings':
        return '💰';
      case 'credit_card':
        return '💳';
      case 'investment':
        return '📈';
      case 'loan':
        return '🏠';
      case 'cash':
        return '💵';
      default:
        return '📊';
    }
  };

  const getAccountTypeLabel = (type) => {
    switch (type) {
      case 'checking':
        return 'Checking';
      case 'savings':
        return 'Savings';
      case 'credit_card':
        return 'Credit Card';
      case 'investment':
        return 'Investment';
      case 'loan':
        return 'Loan';
      case 'cash':
        return 'Cash';
      default:
        return 'Other';
    }
  };

  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);

  return (
    <>
      <Helmet>
        <title>Accounts - Finance Manager</title>
      </Helmet>

      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Accounts</h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage your financial accounts and track balances.
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Account
          </button>
        </div>

        {/* Total Balance Card */}
        <div className="card">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Total Balance</h3>
                <p className="text-3xl font-bold text-gray-900">
                  {formatCurrency(totalBalance)}
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-sm text-gray-500">Accounts</div>
                  <div className="text-xl font-semibold text-gray-900">{accounts.length}</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-500">Net Worth</div>
                  <div className="text-xl font-semibold text-success-600">
                    {formatCurrency(totalBalance)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Accounts Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {accounts.map((account) => (
            <div key={account.id} className="card hover:shadow-medium transition-shadow duration-200">
              <div className="card-body">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="text-2xl mr-3">{getAccountIcon(account.type)}</div>
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-500">{getAccountTypeLabel(account.type)}</p>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600">
                    <MoreVertical className="h-5 w-5" />
                  </button>
                </div>
                
                <div className="mt-4">
                  <div className={`text-2xl font-bold ${
                    account.balance >= 0 ? 'text-gray-900' : 'text-danger-600'
                  }`}>
                    {formatCurrency(account.balance)}
                  </div>
                  <div className="text-sm text-gray-500 mt-1">
                    {account.bankName} • {account.accountNumber}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center text-sm">
                    {account.balance >= 0 ? (
                      <TrendingUp className="h-4 w-4 text-success-600 mr-1" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-danger-600 mr-1" />
                    )}
                    <span className={account.balance >= 0 ? 'text-success-600' : 'text-danger-600'}>
                      {account.balance >= 0 ? 'Positive' : 'Negative'}
                    </span>
                  </div>
                  <button className="text-sm text-primary-600 hover:text-primary-500">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Account Modal Placeholder */}
        {showAddModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
              <div className="mt-3">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Account</h3>
                <p className="text-sm text-gray-500 mb-4">
                  This is a placeholder for the add account form.
                </p>
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="btn-primary"
                  >
                    Add Account
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Accounts;
