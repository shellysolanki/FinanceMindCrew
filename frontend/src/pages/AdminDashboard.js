import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { fetchAllUsers } from '../services/adminService';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAllUsers()
      .then(setUsers)
      .catch((err) => setError(err.message || 'Failed to fetch users'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto py-10">
      <Helmet>
        <title>Admin Dashboard | Finance Manager</title>
      </Helmet>
      <h1 className="text-3xl font-bold mb-6 text-center text-primary-700">Admin Dashboard</h1>
      <div className="bg-white rounded-lg shadow p-8">
        <p className="text-lg text-gray-700 mb-4">Welcome, Admin! Here you can view and manage all users, transactions, categories, and accounts.</p>
  <h2 className="text-xl font-semibold mb-2">All Users Table</h2>
  <p className="mb-4 text-gray-500">Below is a table of all users in the system.</p>
        {loading ? (
          <div>Loading users...</div>
        ) : error ? (
          <div className="text-danger-600">{error}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Address</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user._id}>
                    <td className="px-4 py-2 whitespace-nowrap">{user.name}</td>
                    <td className="px-4 py-2 whitespace-nowrap">{user.email}</td>
                    <td className="px-4 py-2 whitespace-nowrap">{user.phone || '-'}</td>
                    <td className="px-4 py-2 whitespace-nowrap">{user.address || '-'}</td>
                    <td className="px-4 py-2 whitespace-nowrap">{user.role}</td>
                    <td className="px-4 py-2 whitespace-nowrap">
                      {user.isActive ? (
                        <span className="text-success-600 font-semibold">Active</span>
                      ) : (
                        <span className="text-danger-600 font-semibold">Inactive</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
