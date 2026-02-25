import React, { useState, useEffect } from 'react';
import AdminOperationsService from '../../services/adminOperationsService';
import { ShoppingBag, Eye, Edit3, Loader2, Calendar } from 'lucide-react';
import Button from '../../components/UI/Button';
import Modal from '../../components/UI/Modal';

const AllOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const data = await AdminOperationsService.getAllOrders();
            setOrders(data);
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (orderId, statusId) => {
        setIsUpdating(true);
        try {
            await AdminOperationsService.updateOrderStatus(orderId, statusId);
            await fetchOrders();
            setIsModalOpen(false);
        } catch (error) {
            console.error('Error updating status:', error);
        } finally {
            setIsUpdating(false);
        }
    };

    if (loading) return <div className="flex justify-center p-20"><Loader2 className="h-10 w-10 animate-spin text-primary-600" /></div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                    <ShoppingBag className="mr-2 h-6 w-6 text-primary-600" />
                    Customer Orders
                </h1>
                <Button onClick={fetchOrders} variant="secondary" size="sm">Refresh</Button>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="min-w-full divide-y divide-gray-100">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Order ID</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Total</th>
                            <th className="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {orders.map((order) => (
                            <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">#{order.id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    <div className="flex items-center">
                                        <Calendar className="mr-2 h-3 w-3" />
                                        {new Date(order.createDate).toLocaleDateString()}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{order.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${order.orderStatusId === 4 ? 'bg-green-100 text-green-700' : // Delivered
                                        order.orderStatusId === 1 ? 'bg-yellow-100 text-yellow-700' : // Pending
                                            'bg-blue-100 text-blue-700'
                                        }`}>
                                        {order.orderStatusName}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-bold text-gray-900">{order.totalOrder?.toFixed(3) || '0.000'} DT</td>
                                <td className="px-6 py-4 whitespace-nowrap text-center space-x-2">
                                    <button
                                        onClick={() => { setSelectedOrder(order); setIsModalOpen(true); }}
                                        className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                                    >
                                        <Edit3 className="h-5 w-5" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={`Manage Order #${selectedOrder?.id}`}
                size="lg"
            >
                {selectedOrder && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-50 p-4 rounded-xl">
                                <p className="text-xs text-gray-500 uppercase font-bold mb-1">Customer Info</p>
                                <p className="font-semibold text-gray-900">{selectedOrder.name}</p>
                                <p className="text-sm text-gray-600">{selectedOrder.email}</p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-xl">
                                <p className="text-xs text-gray-500 uppercase font-bold mb-1">Status</p>
                                <p className="font-semibold text-gray-900">{selectedOrder.orderStatusName}</p>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <p className="text-sm font-bold text-gray-900">Update Status</p>
                            <div className="flex flex-wrap gap-2">
                                {[
                                    { id: 1, name: 'Pending', color: 'primary' },
                                    { id: 2, name: 'Processing', color: 'secondary' },
                                    { id: 3, name: 'Shipped', color: 'secondary' },
                                    { id: 4, name: 'Delivered', color: 'secondary' },
                                    { id: 5, name: 'Cancelled', color: 'danger' }
                                ].map((s) => (
                                    <Button
                                        key={s.id}
                                        variant={selectedOrder.orderStatusId === s.id ? 'primary' : 'secondary'}
                                        size="sm"
                                        onClick={() => handleUpdateStatus(selectedOrder.id, s.id)}
                                        isLoading={isUpdating}
                                        disabled={selectedOrder.orderStatusId === s.id}
                                    >
                                        {s.name}
                                    </Button>
                                ))}
                            </div>
                        </div>

                        <div className="border-t border-gray-100 pt-4">
                            <p className="text-sm font-bold text-gray-900 mb-3">Order Items</p>
                            <div className="space-y-2">
                                {selectedOrder.orderDetails?.map((item) => (
                                    <div key={item.id} className="flex justify-between items-center bg-gray-50 p-2 rounded-lg text-sm">
                                        <span className="text-gray-700">{item.bookName} x{item.quantity}</span>
                                        <span className="font-bold text-gray-900">{(item.price * item.quantity).toFixed(3)} DT</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default AllOrders;
