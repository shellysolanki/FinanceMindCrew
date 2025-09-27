import React from 'react';
import { Helmet } from 'react-helmet-async';
import { 
  TrendingUp, 
  TrendingDown, 
  CreditCard, 
  DollarSign,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

const Dashboard = () => {
  // Mock data - replace with real data from API
  const stats = [
    {
      name: 'Total Balance',
      value: '$12,345.67',
      change: '+12.5%',
      changeType: 'positive',
      icon: DollarSign,
    },
    {
      name: 'Monthly Income',
      value: '$5,432.10',
      change: '+8.2%',
      changeType: 'positive',
      icon: TrendingUp,
    },
    {
      name: 'Monthly Expenses',
      value: '$3,210.45',
      change: '-2.1%',
      changeType: 'negative',
      icon: TrendingDown,
    },
    {
      name: 'Active Accounts',
      value: '4',
      change: '+1',
      changeType: 'positive',
      icon: CreditCard,
    },
  ];

  const recentTransactions = [
    {
      id: 1,
      description: 'Grocery Shopping',
      amount: -85.50,
      date: '2024-01-15',
      category: 'Food & Dining',
      account: 'Main Checking',
    },
    {
      id: 2,
      description: 'Salary Deposit',
      amount: 3500.00,
      date: '2024-01-14',
      category: 'Salary',
      account: 'Main Checking',
    },
    {
      id: 3,
      description: 'Gas Station',
      amount: -45.20,
      date: '2024-01-13',
      category: 'Transportation',
      account: 'Credit Card',
    },
    {
      id: 4,
      description: 'Coffee Shop',
      amount: -12.75,
      date: '2024-01-12',
      category: 'Food & Dining',
      account: 'Credit Card',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Dashboard - Finance Manager</title>
      </Helmet>

      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">
            Welcome back! Here's an overview of your finances.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.name} className="card">
                <div className="card-body">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <Icon className="h-8 w-8 text-primary-600" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          {stat.name}
                        </dt>
                        <dd className="flex items-baseline">
                          <div className="text-2xl font-semibold text-gray-900">
                            {stat.value}
                          </div>
                          <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                            stat.changeType === 'positive' ? 'text-success-600' : 'text-danger-600'
                          }`}>
                            {stat.changeType === 'positive' ? (
                              <ArrowUpRight className="self-center flex-shrink-0 h-4 w-4" />
                            ) : (
                              <ArrowDownRight className="self-center flex-shrink-0 h-4 w-4" />
                            )}
                            <span className="sr-only">
                              {stat.changeType === 'positive' ? 'Increased' : 'Decreased'} by
                            </span>
                            {stat.change}
                          </div>
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts and Recent Transactions */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Spending Chart Placeholder */}
          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-medium text-gray-900">Spending Overview</h3>
            </div>
            <div className="card-body">
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <div className="text-center">
                  <TrendingUp className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="mt-2 text-sm text-gray-500">Chart will be displayed here</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-medium text-gray-900">Recent Transactions</h3>
            </div>
            <div className="card-body p-0">
              <div className="flow-root">
                <ul className="divide-y divide-gray-200">
                  {recentTransactions.map((transaction) => (
                    <li key={transaction.id} className="px-6 py-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="flex-shrink-0">
                            <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
                              transaction.amount > 0 ? 'bg-success-100' : 'bg-danger-100'
                            }`}>
                              {transaction.amount > 0 ? (
                                <ArrowUpRight className="h-4 w-4 text-success-600" />
                              ) : (
                                <ArrowDownRight className="h-4 w-4 text-danger-600" />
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
                          </div>
                        </div>
                        <div className="flex items-center">
                          <div className={`text-sm font-medium ${
                            transaction.amount > 0 ? 'text-success-600' : 'text-danger-600'
                          }`}>
                            {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="card-footer">
              <a
                href="/transactions"
                className="text-sm font-medium text-primary-600 hover:text-primary-500"
              >
                View all transactions →
              </a>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
          </div>
          <div className="card-body">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <button className="btn-primary">
                Add Transaction
              </button>
              <button className="btn-secondary">
                Create Account
              </button>
              <button className="btn-secondary">
                Add Category
              </button>
              <button className="btn-secondary">
                View Reports
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
