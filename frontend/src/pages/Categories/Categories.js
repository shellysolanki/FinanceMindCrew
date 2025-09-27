import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Plus, Tag, MoreVertical } from 'lucide-react';

const Categories = () => {
  const [showAddModal, setShowAddModal] = useState(false);

  // Mock data - replace with real data from API
  const categories = [
    {
      id: 1,
      name: 'Food & Dining',
      type: 'expense',
      color: '#ef4444',
      icon: '🍽️',
      transactionCount: 45,
    },
    {
      id: 2,
      name: 'Transportation',
      type: 'expense',
      color: '#dc2626',
      icon: '🚗',
      transactionCount: 23,
    },
    {
      id: 3,
      name: 'Salary',
      type: 'income',
      color: '#22c55e',
      icon: '💼',
      transactionCount: 12,
    },
    {
      id: 4,
      name: 'Entertainment',
      type: 'expense',
      color: '#f59e0b',
      icon: '🎬',
      transactionCount: 18,
    },
    {
      id: 5,
      name: 'Bills & Utilities',
      type: 'expense',
      color: '#8b5cf6',
      icon: '⚡',
      transactionCount: 8,
    },
    {
      id: 6,
      name: 'Freelance',
      type: 'income',
      color: '#06b6d4',
      icon: '💻',
      transactionCount: 5,
    },
    {
      id: 7,
      name: 'Healthcare',
      type: 'expense',
      color: '#f97316',
      icon: '🏥',
      transactionCount: 3,
    },
    {
      id: 8,
      name: 'Shopping',
      type: 'expense',
      color: '#ec4899',
      icon: '🛍️',
      transactionCount: 15,
    },
  ];

  const incomeCategories = categories.filter(cat => cat.type === 'income');
  const expenseCategories = categories.filter(cat => cat.type === 'expense');

  const getTypeColor = (type) => {
    switch (type) {
      case 'income':
        return 'text-success-600 bg-success-100';
      case 'expense':
        return 'text-danger-600 bg-danger-100';
      case 'transfer':
        return 'text-primary-600 bg-primary-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'income':
        return 'Income';
      case 'expense':
        return 'Expense';
      case 'transfer':
        return 'Transfer';
      default:
        return 'Other';
    }
  };

  return (
    <>
      <Helmet>
        <title>Categories - Finance Manager</title>
      </Helmet>

      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
            <p className="mt-1 text-sm text-gray-500">
              Organize your transactions with custom categories.
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Category
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="card">
            <div className="card-body">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Tag className="h-8 w-8 text-primary-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Total Categories
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {categories.length}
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
                  <div className="h-8 w-8 bg-success-100 rounded-full flex items-center justify-center">
                    <span className="text-success-600 font-bold text-sm">+</span>
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Income Categories
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {incomeCategories.length}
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
                  <div className="h-8 w-8 bg-danger-100 rounded-full flex items-center justify-center">
                    <span className="text-danger-600 font-bold text-sm">-</span>
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Expense Categories
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {expenseCategories.length}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Income Categories */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900">Income Categories</h3>
          </div>
          <div className="card-body">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {incomeCategories.map((category) => (
                <div key={category.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className="flex items-center">
                    <div 
                      className="h-10 w-10 rounded-full flex items-center justify-center text-white text-lg mr-3"
                      style={{ backgroundColor: category.color }}
                    >
                      {category.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">{category.name}</h4>
                      <p className="text-xs text-gray-500">{category.transactionCount} transactions</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeColor(category.type)}`}>
                      {getTypeLabel(category.type)}
                    </span>
                    <button className="text-gray-400 hover:text-gray-600">
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Expense Categories */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900">Expense Categories</h3>
          </div>
          <div className="card-body">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {expenseCategories.map((category) => (
                <div key={category.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className="flex items-center">
                    <div 
                      className="h-10 w-10 rounded-full flex items-center justify-center text-white text-lg mr-3"
                      style={{ backgroundColor: category.color }}
                    >
                      {category.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">{category.name}</h4>
                      <p className="text-xs text-gray-500">{category.transactionCount} transactions</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeColor(category.type)}`}>
                      {getTypeLabel(category.type)}
                    </span>
                    <button className="text-gray-400 hover:text-gray-600">
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Add Category Modal Placeholder */}
        {showAddModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
              <div className="mt-3">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Category</h3>
                <p className="text-sm text-gray-500 mb-4">
                  This is a placeholder for the add category form.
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
                    Add Category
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

export default Categories;
