import { apiFetch } from './api';

const CartService = {
    getCart: () => apiFetch('/Cart/GetUserCart'),
    addItem: (bookId, qty = 1) => apiFetch(`/Cart/AddItem?bookId=${bookId}&qty=${qty}`, { method: 'POST' }),
    removeItem: (bookId) => apiFetch(`/Cart/RemoveItem?bookId=${bookId}`, { method: 'POST' }),
    checkout: (checkoutData) => apiFetch('/Cart/Checkout', {
        method: 'POST',
        body: JSON.stringify(checkoutData)
    }),
    getCartItemCount: () => apiFetch('/Cart/GetCartItemCount'),
};

export default CartService;
