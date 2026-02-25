import React, { useState, useEffect } from 'react';
import UserOrderService from '../../services/userOrderService';
import { ShoppingBag, ChevronRight, Package, Calendar, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const UserOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const data = await UserOrderService.getOrders();
            setOrders(data);
        } catch (error) {
            console.error('Error fetching user orders:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="flex justify-center p-20"><Loader2 className="h-10 w-10 animate-spin text-primary-600" /></div>;

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-extrabold text-gray-900">My Orders</h1>
                <p className="text-gray-500 mt-2">Track and manage your recent purchases.</p>
            </div>

            {orders.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
                    <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Package className="h-10 w-10 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">No orders yet</h3>
                    <p className="text-gray-500 mt-2 mb-8">You haven't placed any orders. Start browsing our collection!</p>
                    <a href="/" className="inline-flex items-center justify-center rounded-md bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 transition-colors">
                        Start Shopping
                    </a>
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            key={order.id}
                            className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                        >
                            <div className="p-6 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-50 bg-gray-50/50">
                                <div className="flex gap-8">
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Order Placed</p>
                                        <p className="text-sm font-medium text-gray-900">{new Date(order.createDate).toLocaleDateString()}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total</p>
                                        <p className="text-sm font-bold text-gray-900">{order.totalOrder?.toFixed(3)} DT</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Status</p>
                                        <span className={`text-xs font-black uppercase px-2 py-0.5 rounded ${order.orderStatusId === 4 ? 'text-green-600 bg-green-50' :
                                            order.orderStatusId === 5 ? 'text-red-600 bg-red-50' :
                                                'text-primary-600 bg-primary-50'
                                            }`}>
                                            {order.orderStatusName}
                                        </span>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 sm:text-right">Order #</p>
                                    <p className="text-sm font-mono font-medium text-gray-900">ORD-{order.id.toString().padStart(6, '0')}</p>
                                </div>
                            </div>

                            <div className="p-6 sm:p-8 space-y-4">
                                {order.orderDetails?.map((item) => (
                                    <div key={item.id} className="flex items-center gap-4">
                                        <div className="h-16 w-12 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                                            <img
                                                src={item.bookImage ? `http://localhost:2093/images/${item.bookImage}` : 'https://via.placeholder.com/60x80'}
                                                alt={item.bookName}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="flex-grow">
                                            <h4 className="font-bold text-gray-900 text-sm line-clamp-1">{item.bookName}</h4>
                                            <p className="text-xs text-gray-500">Quantity: {item.quantity}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-gray-900">{(item.price * item.quantity).toFixed(3)} DT</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UserOrders;
