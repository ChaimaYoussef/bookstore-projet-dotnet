import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { Trash2, ShoppingBag, Plus, Minus, ArrowRight, Loader2 } from 'lucide-react';
import Button from '../../components/UI/Button';

const CartView = () => {
    const { cart, addToCart, removeFromCart, fetchCart } = useCart();
    const [isUpdating, setIsUpdating] = useState(null); // stores bookId being updated
    const navigate = useNavigate();

    if (!cart || cart.cartDetails.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
                <div className="bg-primary-50 p-6 rounded-full mb-6">
                    <ShoppingBag className="h-16 w-16 text-primary-500" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                <p className="text-gray-500 mb-8">Looks like you haven't added any books yet.</p>
                <Link to="/">
                    <Button size="lg">Start Shopping</Button>
                </Link>
            </div>
        );
    }

    const handleUpdateQty = async (bookId, currentQty, delta) => {
        const newQty = currentQty + delta;
        if (newQty < 1) return;

        setIsUpdating(bookId);
        await addToCart(bookId, delta);
        setIsUpdating(null);
    };

    const handleRemove = async (bookId) => {
        setIsUpdating(bookId);
        await removeFromCart(bookId);
        setIsUpdating(null);
    };

    const total = cart.cartDetails.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
                <h1 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <ShoppingBag className="mr-2 h-6 w-6 text-primary-600" />
                    Shopping Cart ({cart.cartDetails.length} items)
                </h1>

                {cart.cartDetails.map((item) => (
                    <div key={item.bookId} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                        <div className="h-24 w-20 flex-shrink-0 bg-gray-50 rounded-md overflow-hidden border border-gray-100">
                            <img
                                src={item.bookImage ? `http://localhost:2093/images/${item.bookImage}` : 'https://via.placeholder.com/100x150?text=No+Image'}
                                alt={item.bookName}
                                className="w-full h-full object-cover"
                                onError={(e) => { e.target.src = 'https://via.placeholder.com/100x150?text=No+Image'; }}
                            />
                        </div>

                        <div className="flex-grow">
                            <h3 className="font-bold text-gray-900 line-clamp-1">{item.bookName}</h3>
                            <p className="text-sm text-gray-500 capitalize">{item.genreName}</p>
                            <p className="text-primary-600 font-bold mt-1">{item.price.toFixed(3)} DT</p>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden h-9">
                                <button
                                    onClick={() => handleUpdateQty(item.bookId, item.quantity, -1)}
                                    disabled={item.quantity <= 1 || isUpdating === item.bookId}
                                    className="px-2 hover:bg-gray-50 disabled:opacity-50"
                                >
                                    <Minus className="h-4 w-4" />
                                </button>
                                <div className="w-10 text-center text-sm font-semibold select-none">
                                    {isUpdating === item.bookId ? <Loader2 className="h-4 w-4 animate-spin mx-auto text-primary-500" /> : item.quantity}
                                </div>
                                <button
                                    onClick={() => handleUpdateQty(item.bookId, item.quantity, 1)}
                                    disabled={isUpdating === item.bookId}
                                    className="px-2 hover:bg-gray-50 disabled:opacity-50"
                                >
                                    <Plus className="h-4 w-4" />
                                </button>
                            </div>

                            <button
                                onClick={() => handleRemove(item.bookId)}
                                disabled={isUpdating === item.bookId}
                                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                title="Remove item"
                            >
                                <Trash2 className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="lg:col-span-1">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
                    <h2 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h2>

                    <div className="space-y-4 mb-6">
                        <div className="flex justify-between text-gray-600">
                            <span>Subtotal</span>
                            <span>{total.toFixed(3)} DT</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Shipping</span>
                            <span className="text-green-600 font-medium">Free</span>
                        </div>
                        <div className="flex justify-between text-gray-600 border-t border-gray-100 pt-4">
                            <span className="text-lg font-bold text-gray-900">Total</span>
                            <span className="text-lg font-bold text-primary-600">{total.toFixed(3)} DT</span>
                        </div>
                    </div>

                    <Link to="/checkout">
                        <Button size="lg" className="w-full">
                            Proceed to Checkout
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </Link>

                    <Link to="/" className="block text-center mt-4 text-sm text-gray-500 hover:text-primary-600">
                        Continue Shopping
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CartView;
