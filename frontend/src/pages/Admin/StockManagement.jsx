import React, { useState, useEffect } from 'react';
import StockService from '../../services/stockService';
import { Boxes, Search, Loader2, Save, AlertTriangle } from 'lucide-react';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';

const StockManagement = () => {
    const [stocks, setStocks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [updatingId, setUpdatingId] = useState(null);

    useEffect(() => {
        fetchStocks();
    }, []);

    const fetchStocks = async () => {
        setLoading(true);
        try {
            const data = await StockService.getStocks(searchTerm);
            setStocks(data);
        } catch (error) {
            console.error('Error fetching stocks:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleStockChange = (bookId, newQuantity) => {
        setStocks(stocks.map(s => s.bookId === bookId ? { ...s, quantity: parseInt(newQuantity) || 0 } : s));
    };

    const handleSave = async (stock) => {
        setUpdatingId(stock.bookId);
        try {
            await StockService.updateStock({ bookId: stock.bookId, quantity: stock.quantity });
            // Show success notification or just clear updating state
        } catch (error) {
            console.error('Error updating stock:', error);
            alert('Failed to update stock');
        } finally {
            setUpdatingId(null);
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
                <div className="flex items-center">
                    <div className="bg-orange-100 p-3 rounded-xl mr-4">
                        <Boxes className="h-6 w-6 text-orange-600" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Inventory Control</h1>
                        <p className="text-gray-500 text-sm">Monitor and update book stock levels.</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <input
                            type="text"
                            placeholder="Search inventory..."
                            className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Button onClick={fetchStocks} variant="secondary" size="sm">Search</Button>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {loading ? (
                    <div className="p-20 flex justify-center"><Loader2 className="h-10 w-10 animate-spin text-primary-600" /></div>
                ) : (
                    <table className="min-w-full divide-y divide-gray-100">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Book Information</th>
                                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Current Stock</th>
                                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {stocks.map((stock) => (
                                <tr key={stock.bookId} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="h-10 w-8 bg-gray-100 rounded overflow-hidden mr-3">
                                                <img src={stock.image ? `https://localhost:7111/images/${stock.image}` : 'https://via.placeholder.com/50x70'} alt="" className="object-cover w-full h-full" />
                                            </div>
                                            <div>
                                                <div className="text-sm font-bold text-gray-900">{stock.bookName}</div>
                                                <div className="text-xs text-gray-500">{stock.authorName}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-center">
                                        <div className="flex items-center justify-center gap-3">
                                            <input
                                                type="number"
                                                min="0"
                                                className="w-24 text-center border border-gray-200 rounded-lg py-1.5 font-bold focus:ring-2 focus:ring-primary-500 outline-none"
                                                value={stock.quantity}
                                                onChange={(e) => handleStockChange(stock.bookId, e.target.value)}
                                            />
                                            {stock.quantity < 5 && (
                                                <AlertTriangle className="h-5 w-5 text-red-500" title="Low Stock Warning" />
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-center">
                                        <Button
                                            size="sm"
                                            variant="primary"
                                            onClick={() => handleSave(stock)}
                                            isLoading={updatingId === stock.bookId}
                                            className="rounded-full px-5"
                                        >
                                            <Save className="h-4 w-4 mr-2" />
                                            Save Level
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default StockManagement;
