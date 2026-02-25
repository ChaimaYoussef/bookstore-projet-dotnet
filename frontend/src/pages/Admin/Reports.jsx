import React, { useState, useEffect } from 'react';
import ReportService from '../../services/reportService';
import { BarChart3, Calendar, Loader2, Download, TrendingUp } from 'lucide-react';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';

const Reports = () => {
    const [topBooks, setTopBooks] = useState([]);
    const [loading, setLoading] = useState(false);

    // Date range defaults to last 30 days
    const [startDate, setStartDate] = useState(
        new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    );
    const [endDate, setEndDate] = useState(
        new Date().toISOString().split('T')[0]
    );

    useEffect(() => {
        fetchTopSelling();
    }, []);

    const fetchTopSelling = async () => {
        setLoading(true);
        try {
            const data = await ReportService.getTopSellingBooks(startDate, endDate);
            setTopBooks(data);
        } catch (error) {
            console.error('Error fetching reports:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center">
                    <div className="bg-indigo-100 p-3 rounded-xl mr-4">
                        <BarChart3 className="h-6 w-6 text-indigo-600" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Sales Analytics</h1>
                        <p className="text-gray-500 text-sm">Actionable insights into your store performance.</p>
                    </div>
                </div>

                <div className="flex flex-wrap items-end gap-3">
                    <div className="w-40">
                        <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">From</label>
                        <input
                            type="date"
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                        />
                    </div>
                    <div className="w-40">
                        <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">To</label>
                        <input
                            type="date"
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                        />
                    </div>
                    <Button onClick={fetchTopSelling} isLoading={loading}>Update Report</Button>
                    <Button variant="secondary"><Download className="h-4 w-4 mr-2" /> Export</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Top 5 Books List */}
                <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                        <TrendingUp className="mr-2 h-5 w-5 text-emerald-500" />
                        Top 5 Best Selling Books
                    </h2>

                    {loading ? (
                        <div className="py-20 flex justify-center"><Loader2 className="h-10 w-10 animate-spin text-primary-600" /></div>
                    ) : topBooks.length > 0 ? (
                        <div className="space-y-6">
                            {topBooks.map((book, index) => (
                                <div key={book.bookId} className="flex items-center gap-6 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                                    <div className="text-3xl font-black text-gray-200 w-8">0{index + 1}</div>
                                    <div className="h-20 w-16 bg-gray-100 rounded shadow-sm overflow-hidden flex-shrink-0">
                                        <img src={book.image ? `https://localhost:7111/images/${book.image}` : 'https://via.placeholder.com/60x80'} alt="" className="object-cover w-full h-full" />
                                    </div>
                                    <div className="flex-grow">
                                        <h3 className="font-bold text-gray-900">{book.bookName}</h3>
                                        <p className="text-sm text-gray-500">{book.authorName}</p>
                                        <div className="mt-2 w-full bg-gray-100 rounded-full h-2 max-w-xs">
                                            <div className="bg-primary-500 h-2 rounded-full" style={{ width: `${(book.totalUnitSold / topBooks[0].totalUnitSold) * 100}%` }}></div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-lg font-bold text-gray-900">{book.totalUnitSold}</div>
                                        <div className="text-xs text-gray-400 font-medium">units sold</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="py-20 text-center text-gray-500 italic">No sales data found for the selected range.</div>
                    )}
                </div>

                {/* Sidebar info */}
                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-primary-600 to-indigo-700 p-8 rounded-2xl text-white shadow-xl">
                        <h3 className="text-lg font-bold mb-2">Total Units Sold</h3>
                        <p className="text-4xl font-black mb-4">
                            {topBooks.reduce((sum, b) => sum + b.totalUnitSold, 0)}
                        </p>
                        <p className="text-primary-100 text-sm opacity-80">From {new Date(startDate).toLocaleDateString()} to {new Date(endDate).toLocaleDateString()}</p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="font-bold text-gray-900 mb-4">Report Summary</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex justify-between">
                                <span className="text-gray-500">Number of items</span>
                                <span className="font-semibold">{topBooks.length}</span>
                            </li>
                            <li className="flex justify-between">
                                <span className="text-gray-500">Most Sold</span>
                                <span className="font-semibold text-primary-600 truncate max-w-[120px]">{topBooks[0]?.bookName || '-'}</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reports;
