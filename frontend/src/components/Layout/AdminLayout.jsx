import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    BookOpen,
    Tags,
    ShoppingBag,
    BarChart3,
    Boxes,
    ChevronRight
} from 'lucide-react';
import Navbar from './Navbar';

const AdminLayout = ({ children }) => {
    const location = useLocation();

    const menuItems = [
        { path: '/admin', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/admin/orders', label: 'All Orders', icon: ShoppingBag },
        { path: '/admin/books', label: 'Manage Books', icon: BookOpen },
        { path: '/admin/genres', label: 'Manage Genres', icon: Tags },
        { path: '/admin/stock', label: 'Stock Management', icon: Boxes },
        { path: '/admin/reports', label: 'Sales Reports', icon: BarChart3 },
    ];

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />
            <div className="flex">
                {/* Sidebar */}
                <aside className="w-64 bg-white shadow-sm min-h-[calc(100vh-64px)] hidden md:block border-r border-gray-200">
                    <nav className="mt-5 px-2 space-y-1">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${isActive
                                            ? 'bg-primary-50 text-primary-600'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                        }`}
                                >
                                    <Icon
                                        className={`mr-3 h-5 w-5 ${isActive ? 'text-primary-500' : 'text-gray-400 group-hover:text-gray-500'
                                            }`}
                                    />
                                    {item.label}
                                    {isActive && <ChevronRight className="ml-auto h-4 w-4" />}
                                </Link>
                            );
                        })}
                    </nav>
                </aside>

                {/* Main content */}
                <main className="flex-1 p-8">
                    <div className="max-w-6xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
