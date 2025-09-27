import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

// Components
import Layout from './components/Layout/Layout';
import ProtectedRoute from './components/Auth/ProtectedRoute';

// Pages
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';

import Dashboard from './pages/Dashboard/Dashboard';
import Accounts from './pages/Accounts/Accounts';
import Transactions from './pages/Transactions/Transactions';
import Categories from './pages/Categories/Categories';
import Profile from './pages/Profile/Profile';
import NotFound from './pages/NotFound/NotFound';
import MainPage from './pages/MainPage';
import AdminDashboard from './pages/AdminDashboard';

import PostCrud from './pages/PostCrud';
import BudgetDashboard from './pages/BudgetDashboard';

// Context
import { useAuthStore } from './store/authStore';

function App() {
  const { isAuthenticated, user } = useAuthStore();

  return (
    <>
      <Helmet>
        <title>Finance Manager - Personal Finance Management</title>
        <meta name="description" content="Manage your personal finances with ease. Track expenses, income, and budgets all in one place." />
      </Helmet>
      
      <Routes>
        {/* Public Routes */}
        <Route 
          path="/login" 
          element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />} 
        />
        <Route 
          path="/register" 
          element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Register />} 
        />
        
        {/* Protected Routes */}
        <Route path="/" element={<Layout />}>
          <Route index element={<MainPage />} />
          <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="accounts" element={<ProtectedRoute><Accounts /></ProtectedRoute>} />
          <Route path="transactions" element={<ProtectedRoute><Transactions /></ProtectedRoute>} />
          <Route path="categories" element={<ProtectedRoute><Categories /></ProtectedRoute>} />
          <Route path="profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="posts" element={<PostCrud />} />
          <Route path="budget" element={<BudgetDashboard />} />
          <Route path="admin-dashboard" element={user && user.role === 'admin' ? <AdminDashboard /> : <Navigate to="/" replace />} />
        </Route>
        
        {/* 404 Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
