import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import MainLayout from './components/Layout/MainLayout';
import AdminLayout from './components/Layout/AdminLayout';
import ProtectedRoute from './routes/ProtectedRoute';

// Pages
import HomeIndex from './pages/Home/HomeIndex';
import Privacy from './pages/Home/Privacy';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import CartView from './pages/Cart/CartView';
import Checkout from './pages/Cart/Checkout';
import Success from './pages/Cart/Success';
import Failure from './pages/Cart/Failure';
import UserOrders from './pages/Orders/UserOrders';

// Admin Pages
import AdminDashboard from './pages/Admin/Dashboard';
import AllOrders from './pages/Admin/AllOrders';
import BookManagement from './pages/Admin/BookManagement';
import GenreManagement from './pages/Admin/GenreManagement';
import StockManagement from './pages/Admin/StockManagement';
import Reports from './pages/Admin/Reports';

const App = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Main Application Routes */}
            <Route path="/" element={<MainLayout><HomeIndex /></MainLayout>} />
            <Route path="/privacy" element={<MainLayout><Privacy /></MainLayout>} />
            <Route path="/cart" element={<MainLayout><ProtectedRoute><CartView /></ProtectedRoute></MainLayout>} />
            <Route path="/checkout" element={<MainLayout><ProtectedRoute><Checkout /></ProtectedRoute></MainLayout>} />
            <Route path="/order-success" element={<MainLayout><ProtectedRoute><Success /></ProtectedRoute></MainLayout>} />
            <Route path="/order-failure" element={<MainLayout><ProtectedRoute><Failure /></ProtectedRoute></MainLayout>} />
            <Route path="/orders" element={<MainLayout><ProtectedRoute><UserOrders /></ProtectedRoute></MainLayout>} />

            {/* Admin Routes */}
            <Route path="/admin" element={
              <ProtectedRoute adminOnly>
                <AdminLayout><AdminDashboard /></AdminLayout>
              </ProtectedRoute>
            } />
            <Route path="/admin/orders" element={
              <ProtectedRoute adminOnly>
                <AdminLayout><AllOrders /></AdminLayout>
              </ProtectedRoute>
            } />
            <Route path="/admin/books" element={
              <ProtectedRoute adminOnly>
                <AdminLayout><BookManagement /></AdminLayout>
              </ProtectedRoute>
            } />
            <Route path="/admin/genres" element={
              <ProtectedRoute adminOnly>
                <AdminLayout><GenreManagement /></AdminLayout>
              </ProtectedRoute>
            } />
            <Route path="/admin/stock" element={
              <ProtectedRoute adminOnly>
                <AdminLayout><StockManagement /></AdminLayout>
              </ProtectedRoute>
            } />
            <Route path="/admin/reports" element={
              <ProtectedRoute adminOnly>
                <AdminLayout><Reports /></AdminLayout>
              </ProtectedRoute>
            } />

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
