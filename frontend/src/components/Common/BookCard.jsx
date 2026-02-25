import React, { useState } from 'react';
import { ShoppingCart, Heart, Info, Plus, Minus } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import Button from '../UI/Button';
import { motion } from 'framer-motion';

const BookCard = ({ book }) => {
    const { addToCart } = useCart();
    const { user } = useAuth();
    const [adding, setAdding] = useState(false);

    const handleAddToCart = async () => {
        if (!user) {
            alert('Please login to add to cart');
            return;
        }
        setAdding(true);
        await addToCart(book.id, 1);
        setAdding(false);
    };

    const imagePath = book.image
        ? `http://localhost:2093/images/${book.image}`
        : 'https://via.placeholder.com/300x400?text=No+Image';

    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group flex flex-col h-full"
        >
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                <img
                    src={imagePath}
                    alt={book.bookName}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/300x400?text=No+Image'; }}
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center space-x-2">
                    <button className="p-2 bg-white rounded-full text-gray-700 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:text-primary-600">
                        <Info className="h-5 w-5" />
                    </button>
                    <button className="p-2 bg-white rounded-full text-gray-700 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75 hover:text-red-500">
                        <Heart className="h-5 w-5" />
                    </button>
                </div>
                {(book.stock?.quantity ?? 0) <= 0 && (
                    <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                        Out of Stock
                    </div>
                )}
            </div>

            <div className="p-5 flex-grow flex flex-col">
                <p className="text-xs font-medium text-primary-600 mb-1 uppercase tracking-wider">
                    {book.genreName || 'General'}
                </p>
                <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1" title={book.bookName}>
                    {book.bookName}
                </h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-1">
                    {book.authorName}
                </p>

                <div className="mt-auto pt-4 flex items-center justify-between border-t border-gray-50">
                    <div className="flex flex-col">
                        <span className="text-2xl font-black text-gray-900">{book.price?.toFixed(3)} DT</span>
                    </div>
                    <Button
                        size="sm"
                        onClick={handleAddToCart}
                        isLoading={adding}
                        disabled={(book.stock?.quantity ?? 0) <= 0}
                        className="rounded-full w-10 h-10 p-0"
                    >
                        <Plus className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </motion.div>
    );
};

export default BookCard;
