import React, { createContext, useContext, useState, useEffect } from 'react';
import CartService from '../services/cartService';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(null);
    const [itemCount, setItemCount] = useState(0);
    const { user } = useAuth();

    const fetchCart = async () => {
        if (!user) {
            setCart(null);
            setItemCount(0);
            return;
        }
        try {
            const data = await CartService.getCart();
            setCart(data);
            updateItemCount();
        } catch (error) {
            console.error('Error fetching cart:', error);
        }
    };

    const updateItemCount = async () => {
        if (!user) return;
        try {
            const count = await CartService.getCartItemCount();
            setItemCount(count || 0);
        } catch (error) {
            console.error('Error fetching cart count:', error);
        }
    };

    useEffect(() => {
        fetchCart();
    }, [user]);

    const addToCart = async (bookId, qty = 1) => {
        try {
            await CartService.addItem(bookId, qty);
            await fetchCart();
            return true;
        } catch (error) {
            console.error('Error adding to cart:', error);
            return false;
        }
    };

    const removeFromCart = async (bookId) => {
        try {
            await CartService.removeItem(bookId);
            await fetchCart();
            return true;
        } catch (error) {
            console.error('Error removing from cart:', error);
            return false;
        }
    };

    const clearCart = () => {
        setCart(null);
        setItemCount(0);
    };

    return (
        <CartContext.Provider value={{ cart, itemCount, addToCart, removeFromCart, fetchCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
